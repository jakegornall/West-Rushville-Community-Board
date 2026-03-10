"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Lock,
  Plus,
  Upload,
  Edit3,
  Trash2,
  Save,
  X,
  FileText,
  AlertCircle,
} from "lucide-react";

interface Ordinance {
  id: number;
  ordinance_number: string;
  title: string;
  content: string;
  category: string;
  effective_date: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [ordinances, setOrdinances] = useState<Ordinance[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [bulkJson, setBulkJson] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const [form, setForm] = useState({
    ordinanceNumber: "",
    title: "",
    content: "",
    category: "",
    effectiveDate: "",
  });

  const fetchOrdinances = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/ordinances");
    const data = await res.json();
    setOrdinances(data.ordinances || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    // Check if already admin
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.isAdmin) {
          setIsAuthenticated(true);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isAuthenticated) fetchOrdinances();
  }, [isAuthenticated, fetchOrdinances]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      setIsAuthenticated(true);
    } else {
      const data = await res.json();
      setAuthError(data.error || "Authentication failed");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    const url = editingId
      ? `/api/admin/ordinances/${editingId}`
      : "/api/admin/ordinances";
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setMessage({
        type: "success",
        text: editingId
          ? "Ordinance updated successfully"
          : "Ordinance created successfully",
      });
      setForm({
        ordinanceNumber: "",
        title: "",
        content: "",
        category: "",
        effectiveDate: "",
      });
      setShowForm(false);
      setEditingId(null);
      fetchOrdinances();
    } else {
      const data = await res.json();
      setMessage({ type: "error", text: data.error || "Failed to save" });
    }
  };

  const handleEdit = (ord: Ordinance) => {
    setForm({
      ordinanceNumber: ord.ordinance_number || "",
      title: ord.title,
      content: ord.content,
      category: ord.category || "",
      effectiveDate: ord.effective_date
        ? ord.effective_date.split("T")[0]
        : "",
    });
    setEditingId(ord.id);
    setShowForm(true);
    setShowBulkUpload(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this ordinance?")) return;

    const res = await fetch(`/api/admin/ordinances/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessage({ type: "success", text: "Ordinance deleted" });
      fetchOrdinances();
    }
  };

  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    let parsed;
    try {
      parsed = JSON.parse(bulkJson);
      if (!Array.isArray(parsed)) {
        setMessage({
          type: "error",
          text: "JSON must be an array of ordinance objects",
        });
        return;
      }
    } catch {
      setMessage({ type: "error", text: "Invalid JSON format" });
      return;
    }

    const res = await fetch("/api/admin/ordinances", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed),
    });

    if (res.ok) {
      const data = await res.json();
      setMessage({ type: "success", text: data.message });
      setBulkJson("");
      setShowBulkUpload(false);
      fetchOrdinances();
    } else {
      const data = await res.json();
      setMessage({ type: "error", text: data.error || "Bulk upload failed" });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-stone-100 mb-4">
            <Lock className="h-7 w-7 text-stone-500" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Admin Access</h1>
          <p className="text-muted mt-2">
            Enter the admin password to manage ordinances
          </p>
        </div>

        <form
          onSubmit={handleAuth}
          className="bg-card border border-border rounded-xl p-6 shadow-sm"
        >
          {authError && (
            <div className="mb-4 p-3 bg-danger-light/50 border border-danger/20 text-danger rounded-lg text-sm">
              {authError}
            </div>
          )}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            required
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            Authenticate
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Ordinance Management
          </h1>
          <p className="text-muted text-sm mt-1">
            Add, edit, or bulk upload ordinances
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setShowBulkUpload(!showBulkUpload);
              setShowForm(false);
            }}
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:bg-stone-50 transition-colors"
          >
            <Upload className="h-4 w-4" />
            Bulk Upload
          </button>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setShowBulkUpload(false);
              setEditingId(null);
              setForm({
                ordinanceNumber: "",
                title: "",
                content: "",
                category: "",
                effectiveDate: "",
              });
            }}
            className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Ordinance
          </button>
        </div>
      </div>

      {/* Status message */}
      {message.text && (
        <div
          className={`mb-6 p-3 rounded-lg text-sm flex items-center gap-2 ${
            message.type === "success"
              ? "bg-primary-light text-primary-dark"
              : "bg-danger-light text-danger"
          }`}
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          {message.text}
          <button
            onClick={() => setMessage({ type: "", text: "" })}
            className="ml-auto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Bulk upload form */}
      {showBulkUpload && (
        <form
          onSubmit={handleBulkUpload}
          className="mb-8 bg-card border border-border rounded-xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold mb-4">Bulk Upload Ordinances</h2>
          <p className="text-sm text-muted mb-4">
            Paste a JSON array of ordinance objects. Each object should have:{" "}
            <code className="bg-stone-100 px-1 rounded text-xs">
              ordinanceNumber, title, content, category, effectiveDate
            </code>
          </p>
          <textarea
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            placeholder={`[
  {
    "ordinanceNumber": "2024-01",
    "title": "Noise Ordinance",
    "content": "<p>Content here with <strong>HTML</strong> formatting...</p>",
    "category": "general",
    "effectiveDate": "2024-01-01"
  }
]`}
            rows={12}
            required
            className="w-full rounded-lg border border-border px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-y"
          />
          <div className="flex gap-3 justify-end mt-4">
            <button
              type="button"
              onClick={() => setShowBulkUpload(false)}
              className="rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Upload All
            </button>
          </div>
        </form>
      )}

      {/* Single ordinance form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="mb-8 bg-card border border-border rounded-xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold mb-4">
            {editingId ? "Edit Ordinance" : "Add New Ordinance"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Ordinance Number
              </label>
              <input
                type="text"
                value={form.ordinanceNumber}
                onChange={(e) =>
                  setForm({ ...form, ordinanceNumber: e.target.value })
                }
                placeholder="e.g., 2024-01"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              >
                <option value="">Select category</option>
                <option value="zoning">Zoning</option>
                <option value="building">Building</option>
                <option value="health">Health & Safety</option>
                <option value="traffic">Traffic</option>
                <option value="utilities">Utilities</option>
                <option value="general">General</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ordinance title"
              required
              className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Effective Date
            </label>
            <input
              type="date"
              value={form.effectiveDate}
              onChange={(e) =>
                setForm({ ...form, effectiveDate: e.target.value })
              }
              className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Content (HTML) <span className="text-danger">*</span>
            </label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="<p>Ordinance content with HTML formatting...</p>"
              rows={10}
              required
              className="w-full rounded-lg border border-border px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-y"
            />
            <p className="text-xs text-muted mt-1">
              Supports HTML for rich text formatting (bold, lists, headings,
              etc.)
            </p>
          </div>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              <Save className="h-4 w-4" />
              {editingId ? "Update" : "Create"}
            </button>
          </div>
        </form>
      )}

      {/* Ordinances list */}
      {loading ? (
        <div className="text-center py-12 text-muted">Loading...</div>
      ) : ordinances.length === 0 ? (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <FileText className="h-12 w-12 mx-auto text-muted mb-4" />
          <h3 className="text-lg font-semibold mb-2">No ordinances yet</h3>
          <p className="text-muted">
            Add your first ordinance or use bulk upload.
          </p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-muted">
                  Number
                </th>
                <th className="text-left px-4 py-3 font-medium text-muted">
                  Title
                </th>
                <th className="text-left px-4 py-3 font-medium text-muted hidden sm:table-cell">
                  Category
                </th>
                <th className="text-right px-4 py-3 font-medium text-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ordinances.map((ord) => (
                <tr key={ord.id} className="hover:bg-stone-50">
                  <td className="px-4 py-3 font-mono text-xs">
                    {ord.ordinance_number || "—"}
                  </td>
                  <td className="px-4 py-3 font-medium">{ord.title}</td>
                  <td className="px-4 py-3 text-muted hidden sm:table-cell">
                    {ord.category || "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleEdit(ord)}
                        className="p-1.5 rounded-lg hover:bg-stone-100 text-muted hover:text-foreground transition-colors"
                        title="Edit"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(ord.id)}
                        className="p-1.5 rounded-lg hover:bg-danger-light text-muted hover:text-danger transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
