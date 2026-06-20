import "dotenv/config";
import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Express App ───────────────────────────────────────────────────
const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(join(__dirname)));

// ── Local CORS Proxy Route for HLS Stream ──────────────────────────
app.get("/proxy", async (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) {
    return res.status(400).send("Missing 'url' query parameter");
  }

  try {
    const response = await fetch(targetUrl);
    
    // Forward relevant headers from the target response
    const contentType = response.headers.get("content-type");
    if (contentType) {
      res.setHeader("Content-Type", contentType);
    }
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Read and send the body as a buffer to support both text manifests and binary segments
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.send(buffer);
  } catch (error) {
    console.error("[Proxy Error]:", error);
    res.status(500).send("Proxy error: " + error.message);
  }
});


// ── Start Server ──────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("");
  console.log("  ⚽ FIFA World Cup 2026 – IPTV Schedule");
  console.log("  ─────────────────────────────────────────");
  console.log(`  🌍 App:  http://localhost:${PORT}`);
  console.log("  ─────────────────────────────────────────");
  console.log("");
});

