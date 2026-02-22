"use client";

import { useState, useEffect, useCallback } from "react";
import { StatsCards } from "./StatsCards";
import { CategoryBreakdown } from "./CategoryBreakdown";
import { MonthlyChart } from "./MonthlyChart";
import { TransactionList } from "./TransactionList";
import { AddExpenseForm } from "./AddExpenseForm";

interface Stats {
  total: number;
  transactionCount: number;
  avgPerTransaction: number;
  byCategory: Array<{
    categoryId: number | null;
    categoryName: string | null;
    categoryColor: string | null;
    categoryIcon: string | null;
    total: number;
    count: number;
  }>;
  monthly: Array<{
    month: string;
    total: number;
    count: number;
  }>;
}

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

export function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const refresh = useCallback(async () => {
    const [statsRes, txRes] = await Promise.all([
      fetch("/api/stats"),
      fetch("/api/expenses"),
    ]);
    const [statsData, txData] = await Promise.all([
      statsRes.json(),
      txRes.json(),
    ]);
    setStats(statsData);
    setTransactions(txData);
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) refresh();
  }, [mounted, refresh]);

  async function handleDelete(id: number) {
    await fetch(`/api/expenses/${id}`, { method: "DELETE" });
    refresh();
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AddExpenseForm onAdd={refresh} />

      {stats && (
        <>
          <StatsCards
            total={stats.total}
            transactionCount={stats.transactionCount}
            avgPerTransaction={stats.avgPerTransaction}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryBreakdown data={stats.byCategory} total={stats.total} />
            <MonthlyChart data={stats.monthly} />
          </div>
        </>
      )}

      <div className="bg-glass border border-glass-border rounded-2xl p-6 backdrop-blur-xl glass-card">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Transactions</h2>
        <TransactionList transactions={transactions} onDelete={handleDelete} />
      </div>
    </div>
  );
}
