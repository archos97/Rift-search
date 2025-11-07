import express from "express";
import fetch from "node-fetch";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// Serve index.html at root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API route for search
app.get("/api/search", async (req, res) => {
  const query = req.query.q;
  if (!query) return res.json({ results: [] });

  const searxUrl = `https://searx.org/search?q=${encodeURIComponent(query)}&format=json`;

  try {
    const response = await fetch(searxUrl);
    const data = await response.json();

    const results = data.results.map(item => ({
      title: item.title,
      url: item.url,
      content: item.content
    }));

    res.json({ results });
  } catch (err) {
    console.error(err);
    res.json({ results: [] });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Rift Search running on port ${PORT}`);
});
