import { sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * stream_links — stores the M3U / stream URL for each match
 *
 * match_id   : unique match identifier (e.g. "m001")
 * url        : the M3U / HLS / RTMP stream URL
 * updated_at : ISO timestamp in Bangladesh Time (BDT, UTC+6) when last updated
 */
export const streamLinks = sqliteTable("stream_links", {
  matchId:   text("match_id").primaryKey(),
  url:       text("url").notNull(),
  updatedAt: text("updated_at").notNull(),
});
