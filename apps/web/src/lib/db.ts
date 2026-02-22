import Database from "better-sqlite3";
import { drizzle, BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import path from "path";
import fs from "fs";
import * as schema from "./schema";

let _db: BetterSQLite3Database<typeof schema> | null = null;

function resolveDbPath(): string {
  const envUrl = process.env.SQLITE_URL;
  if (envUrl) {
    const cleaned = envUrl.replace("file:", "");
    if (!path.isAbsolute(cleaned)) {
      return path.resolve(process.cwd(), cleaned);
    }
    return cleaned;
  }
  return path.resolve(process.cwd(), "expenses.db");
}

const DEFAULT_CATEGORIES = [
  { name: "Food & Dining", color: "#f59e0b", icon: "🍔" },
  { name: "Transportation", color: "#3b82f6", icon: "🚗" },
  { name: "Shopping", color: "#ec4899", icon: "🛍️" },
  { name: "Entertainment", color: "#8b5cf6", icon: "🎬" },
  { name: "Bills & Utilities", color: "#ef4444", icon: "📄" },
  { name: "Health", color: "#22c55e", icon: "💊" },
  { name: "Travel", color: "#06b6d4", icon: "✈️" },
  { name: "Other", color: "#64748b", icon: "📦" },
];

export function getDb() {
  if (!_db) {
    const dbPath = resolveDbPath();
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const sqlite = new Database(dbPath);
    sqlite.pragma("journal_mode = WAL");

    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        color TEXT NOT NULL DEFAULT '#6366f1',
        icon TEXT NOT NULL DEFAULT '💰',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        description TEXT NOT NULL,
        category_id INTEGER REFERENCES categories(id),
        date TEXT NOT NULL,
        notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);

    // Seed default categories if empty
    const count = sqlite.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number };
    if (count.c === 0) {
      const insert = sqlite.prepare("INSERT INTO categories (name, color, icon) VALUES (?, ?, ?)");
      for (const cat of DEFAULT_CATEGORIES) {
        insert.run(cat.name, cat.color, cat.icon);
      }
    }

    _db = drizzle(sqlite, { schema });
  }
  return _db;
}

export const db = new Proxy({} as BetterSQLite3Database<typeof schema>, {
  get(_, prop) {
    return (getDb() as any)[prop];
  },
});
