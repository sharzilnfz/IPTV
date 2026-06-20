import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import * as schema from "./schema.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Detect Vercel environment
const isVercel = process.env.VERCEL === "1" || process.env.NOW_BUILDER === "1";

// On Vercel, the only writable directory is /tmp
const dataDir = isVercel ? "/tmp" : join(__dirname, "..", "data");
const dbPath = join(dataDir, "wc2026.db");

if (!isVercel) {
  mkdirSync(dataDir, { recursive: true });
}

const sqlite = new Database(dbPath);

if (!isVercel) {
  // Enable WAL mode for better concurrent performance locally
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
} else {
  // In serverless environments, standard journaling is safer for /tmp
  sqlite.pragma("journal_mode = DELETE");
  sqlite.pragma("foreign_keys = ON");
}

export const db = drizzle(sqlite, { schema });
export { sqlite };
