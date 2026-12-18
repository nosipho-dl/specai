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

function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

// Plain text of a feed field: unwrap CDATA, drop tags, decode entities.
function decode(s) {
  return decodeEntities(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, ""))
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

const IMG_EXT = /\.(?:jpe?g|png|webp|gif|avif)(?:[?#]|$)/i;
// https only; no SVG (it can carry scripts) and no emoji or tracking pixels.
const SKIP_IMG = /\.svgz?(?:[?#]|$)|\/emoji\/|gravatar\.com|feeds\.feedburner\.com|\/pixel\.(?:gif|png)|\b1x1\.(?:gif|png)/i;

function attr(attrs, name) {
  const m = attrs.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  return m ? decode(m[1]) : "";
}

// The HTML carried in a feed field: CDATA sections are raw HTML, anything else
// is entity-escaped HTML.
function fieldHtml(s) {
  return s.split(/(<!\[CDATA\[[\s\S]*?\]\]>)/)
    .map((part) => (part.startsWith("<![CDATA[") ? part.slice(9, -3) : decodeEntities(part)))
    .join("");
}

// The image the publisher attached to this story in its feed, if any. Same rules
// as feed_image() in scripts/fetch_news.py.
function feedImage(body) {
  const found = [];
  for (const m of body.matchAll(/<(?:[\w-]+:)?(thumbnail|content|enclosure|link)\b([^>]*)>/gi)) {
    const name = m[1].toLowerCase(), a = m[2];
    const url = attr(a, "url") || attr(a, "href");
    if (!url) continue;
    const type = attr(a, "type");
    const ok = name === "thumbnail"
      || (name === "content" && (attr(a, "medium") === "image" || type.startsWith("image/") || IMG_EXT.test(url)))
      || ((name === "enclosure" || name === "link") && type.startsWith("image/"));
    if (ok) found.push([parseInt(attr(a, "width"), 10) || 0, url]);
  }
  if (!found.length) {
    for (const field of ["description", "summary", "encoded", "content"]) {
      const htmlText = tag(body, [field]);
      if (!htmlText) continue;
      const m = fieldHtml(htmlText).match(/<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/i);
      if (m) { found.push([0, decode(m[1])]); break; }
    }
  }
  const usable = found.filter(([, u]) => u.startsWith("https://") && !SKIP_IMG.test(u));
  if (!usable.length) return "";
  const big = usable.filter(([w]) => w >= 480).sort((x, y) => x[0] - y[0]);
  return (big[0] || usable[0])[1];
}

function parseFeed(xml) {
  const out = [];
  for (const m of xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const body = m[2];
    const title = decode(tag(body, ["title"]));
    const url = link(body);
    const raw = decode(tag(body, ["pubDate", "published", "updated", "date", "issued"]));
    const date = raw ? new Date(raw) : null;
    if (title && url && date && !isNaN(date)) out.push({ title, url, date, image: feedImage(body) });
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
          image: e.image,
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
