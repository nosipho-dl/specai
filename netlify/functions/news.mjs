// SpecAI live news: GET /api/news
//
// Fetches the feeds in data/feeds.json on Netlify's servers and returns the same
// JSON shape as scripts/fetch_news.py writes to data/news.json. Visitors' browsers
// only ever talk to this site; the feed publishers see Netlify, not the visitor.
// Netlify's CDN caches the response for 30 minutes, so feeds are fetched at most
// a few times an hour however many people visit.
//
// Needs a Git or CLI deploy (`netlify deploy --prod`). Drag-and-drop deploys don't
// run functions; the home page then falls back to data/news.json.

import feedsConfig from "../../data/feeds.json" with { type: "json" };

const USER_AGENT = "Mozilla/5.0 (compatible; SpecAI news reader)";
const PER_FEED = 15;
const MAX_AGE_DAYS = 21;
const TIMEOUT_MS = 8000;

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decode(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
      if (e[0] === "#") {
        const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(n) ? String.fromCodePoint(n) : m;
      }
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ")
    .trim();
}

// Text of the first <name> child (any namespace prefix) inside an item's XML.
function tag(xml, names) {
  for (const name of names) {
    const m = xml.match(new RegExp(`<(?:[\\w-]+:)?${name}(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[\\w-]+:)?${name}>`, "i"));
    if (m && m[1].trim()) return m[1];
  }
  return "";
}

function link(xml) {
  const rss = decode(tag(xml, ["link"]));
  if (/^https?:\/\//.test(rss)) return rss;
  let fallback = "";
  for (const m of xml.matchAll(/<link\b([^>]*)\/?>/gi)) {
    const href = (m[1].match(/href\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (!href) continue;
    const rel = (m[1].match(/rel\s*=\s*["']([^"']+)["']/i) || [])[1] || "alternate";
    if (rel === "alternate") return decode(href);
    fallback ||= decode(href);
  }
  if (fallback) return fallback;
  const guid = decode(tag(xml, ["guid", "id"]));
  return /^https?:\/\//.test(guid) ? guid : "";
}

function parseFeed(xml) {
  const out = [];
  for (const m of xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const body = m[2];
    const title = decode(tag(body, ["title"]));
    const url = link(body);
    const raw = decode(tag(body, ["pubDate", "published", "updated", "date", "issued"]));
    const date = raw ? new Date(raw) : null;
    if (title && url && date && !isNaN(date)) out.push({ title, url, date });
  }
  return out;
}

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return parseFeed(await res.text());
}

const rules = Object.entries(feedsConfig.rules).map(([topic, rx]) => [topic, new RegExp(rx, "i")]);

export default async () => {
  const now = Date.now();
  const cutoff = now - MAX_AGE_DAYS * 864e5;
  const results = await Promise.allSettled(feedsConfig.feeds.map(fetchFeed));

  const seen = new Set();
  const items = [];
  results.forEach((r, i) => {
    if (r.status !== "fulfilled") return;
    const feed = feedsConfig.feeds[i];
    r.value
      .filter((e) => e.date >= cutoff && e.date <= now + 2 * 36e5)
      .sort((a, b) => b.date - a.date)
      .slice(0, PER_FEED)
      .forEach((e) => {
        if (seen.has(e.url)) return;
        seen.add(e.url);
        const topics = [...feed.topics];
        for (const [topic, rx] of rules) if (!topics.includes(topic) && rx.test(e.title)) topics.push(topic);
        items.push({
          title: e.title,
          url: e.url,
          source: feed.source,
          date: e.date.toISOString().replace(/\.\d{3}Z$/, "Z"),
          region: feed.region,
          topics,
          lead: !!feed.lead,
          general: feed.topics.length === 0,
        });
      });
  });
  items.sort((a, b) => (a.date < b.date ? 1 : -1));

  // If nearly everything failed, don't let the CDN hold on to a thin result.
  const healthy = items.length >= 50;
  return new Response(JSON.stringify({ generated: new Date(now).toISOString().replace(/\.\d{3}Z$/, "Z"), items }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "Netlify-CDN-Cache-Control": healthy
        ? "public, durable, s-maxage=1800, stale-while-revalidate=3600"
        : "public, s-maxage=60",
    },
  });
};

export const config = { path: "/api/news" };
