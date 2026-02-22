import { Dashboard } from "@/components/Dashboard";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              💰 Expenses
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Track your spending. Stay in control.
            </p>
          </div>
          <Link
            href="/categories"
            className="px-4 py-2.5 rounded-xl bg-glass border border-glass-border hover:bg-glass-strong transition-all backdrop-blur-xl text-sm text-slate-300"
          >
            Categories
          </Link>
        </div>

        <Dashboard />

        <div className="mt-12 text-center">
          <p className="text-xs text-slate-600">Built with ♥ by Cipher</p>
        </div>
      </div>
    </main>
  );
}
