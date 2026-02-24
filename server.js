require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cheerio = require("cheerio");
const pdfParse = require("pdf-parse");

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

const CHAT_API_PORT = Number(process.env.CHAT_API_PORT || 4000);
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";
const REQUEST_TIMEOUT_MS = Number(process.env.REQUEST_TIMEOUT_MS || 15000);
const MAX_PAGES = Number(process.env.MAX_PAGES || 12);
const MAX_PDFS = Number(process.env.MAX_PDFS || 10);
const MAX_CONTEXT_CHARS = Number(process.env.MAX_CONTEXT_CHARS || 90000);
const PAGE_TEXT_LIMIT = Number(process.env.PAGE_TEXT_LIMIT || 9000);
const PDF_TEXT_LIMIT = Number(process.env.PDF_TEXT_LIMIT || 13000);
const CRAWL_CACHE_TTL_MS = Number(process.env.CRAWL_CACHE_TTL_MS || 10 * 60 * 1000);
const PDF_CACHE_TTL_MS = Number(process.env.PDF_CACHE_TTL_MS || 12 * 60 * 60 * 1000);

const crawlCache = new Map();
const pdfCache = new Map();

const USER_AGENT = "Cincosol-Site-Assistant/1.0";

function normalizeWhitespace(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function clampText(text, maxChars) {
  if (!text) return "";
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars)} ...[truncated]`;
}

function isHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isPdfUrl(url) {
  return /\.pdf(?:$|[?#])/i.test(url);
}

function normalizeUrl(input, fallbackBase) {
  if (!input) return null;

  try {
    return new URL(input, fallbackBase).toString();
  } catch {
    return null;
  }
}

function toOrigin(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

function sanitizeForPrompt(text) {
  return String(text || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ");
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": USER_AGENT,
        ...(options.headers || {}),
      },
    });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

function extractTextAndLinks(html, baseUrl) {
  const $ = cheerio.load(html);

  $("script, style, noscript, iframe, svg, canvas").remove();

  const text = normalizeWhitespace($("body").text());
  const links = new Set();

  $("a[href]").each((_, element) => {
    const href = $(element).attr("href");
    const absolute = normalizeUrl(href, baseUrl);
    if (!absolute || !isHttpUrl(absolute)) return;
    links.add(absolute.split("#")[0]);
  });

  return { text, links: [...links] };
}

function getCached(map, key) {
  const cached = map.get(key);
  if (!cached) return null;
  if (Date.now() > cached.expiresAt) {
    map.delete(key);
    return null;
  }
  return cached.value;
}

function setCached(map, key, value, ttlMs) {
  map.set(key, {
    value,
    expiresAt: Date.now() + ttlMs,
  });
}

async function crawlWebsite(baseUrl) {
  const origin = toOrigin(baseUrl);
  const cacheKey = origin || baseUrl;
  const cached = getCached(crawlCache, cacheKey);
  if (cached) return cached;

  const queue = [baseUrl];
  const visited = new Set();
  const pages = [];
  const pdfLinks = new Set();

  while (queue.length > 0 && pages.length < MAX_PAGES) {
    const current = queue.shift();
    if (!current || visited.has(current)) continue;
    visited.add(current);

    try {
      const response = await fetchWithTimeout(current);
      if (!response.ok) continue;

      const contentType = (response.headers.get("content-type") || "").toLowerCase();

      if (contentType.includes("application/pdf") || isPdfUrl(current)) {
        pdfLinks.add(current);
        continue;
      }

      if (!contentType.includes("text/html")) continue;

      const html = await response.text();
      const { text, links } = extractTextAndLinks(html, current);

      if (text) {
        pages.push({
          url: current,
          text: clampText(text, PAGE_TEXT_LIMIT),
        });
      }

      for (const link of links) {
        if (isPdfUrl(link)) {
          pdfLinks.add(link);
          continue;
        }

        if (toOrigin(link) === origin && !visited.has(link)) {
          queue.push(link);
        }
      }
    } catch {
      continue;
    }
  }

  const result = {
    pages,
    pdfLinks: [...pdfLinks].slice(0, MAX_PDFS),
  };

  setCached(crawlCache, cacheKey, result, CRAWL_CACHE_TTL_MS);
  return result;
}

async function extractPdfText(pdfUrl) {
  const cached = getCached(pdfCache, pdfUrl);
  if (cached) return cached;

  try {
    const response = await fetchWithTimeout(pdfUrl);
    if (!response.ok) return "";

    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/pdf") && !isPdfUrl(pdfUrl)) return "";

    const arrayBuffer = await response.arrayBuffer();
    const parsed = await pdfParse(Buffer.from(arrayBuffer));
    const text = clampText(normalizeWhitespace(parsed.text || ""), PDF_TEXT_LIMIT);

    setCached(pdfCache, pdfUrl, text, PDF_CACHE_TTL_MS);
    return text;
  } catch {
    return "";
  }
}

function normalizeHistory(history) {
  if (!Array.isArray(history)) return [];

  return history
    .slice(-8)
    .map((entry) => ({
      role: entry?.role === "assistant" ? "assistant" : "user",
      text: clampText(normalizeWhitespace(entry?.text || ""), 1200),
    }))
    .filter((entry) => entry.text);
}

function normalizeClientLinks(links, baseUrl) {
  if (!Array.isArray(links)) return [];
  const normalized = new Set();

  for (const link of links) {
    const absolute = normalizeUrl(link, baseUrl);
    if (!absolute || !isHttpUrl(absolute)) continue;
    normalized.add(absolute.split("#")[0]);
  }

  return [...normalized];
}

function buildPrompt({
  question,
  history,
  pageText,
  crawlResult,
  pdfDocs,
  links,
  pageUrl,
  siteUrl,
}) {
  const historyText = history
    .map((item) => `${item.role === "assistant" ? "Assistant" : "User"}: ${item.text}`)
    .join("\n");

  const pageSections = crawlResult.pages
    .map((page, index) => `[WEB_PAGE_${index + 1}] ${page.url}\n${page.text}`)
    .join("\n\n");

  const pdfSections = pdfDocs
    .map((pdf, index) => `[PDF_${index + 1}] ${pdf.url}\n${pdf.text}`)
    .join("\n\n");

  const currentPageSection = pageText
    ? `[CURRENT_PAGE_SNAPSHOT] ${pageUrl || siteUrl}\n${pageText}`
    : "";

  const linksSection = links.length
    ? `[DISCOVERED_LINKS]\n${links.slice(0, 50).join("\n")}`
    : "";

  const rawContext = [currentPageSection, pageSections, pdfSections, linksSection]
    .filter(Boolean)
    .join("\n\n");

  const context = sanitizeForPrompt(clampText(rawContext, MAX_CONTEXT_CHARS));
  const safeQuestion = sanitizeForPrompt(question);

  return `
