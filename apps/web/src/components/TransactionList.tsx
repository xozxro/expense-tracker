"use client";

import { cn } from "@/lib/cn";

interface Transaction {
  id: number;
  amount: number;
  description: string;
  categoryId: number | null;
  date: string;
  notes: string | null;
  categoryName: string | null;
  categoryColor: string | null;
  categoryIcon: string | null;
}

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: number) => void;
}

export function TransactionList({ transactions, onDelete }: TransactionListProps) {
  function formatDate(dateStr: string) {
    const date = new Date(dateStr + "T00:00:00");
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-3xl mb-2">💸</p>
        <p className="text-sm text-slate-400">No expenses recorded yet</p>
      </div>
    );
  }

  // Group by date
  const grouped = transactions.reduce(
    (acc, t) => {
      const key = t.date;
      if (!acc[key]) acc[key] = [];
      acc[key].push(t);
      return acc;
    },
    {} as Record<string, Transaction[]>
  );

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([date, items]) => (
        <div key={date}>
          <p className="text-xs text-slate-500 mb-2 pl-1">{formatDate(date)}</p>
          <div className="space-y-1.5">
            {items.map((t) => (
              <div
                key={t.id}
                className={cn(
                  "group flex items-center gap-3 bg-glass border border-glass-border",
                  "rounded-xl p-3.5 backdrop-blur-xl hover:bg-glass-strong transition-all"
                )}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                  style={{ backgroundColor: `${t.categoryColor || "#6366f1"}20` }}
                >
                  {t.categoryIcon || "📦"}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{t.description}</p>
                  <p className="text-xs text-slate-500">
                    {t.categoryName || "Uncategorized"}
                    {t.notes && ` · ${t.notes}`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    -${t.amount.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onDelete(t.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-danger p-1"
                    aria-label="Delete"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
