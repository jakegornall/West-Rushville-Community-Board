"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ThumbsUp,
  ThumbsDown,
  Plus,
  ArrowUpDown,
  Clock,
  TrendingUp,
  MessageSquarePlus,
  Users,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";

interface Issue {
  id: number;
  title: string;
  description: string;
  category: string;
  author_display_name: string;
  status: string;
  created_at: string;
  likes: number;
  dislikes: number;
  net_votes: number;
  user_vote: number | null;
}

interface User {
  id: number;
  displayName: string;
}

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "safety", label: "Public Safety" },
  { value: "parks", label: "Parks & Recreation" },
  { value: "zoning", label: "Zoning" },
  { value: "noise", label: "Noise" },
  { value: "traffic", label: "Traffic" },
  { value: "utilities", label: "Utilities" },
  { value: "events", label: "Community Events" },
  { value: "general", label: "General" },
];

const CATEGORY_COLORS: Record<string, string> = {
  infrastructure: "bg-blue-100 text-blue-700",
  safety: "bg-red-100 text-red-700",
  parks: "bg-emerald-100 text-emerald-700",
  zoning: "bg-purple-100 text-purple-700",
  noise: "bg-orange-100 text-orange-700",
  traffic: "bg-amber-100 text-amber-700",
  utilities: "bg-cyan-100 text-cyan-700",
  events: "bg-pink-100 text-pink-700",
  general: "bg-stone-100 text-stone-700",
};

