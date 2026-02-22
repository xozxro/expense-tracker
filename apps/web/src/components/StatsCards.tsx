"use client";

interface StatsCardsProps {
  total: number;
  transactionCount: number;
  avgPerTransaction: number;
}

export function StatsCards({ total, transactionCount, avgPerTransaction }: StatsCardsProps) {
  const fmt = (n: number) => `$${n.toFixed(2)}`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-glass border border-glass-border rounded-2xl p-5 backdrop-blur-xl glass-card">
        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Total Spent</p>
        <p className="text-2xl font-bold text-white">{fmt(total)}</p>
        <p className="text-xs text-slate-500 mt-1">this month</p>
      </div>
      <div className="bg-glass border border-glass-border rounded-2xl p-5 backdrop-blur-xl glass-card">
        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Transactions</p>
        <p className="text-2xl font-bold text-white">{transactionCount}</p>
        <p className="text-xs text-slate-500 mt-1">this month</p>
      </div>
      <div className="bg-glass border border-glass-border rounded-2xl p-5 backdrop-blur-xl glass-card">
        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Avg / Transaction</p>
        <p className="text-2xl font-bold text-white">{fmt(avgPerTransaction)}</p>
        <p className="text-xs text-slate-500 mt-1">this month</p>
      </div>
    </div>
  );
}
