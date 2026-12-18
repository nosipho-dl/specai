# SpecAI

An all-in-one information hub for tech, developed by ScratchXI.

- `index.html`: the news home page. Leading stories, all global tech news, tech news from Africa, then news for each course field.
- `courses.html`: a searchable list of learning resources for tech and data students.
- `about.html`: what SpecAI is and who makes it.

Every headline and resource links to the original publisher. SpecAI doesn't host or copy anyone's content.

## News

Sources are listed in `data/feeds.json`: each feed's publisher, URL, region (`global` or `africa`), the course fields it covers, and whether it can supply a leading story. Keyword rules in the same file tag individual headlines with extra fields.

The home page loads news from two places, in order:

1. `/api/news`, served by the Netlify function `netlify/functions/news.mjs`. It fetches the feeds on Netlify's servers and is cached for 30 minutes, so the news stays current without redeploying. This only works with a Git or CLI deploy.
2. `data/news.json`, a snapshot. Refresh it with `python3 scripts/fetch_news.py` (standard library only). It's used for local preview and for drag-and-drop deploys, and is only as fresh as the last time you ran the script.

Visitors' browsers never contact the feed publishers; only the server or the script does.

### Images

Stories keep the image the publisher put in its feed (`media:thumbnail`, `media:content`, an image enclosure, or the first `<img>` in the feed's own description). SVGs, emoji and tracking pixels are skipped. Many African feeds don't include images; those stories show the publisher's name instead.

Browsers load images from this site only. `netlify/functions/image.mjs` serves `/api/image/<base64url of the image URL>`:

- it only serves images that appear in the current news, so it can't be used as an open proxy;
- it checks the file's first bytes and only serves JPEG, PNG, GIF, WebP or AVIF;
- Netlify's CDN caches each image for a week, so publishers are asked about once; nothing is stored permanently.

The page asks Netlify's image service (`/.netlify/images`) for a resized WebP, falls back to the full image, then to the placeholder. Some publishers (FlowingData, MarkTechPost) refuse requests from other sites; they get the placeholder.

## Run it

It's a static site with no build step and no dependencies.

Serve the folder: `python3 -m http.server 8000`, then visit http://localhost:8000. Opening `index.html` straight from disk won't load the news, because browsers block reading `data/news.json` from `file://`.

Deploy by uploading the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, your own server).

## Add or edit resources

All resources live in `js/resources.js`. Add an object to `SPECAI_RESOURCES`:

```js
{
  title: "Resource name",
  description: "One or two sentences, in your own words, on what it is and who it helps.",
  url: "https://publisher.example/page",
  source: "Publisher name",
  topic: "Data science",      // one of SPECAI_TOPICS
  format: "Course",           // one of SPECAI_FORMATS
  level: "Beginner",          // Beginner | Intermediate | Advanced | All levels
  free: true
}
```

To add a topic or format, add it to `SPECAI_TOPICS` or `SPECAI_FORMATS` in the same file. It appears as a filter automatically.

Filters and search are kept in the URL (for example `?q=sql&level=Beginner`), so a filtered view can be shared as a link.

## No third-party requests

Visitors' browsers only ever talk to this site until they click a link out. Keep it that way:

- no web fonts, CDN scripts, analytics, embeds or remote images (fonts are system fonts; the favicon is local),
- outbound links use `rel="noopener noreferrer"` and the page sets `Referrer-Policy: no-referrer`,
- the Content Security Policy in each HTML page blocks anything not served from this origin. If it blocks something, fix the source; don't loosen the policy.

If your host lets you set response headers, send the same CSP and `Referrer-Policy` as real headers too, plus `Permissions-Policy: interest-cohort=(), geolocation=(), camera=(), microphone=()`.

## Deploy (GitHub + Netlify)

The code lives at https://github.com/nosipho-dl/specai. Netlify builds the site straight from the `main` branch, so every push goes live within a minute or two.

One-time setup in Netlify: **Add new site → Import an existing project → GitHub → nosipho-dl/specai**. Leave the build command empty; `netlify.toml` already sets the publish folder (`.`) and the functions folder (`netlify/functions`). `_headers` sends the security headers (Content Security Policy, no referrer) on every page.

Day to day:

```sh
git pull                        # get the latest
# ...edit...
python3 scripts/fetch_news.py   # optional: refresh the fallback news snapshot
git add -A && git commit -m "Describe the change" && git push
```

The live news comes from the `/api/news` function, so it stays current without any pushes. `data/news.json` is only the fallback for when the function fails, and for local preview.

### Test the news function locally

Node.js 24 is installed in `~/.local/opt` (with `node`, `npm` and `npx` linked in `~/.local/bin`). To run the whole site with the functions and image resizing, as Netlify does:

```sh
npx netlify-cli dev     # then open http://localhost:8888 and http://localhost:8888/api/news
```
