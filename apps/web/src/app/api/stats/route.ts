import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { expenses, categories } from "@/lib/schema";
import { eq, sql, gte, lte, and, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Default to current month
  const now = new Date();
  const startDate =
    searchParams.get("startDate") ||
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
  const endDate =
    searchParams.get("endDate") ||
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-31`;

  // Total spending in period
  const totalResult = await db
    .select({ total: sql<number>`COALESCE(SUM(${expenses.amount}), 0)` })
    .from(expenses)
    .where(and(gte(expenses.date, startDate), lte(expenses.date, endDate)));

  const total = totalResult[0]?.total ?? 0;

  // Spending by category
  const byCategory = await db
    .select({
      categoryId: expenses.categoryId,
      categoryName: categories.name,
      categoryColor: categories.color,
      categoryIcon: categories.icon,
      total: sql<number>`SUM(${expenses.amount})`,
      count: sql<number>`COUNT(*)`,
    })
    .from(expenses)
    .leftJoin(categories, eq(expenses.categoryId, categories.id))
    .where(and(gte(expenses.date, startDate), lte(expenses.date, endDate)))
    .groupBy(expenses.categoryId)
    .orderBy(desc(sql`SUM(${expenses.amount})`));

  // Monthly totals (last 6 months)
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const monthlyStart = `${sixMonthsAgo.getFullYear()}-${String(sixMonthsAgo.getMonth() + 1).padStart(2, "0")}-01`;

  const monthly = await db
    .select({
      month: sql<string>`strftime('%Y-%m', ${expenses.date})`,
      total: sql<number>`SUM(${expenses.amount})`,
      count: sql<number>`COUNT(*)`,
    })
    .from(expenses)
    .where(gte(expenses.date, monthlyStart))
    .groupBy(sql`strftime('%Y-%m', ${expenses.date})`)
    .orderBy(sql`strftime('%Y-%m', ${expenses.date})`);

  // Transaction count this period
  const countResult = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(expenses)
    .where(and(gte(expenses.date, startDate), lte(expenses.date, endDate)));

  const transactionCount = countResult[0]?.count ?? 0;

  // Average per transaction
  const avgPerTransaction = transactionCount > 0 ? total / transactionCount : 0;

  return NextResponse.json({
    total,
    transactionCount,
    avgPerTransaction,
    byCategory,
    monthly,
    period: { startDate, endDate },
  });
}
