"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";
import type { Category } from "@/lib/schema";

interface AddExpenseFormProps {
  onAdd: () => void;
}

export function AddExpenseForm({ onAdd }: AddExpenseFormProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || !description.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(amount),
          description: description.trim(),
          categoryId: categoryId || undefined,
          date,
          notes: notes.trim() || undefined,
        }),
      });

      if (res.ok) {
        setAmount("");
        setDescription("");
        setNotes("");
        setExpanded(false);
        onAdd();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-glass border border-glass-border rounded-2xl p-5 backdrop-blur-xl glass-card">
        <div className="flex gap-3">
          <div className="relative flex-shrink-0">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onFocus={() => setExpanded(true)}
              placeholder="0.00"
              className="glass-input w-28 pl-7 pr-3 py-3 text-sm"
            />
          </div>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onFocus={() => setExpanded(true)}
            placeholder="What did you spend on?"
            className="glass-input flex-1 px-4 py-3 text-sm"
          />
          <button
            type="submit"
            disabled={!amount || !description.trim() || loading}
            className={cn(
              "px-5 py-3 rounded-xl text-sm font-medium transition-all",
              "bg-accent hover:bg-accent-hover text-white",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              "shadow-lg shadow-accent/20"
            )}
          >
            {loading ? "..." : "Add"}
          </button>
        </div>

        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out",
            expanded ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="glass-input px-3 py-2 text-xs cursor-pointer"
              >
                <option value="" className="bg-slate-800">Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-800">
                    {c.icon} {c.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="glass-input px-3 py-2 text-xs"
              />

              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notes (optional)"
                className="glass-input flex-1 px-3 py-2 text-xs min-w-[140px]"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
