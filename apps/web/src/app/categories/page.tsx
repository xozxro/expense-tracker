"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Category } from "@/lib/schema";

const COLORS = [
  "#ef4444", "#f59e0b", "#22c55e", "#3b82f6",
  "#8b5cf6", "#ec4899", "#06b6d4", "#64748b",
];

const ICONS = ["🍔", "🚗", "🛍️", "🎬", "📄", "💊", "✈️", "📦", "🏠", "🎓", "💻", "🎮"];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [icon, setIcon] = useState(ICONS[0]);
  const [loading, setLoading] = useState(false);

  async function fetchCategories() {
    const res = await fetch("/api/categories");
    setCategories(await res.json());
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) fetchCategories();
  }, [mounted]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), color, icon }),
      });
      if (res.ok) {
        setName("");
        fetchCategories();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    await fetch(`/api/categories/${id}`, { method: "DELETE" });
    fetchCategories();
  }

  if (!mounted) return null;

  return (
    <main className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/"
            className="p-2.5 rounded-xl bg-glass border border-glass-border hover:bg-glass-strong transition-all backdrop-blur-xl"
          >
            <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Categories</h1>
            <p className="text-sm text-slate-400">Manage your expense categories</p>
          </div>
        </div>

        {/* Add form */}
        <form onSubmit={handleAdd} className="bg-glass border border-glass-border rounded-2xl p-5 backdrop-blur-xl glass-card mb-6">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category name"
              className="glass-input flex-1 px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={!name.trim() || loading}
              className={cn(
                "px-5 py-3 rounded-xl text-sm font-medium transition-all",
                "bg-accent hover:bg-accent-hover text-white",
                "disabled:opacity-40 disabled:cursor-not-allowed"
              )}
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Color picker */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Color:</span>
              <div className="flex gap-1.5">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={cn(
                      "w-6 h-6 rounded-full transition-all border-2",
                      color === c ? "border-white scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            {/* Icon picker */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Icon:</span>
              <div className="flex gap-1 flex-wrap">
                {ICONS.map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIcon(i)}
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all",
                      icon === i ? "bg-white/15 ring-1 ring-white/30" : "hover:bg-white/10"
                    )}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </form>

        {/* Category list */}
        <div className="space-y-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group flex items-center gap-3 bg-glass border border-glass-border rounded-xl p-4 backdrop-blur-xl"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                style={{ backgroundColor: `${cat.color}20` }}
              >
                {cat.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-200">{cat.name}</p>
              </div>
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <button
                onClick={() => handleDelete(cat.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-danger p-1"
                aria-label="Delete"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
