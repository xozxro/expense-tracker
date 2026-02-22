import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { expenses, categories } from "@/lib/schema";
import { desc, eq, and, gte, lte, like, SQL } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const categoryId = searchParams.get("categoryId");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const conditions: SQL[] = [];

  if (search) {
    conditions.push(like(expenses.description, `%${search}%`));
  }
  if (categoryId) {
    conditions.push(eq(expenses.categoryId, parseInt(categoryId)));
  }
  if (startDate) {
    conditions.push(gte(expenses.date, startDate));
  }
  if (endDate) {
    conditions.push(lte(expenses.date, endDate));
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const results = await db
    .select({
      id: expenses.id,
      amount: expenses.amount,
      description: expenses.description,
      categoryId: expenses.categoryId,
      date: expenses.date,
      notes: expenses.notes,
      createdAt: expenses.createdAt,
      categoryName: categories.name,
      categoryColor: categories.color,
      categoryIcon: categories.icon,
    })
    .from(expenses)
    .leftJoin(categories, eq(expenses.categoryId, categories.id))
    .where(where)
    .orderBy(desc(expenses.date), desc(expenses.createdAt));

  return NextResponse.json(results);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { amount, description, categoryId, date, notes } = body;

  if (!amount || !description?.trim() || !date) {
    return NextResponse.json(
      { error: "Amount, description, and date are required" },
      { status: 400 }
    );
  }

  const result = await db
    .insert(expenses)
    .values({
      amount: parseFloat(amount),
      description: description.trim(),
      categoryId: categoryId ? parseInt(categoryId) : null,
      date,
      notes: notes?.trim() || null,
    })
    .returning();

  return NextResponse.json(result[0], { status: 201 });
}
