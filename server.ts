import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

async function searchWikipedia(query: string) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("list", "search");
  url.searchParams.set("srsearch", query);
  url.searchParams.set("srlimit", "6");
  url.searchParams.set("format", "json");
  url.searchParams.set("utf8", "1");

  const response = await fetch(url.toString(), {
    headers: { "User-Agent": "PosterBrief/1.0 (Editorial Design Studio)" },
  });
  if (!response.ok) {
    throw new Error(`Research search failed (${response.status}).`);
  }

  const data = (await response.json()) as {
    query?: {
      search?: Array<{
        title: string;
        pageid: number;
        snippet?: string;
      }>;
    };
  };

  const hits = data.query?.search ?? [];
  const sources = hits.map((hit) => ({
    title: hit.title,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(hit.title.replace(/ /g, "_"))}`,
  }));

  const notes: string[] = [];
  if (hits.length > 0) {
    notes.push(`Overview — ${hits.length} encyclopedia references found for “${query}”.`);
    for (const hit of hits.slice(0, 5)) {
      const cleanSnippet = stripHtml(hit.snippet ?? "");
      if (cleanSnippet) {
        notes.push(`${hit.title} — ${cleanSnippet}${cleanSnippet.endsWith(".") ? "" : "..."}`);
      }
    }
    notes.push(
      "Next Steps — Use the Pinterest, Behance, Are.na, or Google Images buttons above to collect matching layout, texture, and lighting references."
    );
  } else {
    notes.push(
      `No exact encyclopedia articles matched “${query}”. Try a shorter 2–3 word keyword or open the visual boards above.`
    );
  }

  return {
    query,
    summary: notes.join("\n"),
    sources,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Live theme research search backed by the free public Wikipedia API (no API key required)
  app.post("/api/research", async (req, res) => {
    try {
      const query = String(req.body?.query ?? "").trim().slice(0, 200);
      if (!query) {
        res.status(400).json({ error: "Please enter a theme or topic to research." });
        return;
      }

      // If a Gemini API key IS configured, use Google Search grounding for richer synthesis
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        try {
          const { GoogleGenAI } = await import("@google/genai");
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: { headers: { "User-Agent": "aistudio-build" } },
          });
          const posterContext = String(req.body?.posterContext ?? "").trim().slice(0, 200);
          const prompt = [
            `A beginner graphic designer is researching "${query}" to design a poster${posterContext ? ` (project context: ${posterContext})` : ""}.`,
            "Using web search, give a concise, practical visual research digest organized with short plain headings:",
            "1. Visual Motifs & Symbolism — concrete imagery, props, eras, or architectural cues worth looking up.",
            "2. Historical & Cultural References — real poster traditions, movements, or notable designers to study.",
            "3. Lighting, Texture & Composition Ideas — how to translate the mood into a beginner-friendly 2D poster.",
            "4. Suggested Keywords to Search Next — 4 short phrases for Pinterest or Behance.",
            "Keep the writing crisp, grounded, and easy to scan (under 240 words total).",
          ].join("\n");

          const interaction = await ai.interactions.create({
            model: "gemini-helium",
            input: prompt,
            tools: [{ type: "google_search" }],
            store: false,
          });

          const seenUrls = new Set<string>();
          const sources: Array<{ url: string; title?: string }> = [];
          for (const step of interaction.steps ?? []) {
            if (step.type === "model_output") {
              for (const block of step.content ?? []) {
                if (block.type === "text") {
                  for (const ann of block.annotations ?? []) {
                    if (ann.type === "url_citation" && ann.url && !seenUrls.has(ann.url)) {
                      seenUrls.add(ann.url);
                      sources.push({ url: ann.url, title: ann.title });
                    }
                  }
                }
              }
            }
          }

          const summary = (interaction.output_text ?? "").trim();
          if (summary) {
            res.json({ query, summary, sources: sources.slice(0, 8) });
            return;
          }
        } catch (geminiErr) {
          console.warn(
            "[PosterBrief] Falling back to Wikipedia search:",
            geminiErr instanceof Error ? geminiErr.message : geminiErr
          );
        }
      }

      const wikiResult = await searchWikipedia(query);
      res.json(wikiResult);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not complete research search.";
      console.error("[PosterBrief Research Error]", message);
      res.status(500).json({ error: message });
    }
  });

  // Frontend serving
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PosterBrief server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
