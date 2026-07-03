import Parser from "rss-parser";
import { FEEDS } from "./feeds";

const parser = new Parser({
  timeout: 8000,
  headers: { "User-Agent": "TambayanNewsBot/1.0 (+https://example.com)" }
});

function sourceFromLink(link = "") {
  try {
    const host = new URL(link).hostname.replace(/^www\./, "");
    return host;
  } catch {
    return "";
  }
}

function stripHtml(input = "") {
  return input.replace(/<[^>]*>/g, "").trim();
}

async function fetchFeed(feed) {
  try {
    const parsed = await parser.parseURL(feed.url);
    return (parsed.items || []).map((item) => ({
      id: item.guid || item.link,
      title: stripHtml(item.title || ""),
      snippet: stripHtml(item.contentSnippet || item.content || "").slice(0, 220),
      link: item.link,
      publishedAt: item.isoDate || item.pubDate || null,
      category: feed.label,
      categoryId: feed.id,
      source: sourceFromLink(item.link) || feed.label
    }));
  } catch (err) {
    console.error(`[feeds] failed to fetch ${feed.id}:`, err.message);
    return [];
  }
}

/**
 * Fetches every configured feed in parallel, merges, dedupes by title, and
 * sorts newest-first. A feed timing out or failing never blocks the others.
 */
export async function getNews({ limit = 40 } = {}) {
  const results = await Promise.all(FEEDS.map(fetchFeed));
  const merged = results.flat();

  const seen = new Set();
  const deduped = merged.filter((item) => {
    const key = item.title.toLowerCase().trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  deduped.sort((a, b) => {
    const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return dateB - dateA;
  });

  return {
    items: deduped.slice(0, limit),
    fetchedAt: new Date().toISOString(),
    totalSources: FEEDS.length
  };
}
