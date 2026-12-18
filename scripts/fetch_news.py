#!/usr/bin/env python3
"""Fetch the SpecAI news feeds and write data/news.json.

Standard library only. Run from the project folder:

    python3 scripts/fetch_news.py

The home page reads data/news.json when the live /api/news function isn't
available (local preview, drag-and-drop deploys). Run this before each deploy so
the snapshot is fresh. Only headlines, links, publisher names and dates are kept.
"""
import concurrent.futures
import email.utils
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FEEDS_FILE = ROOT / "data" / "feeds.json"
OUT_FILE = ROOT / "data" / "news.json"

USER_AGENT = "Mozilla/5.0 (compatible; SpecAI news reader)"
PER_FEED = 15          # newest stories kept from each feed
MAX_AGE_DAYS = 21      # older stories are dropped
TIMEOUT = 20


def local(tag):
    return tag.rsplit("}", 1)[-1].lower()


def child_text(node, *names):
    for c in node:
        if local(c.tag) in names and (c.text or "").strip():
            return c.text.strip()
    return ""


def atom_link(node):
    best = ""
    for c in node:
        if local(c.tag) != "link":
            continue
        href = c.get("href") or (c.text or "").strip()
        rel = c.get("rel", "alternate")
        if href and rel == "alternate":
            return href
        best = best or href
    return best


def parse_date(s):
    if not s:
        return None
    s = s.strip()
    try:
        d = email.utils.parsedate_to_datetime(s)
    except (TypeError, ValueError):
        d = None
    if d is None:
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError:
            return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d.astimezone(timezone.utc)


# Inline formatting some feeds put in titles. Anything else in angle brackets is
# part of the headline (e.g. "Styling <audio> and <video> with CSS").
FORMATTING_TAG = re.compile(r"</?(?:b|i|em|strong|span|a|br|code|sup|sub|u|small|mark)\b[^>]*>", re.I)


def clean_title(t):
    t = FORMATTING_TAG.sub("", html.unescape(t))
    return re.sub(r"\s+", " ", t).strip()


IMG_EXT = re.compile(r"\.(?:jpe?g|png|webp|gif|avif)(?:[?#]|$)", re.I)
SKIP_IMG = re.compile(r"\.svgz?(?:[?#]|$)|/emoji/|gravatar\.com|feeds\.feedburner\.com|/pixel\.(?:gif|png)|\b1x1\.(?:gif|png)", re.I)
IMG_TAG = re.compile(r"""<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']""", re.I)


def feed_image(node):
    """The image the publisher attached to this story in its feed, if any.

    Looks at media:thumbnail, media:content (also inside media:group), image
    enclosures, and finally the first <img> in the item's own description. Prefers
    the smallest image at least 480px wide when the feed gives widths.
    """
    found = []  # (width or 0, url)
    for c in node.iter():
        name = local(c.tag)
        url = (c.get("url") or c.get("href") or "").strip()
        if not url:
            continue
        if name == "thumbnail" or (name == "content" and (c.get("medium") == "image" or (c.get("type") or "").startswith("image/") or IMG_EXT.search(url))):
            pass
        elif name in ("enclosure", "link") and (c.get("type") or "").startswith("image/"):
            pass
        else:
            continue
        try:
            width = int(c.get("width") or 0)
        except ValueError:
            width = 0
        found.append((width, url))
    if not found:
        for c in node:
            if local(c.tag) in ("description", "summary", "encoded", "content") and c.text:
                m = IMG_TAG.search(c.text)
                if m:
                    found.append((0, html.unescape(m.group(1))))
                    break
    # https only; no SVG (it can carry scripts) and no emoji or tracking pixels.
    found = [(w, u) for w, u in found if u.startswith("https://") and not SKIP_IMG.search(u)]
    if not found:
        return ""
    big = sorted((f for f in found if f[0] >= 480), key=lambda f: f[0])
    return (big[0] if big else found[0])[1]


def parse_feed(xml_bytes):
    root = ET.fromstring(xml_bytes)
    out = []
    for node in root.iter():
        kind = local(node.tag)
        if kind not in ("item", "entry"):
            continue
        title = clean_title(child_text(node, "title"))
        if kind == "entry":
            link = atom_link(node)
        else:
            link = child_text(node, "link") or atom_link(node)
            if not link:
                guid = child_text(node, "guid")
                link = guid if guid.startswith("http") else ""
        date = parse_date(child_text(node, "pubdate", "published", "updated", "date", "issued"))
        if title and link.startswith(("http://", "https://")):
            out.append((title, link.strip(), date, feed_image(node)))
    return out


def fetch(feed):
    req = urllib.request.Request(feed["url"], headers={"User-Agent": USER_AGENT, "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*"})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
        return parse_feed(r.read())


def main():
    config = json.loads(FEEDS_FILE.read_text(encoding="utf-8"))
    rules = {topic: re.compile(rx, re.I) for topic, rx in config["rules"].items()}
    now = datetime.now(timezone.utc)
    cutoff = now - timedelta(days=MAX_AGE_DAYS)

    items, failed, seen = [], [], set()
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        results = {pool.submit(fetch, f): f for f in config["feeds"]}
        for fut in concurrent.futures.as_completed(results):
            feed = results[fut]
            try:
                entries = fut.result()
            except Exception as e:  # one broken feed shouldn't stop the rest
                failed.append(feed["source"])
                print(f"  skip {feed['source']}: {e}", file=sys.stderr)
                continue
            entries = [e for e in entries if e[2] and cutoff <= e[2] <= now + timedelta(hours=2)]
            entries.sort(key=lambda e: e[2], reverse=True)
            for title, link, date, image in entries[:PER_FEED]:
                if link in seen:
                    continue
                seen.add(link)
                topics = list(feed["topics"])
                for topic, rx in rules.items():
                    if topic not in topics and rx.search(title):
                        topics.append(topic)
                items.append({
                    "title": title,
                    "url": link,
                    "source": feed["source"],
                    "date": date.strftime("%Y-%m-%dT%H:%M:%SZ"),
                    "region": feed["region"],
                    "topics": topics,
                    "lead": bool(feed.get("lead")),
                    "general": not feed["topics"],
                    "image": image,
                })

    items.sort(key=lambda i: i["date"], reverse=True)
    data = {"generated": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "items": items}
    OUT_FILE.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    ok = len(config["feeds"]) - len(failed)
    print(f"Wrote {len(items)} stories from {ok}/{len(config['feeds'])} feeds to {OUT_FILE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