export default function Home() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [sort, setSort] = useState("popular");
  const [category, setCategory] = useState("");
  const [showNewForm, setShowNewForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newIssue, setNewIssue] = useState({
    title: "",
    description: "",
    category: "general",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchIssues = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ sort });
    if (category) params.set("category", category);
    const res = await fetch(`/api/issues?${params}`);
    const data = await res.json();
    setIssues(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [sort, category]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.isLoggedIn) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const handleVote = async (issueId: number, voteType: number) => {
    if (!user) return;

    const issue = issues.find((i) => i.id === issueId);
    if (!issue) return;

    // If already voted the same way, remove vote
    const newVoteType = issue.user_vote === voteType ? 0 : voteType;

    const res = await fetch(`/api/issues/${issueId}/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voteType: newVoteType }),
    });

    if (res.ok) {
      const data = await res.json();
      setIssues((prev) =>
        prev.map((i) =>
          i.id === issueId
            ? {
                ...i,
                likes: data.likes,
                dislikes: data.dislikes,
                net_votes: data.net_votes,
                user_vote: data.userVote,
              }
            : i
        )
      );
    }
  };

  const handleSubmitIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSubmitting(true);
    const res = await fetch("/api/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newIssue),
    });

    if (res.ok) {
      setNewIssue({ title: "", description: "", category: "general" });
      setShowNewForm(false);
      fetchIssues();
    }
    setSubmitting(false);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 30) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      {/* Hero section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
          West Rushville Community Board
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Share what matters to our community. Submit issues, vote on priorities,
          and help our neighborhood thrive.
        </p>
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg inline-block">
          <p className="text-sm text-amber-800 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            This is an independent community site, not affiliated with any government entity.
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-card border border-border rounded-xl p-4 text-center">
          <MessageSquarePlus className="h-5 w-5 mx-auto mb-1 text-primary" />
          <p className="text-2xl font-bold text-foreground">{issues.length}</p>
          <p className="text-xs text-muted">Active Issues</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 text-center">
          <Users className="h-5 w-5 mx-auto mb-1 text-primary" />
          <p className="text-2xl font-bold text-foreground">
            {new Set(issues.map((i) => i.author_display_name)).size}
          </p>
          <p className="text-xs text-muted">Contributors</p>
        </div>
        <div className="hidden sm:block bg-card border border-border rounded-xl p-4 text-center">
          <TrendingUp className="h-5 w-5 mx-auto mb-1 text-primary" />
          <p className="text-2xl font-bold text-foreground">
            {issues.reduce((sum, i) => sum + i.likes + i.dislikes, 0)}
          </p>
          <p className="text-xs text-muted">Total Votes</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex gap-2 flex-1">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 sm:flex-none rounded-lg border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setSort(sort === "popular" ? "newest" : "popular")}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-stone-50 transition-colors"
          >
            {sort === "popular" ? (
              <>
                <TrendingUp className="h-4 w-4" /> Popular
              </>
            ) : (
              <>
                <Clock className="h-4 w-4" /> Newest
              </>
            )}
            <ArrowUpDown className="h-3 w-3 text-muted" />
          </button>
        </div>

        {user ? (
          <button
            onClick={() => setShowNewForm(!showNewForm)}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Issue
          </button>
        ) : (
          <Link
            href="/register"
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            <Plus className="h-4 w-4" />
            Join to Post
          </Link>
        )}
      </div>

      {/* New issue form */}
      {showNewForm && user && (
        <form
          onSubmit={handleSubmitIssue}
          className="mb-8 bg-card border border-border rounded-xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold mb-4">Submit a Community Issue</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Title
              </label>
              <input
                type="text"
                value={newIssue.title}
                onChange={(e) =>
                  setNewIssue({ ...newIssue, title: e.target.value })
                }
                placeholder="Brief description of the issue"
                maxLength={200}
                required
                className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Category
              </label>
              <select
                value={newIssue.category}
                onChange={(e) =>
                  setNewIssue({ ...newIssue, category: e.target.value })
                }
                className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              >
                {CATEGORIES.filter((c) => c.value).map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Description
              </label>
              <textarea
                value={newIssue.description}
                onChange={(e) =>
                  setNewIssue({ ...newIssue, description: e.target.value })
                }
                placeholder="Describe the issue in detail. What's the problem? Where is it? What would you like to see done?"
                rows={4}
                required
                className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground hover:bg-stone-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Issue"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Issues list */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-6 animate-pulse"
            >
              <div className="h-5 bg-stone-200 rounded w-3/4 mb-3" />
              <div className="h-4 bg-stone-100 rounded w-full mb-2" />
              <div className="h-4 bg-stone-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : issues.length === 0 ? (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <MessageSquarePlus className="h-12 w-12 mx-auto text-muted mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No issues yet
          </h3>
          <p className="text-muted mb-4">
            Be the first to raise a community concern!
          </p>
          {!user && (
            <Link
              href="/register"
              className="inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Join to Get Started
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {issues.map((issue) => (
            <div
              key={issue.id}
              className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                {/* Vote column */}
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleVote(issue.id, 1)}
                    disabled={!user}
                    className={`p-1.5 rounded-lg transition-colors ${
                      issue.user_vote === 1
                        ? "bg-primary-light text-primary-dark"
                        : "text-muted hover:text-primary hover:bg-primary-light/50"
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                    title={user ? "Support this issue" : "Log in to vote"}
                  >
                    <ThumbsUp className="h-5 w-5" />
                  </button>
                  <span
                    className={`text-sm font-bold tabular-nums ${
                      issue.net_votes > 0
                        ? "text-primary"
                        : issue.net_votes < 0
                        ? "text-danger"
                        : "text-muted"
                    }`}
                  >
                    {issue.net_votes}
                  </span>
                  <button
                    onClick={() => handleVote(issue.id, -1)}
                    disabled={!user}
                    className={`p-1.5 rounded-lg transition-colors ${
                      issue.user_vote === -1
                        ? "bg-danger-light text-danger"
                        : "text-muted hover:text-danger hover:bg-danger-light/50"
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                    title={user ? "This is not a priority" : "Log in to vote"}
                  >
                    <ThumbsDown className="h-5 w-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-foreground leading-snug">
                      {issue.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        CATEGORY_COLORS[issue.category] || CATEGORY_COLORS.general
                      }`}
                    >
                      {issue.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-3 line-clamp-3">
                    {issue.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span>by {issue.author_display_name}</span>
                    <span>{formatDate(issue.created_at)}</span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="h-3 w-3" /> {issue.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsDown className="h-3 w-3" /> {issue.dislikes}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
