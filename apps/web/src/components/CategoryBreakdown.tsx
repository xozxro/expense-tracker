"use client";

interface CategoryData {
  categoryId: number | null;
  categoryName: string | null;
  categoryColor: string | null;
  categoryIcon: string | null;
  total: number;
  count: number;
}

interface CategoryBreakdownProps {
  data: CategoryData[];
  total: number;
}

export function CategoryBreakdown({ data, total }: CategoryBreakdownProps) {
  if (data.length === 0) {
    return (
      <div className="bg-glass border border-glass-border rounded-2xl p-6 backdrop-blur-xl glass-card">
        <h2 className="text-lg font-semibold text-white mb-4">By Category</h2>
        <p className="text-sm text-slate-400 text-center py-8">No expenses yet</p>
      </div>
    );
  }

  return (
    <div className="bg-glass border border-glass-border rounded-2xl p-6 backdrop-blur-xl glass-card">
      <h2 className="text-lg font-semibold text-white mb-4">By Category</h2>

      {/* Donut-style progress bars */}
      <div className="space-y-3">
        {data.map((cat, i) => {
          const pct = total > 0 ? (cat.total / total) * 100 : 0;
          return (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{cat.categoryIcon || "📦"}</span>
                  <span className="text-sm text-slate-200">{cat.categoryName || "Uncategorized"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">{pct.toFixed(0)}%</span>
                  <span className="text-sm font-medium text-white">${cat.total.toFixed(2)}</span>
                </div>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: cat.categoryColor || "#6366f1",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
