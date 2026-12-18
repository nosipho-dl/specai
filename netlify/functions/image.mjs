// SpecAI news thumbnails: GET /api/image/<base64url of the image URL>
//
// The URL is base64url-encoded in the path, not a query string: Netlify's image
// service (which resizes these) decodes nested query strings, which would mangle
// publisher URLs that carry their own ?query.
//
// Visitors' browsers load story images from this site, never from the
// publisher, so publishers don't see who reads SpecAI. Only images that appear in
// the current news (from /api/news, or the data/news.json fallback) are served,
// so this can't be used as an open proxy. Netlify's CDN caches each image, so a
// publisher's server is asked for it about once, however many people visit.
// Nothing is stored permanently.

const USER_AGENT = "Mozilla/5.0 (compatible; SpecAI news reader)";
const TIMEOUT_MS = 8000;
const MAX_BYTES = 6 * 1024 * 1024;
const ALLOW_LIST_TTL_MS = 10 * 60 * 1000;

let allowed = { at: 0, urls: new Set() };
let pending = null;

// Image URLs in the current news. /api/news is normally answered from Netlify's
// CDN cache, so this is quick; the static snapshot is the fallback.
function loadAllowed(origin) {
  if (Date.now() - allowed.at < ALLOW_LIST_TTL_MS && allowed.urls.size) return Promise.resolve(allowed.urls);
  // Requests arriving together share one load.
  pending ||= (async () => {
    for (const [path, timeout] of [["/api/news", 6000], ["/data/news.json", 3000]]) {
      try {
        const res = await fetch(origin + path, { signal: AbortSignal.timeout(timeout) });
        if (!res.ok) continue;
        const urls = new Set();
        ((await res.json()).items || []).forEach((it) => it.image && urls.add(it.image));
        if (urls.size) {
          allowed = { at: Date.now(), urls };
          return urls;
        }
      } catch {
        // try the next source
      }
    }
    return allowed.urls;
  })().finally(() => { pending = null; });
  return pending;
}

// The real format, from the file's first bytes. Anything else (SVG, HTML, ...) is refused.
function sniff(bytes) {
  const b = new Uint8Array(bytes, 0, Math.min(16, bytes.byteLength));
  const ascii = (from, to) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "image/png";
  if (ascii(0, 4) === "GIF8") return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(4, 8) === "ftyp" && /^avi[fs]$/.test(ascii(8, 12))) return "image/avif";
  return "";
}

function notFound() {
  return new Response("Not found", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}

export default async (req) => {
  const reqUrl = new URL(req.url);
  let target = "";
  try {
    const token = reqUrl.pathname.split("/").pop();
    if (/^[A-Za-z0-9_-]{8,4000}$/.test(token)) target = Buffer.from(token, "base64url").toString("utf8");
  } catch {
    // fall through to not found
  }
  if (!target.startsWith("https://")) return notFound();

  let urls = await loadAllowed(reqUrl.origin);
  if (!urls.has(target) && allowed.urls.size && Date.now() - allowed.at > 60 * 1000) {
    // The news may have refreshed since the list was loaded (at most once a minute).
    allowed.at = 0;
    urls = await loadAllowed(reqUrl.origin);
  }
  if (!urls.has(target)) return notFound();

  let res;
  try {
    res = await fetch(target, {
      headers: { "User-Agent": USER_AGENT, Accept: "image/avif,image/webp,image/png,image/jpeg,image/gif;q=0.8" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    return notFound();
  }
  if (!res.ok || Number(res.headers.get("content-length") || 0) > MAX_BYTES) return notFound();

  const body = await res.arrayBuffer();
  // Never let the CDN keep an empty, oversized or non-image response for a week.
  if (body.byteLength === 0 || body.byteLength > MAX_BYTES) return notFound();
  const type = sniff(body);
  if (!type) return notFound();

  return new Response(body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=86400",
      "Netlify-CDN-Cache-Control": "public, durable, s-maxage=604800",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
};

export const config = { path: "/api/image/*" };
