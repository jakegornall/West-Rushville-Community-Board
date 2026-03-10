"use client";

import { useState, useEffect } from "react";
import { Search, BookOpen, Construction, FileText } from "lucide-react";

interface Ordinance {
  id: number;
  ordinance_number: string;
  title: string;
  content: string;
  category: string;
  effective_date: string;
}

export default function OrdinancesPage() {
  const [ordinances, setOrdinances] = useState<Ordinance[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    const fetchOrdinances = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (category) params.set("category", category);

      const res = await fetch(`/api/ordinances?${params}`);
      const data = await res.json();
      setOrdinances(data.ordinances || []);
      setTotal(data.total || 0);
      setLoading(false);
    };

    fetchOrdinances();
  }, [search, category]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Local Ordinances
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Search and browse West Rushville local ordinances. Stay informed about
          the rules that shape our community.
        </p>
      </div>

      {total === 0 && !loading ? (
        /* Coming soon state */
        <div className="text-center py-20 bg-card border border-border rounded-2xl">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 mb-6">
            <Construction className="h-10 w-10 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Coming Soon
          </h2>
          <p className="text-muted max-w-md mx-auto mb-6 leading-relaxed">
            We are currently working on obtaining and digitizing West Rushville&apos;s
            local ordinances. Once available, you&apos;ll be able to search and
            browse them right here.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Full-text search</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>Categorized browsing</span>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Search and filters */}
          <div className="mb-8">
            <form onSubmit={handleSearch} className="flex gap-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search ordinances by title, number, or content..."
                  className="w-full rounded-lg border border-border pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
              >
                Search
              </button>
            </form>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option value="">All Categories</option>
              <option value="zoning">Zoning</option>
              <option value="building">Building</option>
              <option value="health">Health & Safety</option>
              <option value="traffic">Traffic</option>
              <option value="utilities">Utilities</option>
              <option value="general">General</option>
            </select>
          </div>

          {/* Ordinances list */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-xl p-6 animate-pulse"
                >
                  <div className="h-5 bg-stone-200 rounded w-1/2 mb-3" />
                  <div className="h-4 bg-stone-100 rounded w-full mb-2" />
                  <div className="h-4 bg-stone-100 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : ordinances.length === 0 ? (
            <div className="text-center py-16 bg-card border border-border rounded-xl">
              <Search className="h-12 w-12 mx-auto text-muted mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No ordinances found
              </h3>
              <p className="text-muted">
                Try adjusting your search terms or filters.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {ordinances.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === ord.id ? null : ord.id)
                    }
                    className="w-full text-left p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {ord.ordinance_number && (
                            <span className="text-xs font-mono bg-stone-100 text-stone-600 rounded px-1.5 py-0.5">
                              {ord.ordinance_number}
                            </span>
                          )}
                          {ord.category && (
                            <span className="text-xs bg-primary-light text-primary-dark rounded-full px-2 py-0.5 font-medium">
                              {ord.category}
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-foreground">
                          {ord.title}
                        </h3>
                        {ord.effective_date && (
                          <p className="text-xs text-muted mt-1">
                            Effective:{" "}
                            {new Date(ord.effective_date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <BookOpen
                        className={`h-5 w-5 text-muted shrink-0 transition-transform ${
                          expandedId === ord.id ? "rotate-12" : ""
                        }`}
                      />
                    </div>
                  </button>
                  {expandedId === ord.id && (
                    <div className="px-5 pb-5 border-t border-border pt-4">
                      <div
                        className="prose prose-sm max-w-none text-foreground"
                        dangerouslySetInnerHTML={{ __html: ord.content }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
