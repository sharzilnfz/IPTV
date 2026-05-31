import "dotenv/config";
import express from "express";
import cors from "cors";
import { eq } from "drizzle-orm";
import { db, sqlite } from "./db/index.js";
import { streamLinks } from "./db/schema.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Bootstrap DB table (run once on startup) ─────────────────────
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS stream_links (
    match_id   TEXT PRIMARY KEY,
    url        TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )
`);

// ── BD Time helper ────────────────────────────────────────────────
function bdtNow() {
  return new Date().toLocaleString("en-BD", {
    timeZone: "Asia/Dhaka",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hour12: false,
  });
}

// ── Express App ───────────────────────────────────────────────────
const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(join(__dirname)));

// ── API Routes ────────────────────────────────────────────────────

/**
 * GET /api/links
 * Returns all stream links as a flat { matchId: url } map
 */
app.get("/api/links", async (req, res) => {
  try {
    const rows = await db.select().from(streamLinks);
    const result = {};
    for (const row of rows) {
      result[row.matchId] = row.url;
    }
    res.json({ ok: true, links: result });
  } catch (err) {
    console.error("[GET /api/links]", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

/**
 * POST /api/links
 * Body: { "m001": "http://...", "m002": "http://...", ... }
 * Upserts all provided links. If URL is empty string, deletes the row.
 */
app.post("/api/links", async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== "object") {
    return res.status(400).json({ ok: false, error: "Body must be a JSON object of { matchId: url }" });
  }

  const now = bdtNow();

  try {
    // Use a transaction for atomicity
    const upsert = db.transaction(() => {
      for (const [matchId, url] of Object.entries(body)) {
        if (typeof url !== "string") continue;

        if (url.trim() === "") {
          // Empty URL = delete the row
          sqlite.prepare("DELETE FROM stream_links WHERE match_id = ?").run(matchId);
        } else {
          // Upsert
          sqlite
            .prepare(`
              INSERT INTO stream_links (match_id, url, updated_at)
              VALUES (?, ?, ?)
              ON CONFLICT(match_id) DO UPDATE SET
                url = excluded.url,
                updated_at = excluded.updated_at
            `)
            .run(matchId, url.trim(), now);
        }
      }
    });

    upsert();
    res.json({ ok: true, savedAt: now });
  } catch (err) {
    console.error("[POST /api/links]", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

/**
 * DELETE /api/links/:matchId
 * Remove a single match's stream link
 */
app.delete("/api/links/:matchId", async (req, res) => {
  const { matchId } = req.params;
  try {
    await db.delete(streamLinks).where(eq(streamLinks.matchId, matchId));
    res.json({ ok: true, deleted: matchId });
  } catch (err) {
    console.error(`[DELETE /api/links/${matchId}]`, err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

/**
 * GET /api/links/:matchId
 * Get stream link for a single match
 */
app.get("/api/links/:matchId", async (req, res) => {
  const { matchId } = req.params;
  try {
    const rows = await db
      .select()
      .from(streamLinks)
      .where(eq(streamLinks.matchId, matchId));

    if (rows.length === 0) {
      return res.json({ ok: true, link: null });
    }
    res.json({ ok: true, link: rows[0].url, updatedAt: rows[0].updatedAt });
  } catch (err) {
    console.error(`[GET /api/links/${matchId}]`, err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ── Start Server ──────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("");
  console.log("  ⚽ FIFA World Cup 2026 – IPTV Schedule");
  console.log("  ─────────────────────────────────────────");
  console.log(`  🌍 App:  http://localhost:${PORT}`);
  console.log(`  🗄️  DB:   ./data/wc2026.db  (SQLite)`);
  console.log(`  🕐 TZ:   Bangladesh Time (BDT, UTC+6)`);
  console.log("  ─────────────────────────────────────────");
  console.log(`  Admin password: admin2026`);
  console.log("");
});