You are a website support assistant for Cincosol.
Answer ONLY from the provided CONTEXT.
If the answer is not present in CONTEXT, clearly say you could not find it on the website/documents.
Keep responses concise and factual.

Recent conversation:
${historyText || "No prior messages."}

CONTEXT:
${context || "No context was collected."}

User question:
${safeQuestion}
`.trim();
}

async function queryGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set.");
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetchWithTimeout(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 700,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini error ${response.status}: ${errorText.slice(0, 350)}`);
  }

  const data = await response.json();
  const text = (data?.candidates || [])
    .flatMap((candidate) => candidate?.content?.parts || [])
    .map((part) => part?.text || "")
    .join("\n")
    .trim();

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  return text;
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  const question = normalizeWhitespace(req.body?.question || "");
  if (!question) {
    return res.status(400).json({ error: "Question is required." });
  }

  const requestedSiteUrl = req.body?.siteUrl || process.env.SITE_URL || req.body?.pageUrl;
  const normalizedSiteUrl = normalizeUrl(requestedSiteUrl, undefined);

  if (!normalizedSiteUrl || !isHttpUrl(normalizedSiteUrl)) {
    return res.status(400).json({
      error:
        "A valid site URL is required. Pass siteUrl in the request or set SITE_URL in environment.",
    });
  }

  const pageUrl = normalizeUrl(req.body?.pageUrl || normalizedSiteUrl, normalizedSiteUrl);
  const pageText = clampText(normalizeWhitespace(req.body?.pageText || ""), 25000);
  const history = normalizeHistory(req.body?.history);
  const links = normalizeClientLinks(req.body?.links || [], normalizedSiteUrl);
  const clientPdfLinks = normalizeClientLinks(req.body?.pdfLinks || [], normalizedSiteUrl).filter(
    (url) => isPdfUrl(url)
  );

  try {
    const crawlResult = await crawlWebsite(normalizedSiteUrl);
    const allPdfLinks = [...new Set([...crawlResult.pdfLinks, ...clientPdfLinks])].slice(0, MAX_PDFS);

    const pdfDocs = [];
    for (const pdfUrl of allPdfLinks) {
      const text = await extractPdfText(pdfUrl);
      if (!text) continue;
      pdfDocs.push({ url: pdfUrl, text });
    }

    const prompt = buildPrompt({
      question,
      history,
      pageText,
      crawlResult,
      pdfDocs,
      links,
      pageUrl,
      siteUrl: normalizedSiteUrl,
    });

    const answer = await queryGemini(prompt);

    return res.json({
      answer,
      sources: {
        pages: crawlResult.pages.map((page) => page.url),
        pdfs: pdfDocs.map((pdf) => pdf.url),
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      error: "Failed to generate response from Gemini.",
      details: error.message,
    });
  }
});

app.listen(CHAT_API_PORT, () => {
  console.log(`Chat API server running on http://localhost:${CHAT_API_PORT}`);
});
