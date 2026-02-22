"use client";

interface MonthlyData {
  month: string;
  total: number;
  count: number;
}

interface MonthlyChartProps {
  data: MonthlyData[];
}

export function MonthlyChart({ data }: MonthlyChartProps) {
  if (data.length === 0) {
    return (
      <div className="bg-glass border border-glass-border rounded-2xl p-6 backdrop-blur-xl glass-card">
        <h2 className="text-lg font-semibold text-white mb-4">Monthly Spending</h2>
        <p className="text-sm text-slate-400 text-center py-8">No data yet</p>
      </div>
    );
  }

  const maxTotal = Math.max(...data.map((d) => d.total), 1);

  function formatMonth(m: string) {
    const [year, month] = m.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { month: "short" });
  }

  return (
    <div className="bg-glass border border-glass-border rounded-2xl p-6 backdrop-blur-xl glass-card">
      <h2 className="text-lg font-semibold text-white mb-4">Monthly Spending</h2>

      <div className="flex items-end gap-2 h-40">
        {data.map((d) => {
          const heightPct = (d.total / maxTotal) * 100;
          return (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] text-slate-400">${d.total.toFixed(0)}</span>
              <div className="w-full flex justify-center" style={{ height: "120px" }}>
                <div
                  className="bar-chart-bar w-full max-w-[40px] rounded-t-lg bg-accent/80 hover:bg-accent transition-colors"
                  style={{ height: `${heightPct}%`, minHeight: d.total > 0 ? "4px" : "0" }}
                />
              </div>
              <span className="text-[11px] text-slate-500">{formatMonth(d.month)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
