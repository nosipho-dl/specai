(function () {
  "use strict";

  // Live news from the Netlify function first; the snapshot written by
  // scripts/fetch_news.py when the function isn't deployed (or for local preview).
  var SOURCES = ["/api/news", "data/news.json"];

  var TOPICS = window.SPECAI_TOPICS || [];
  var RESOURCES = window.SPECAI_RESOURCES || [];
  // Shorter labels where the courses page name reads oddly over news.
  var LABEL = { "News & research": "Research" };

  var LEAD_COUNT = 5;
  var FEATURED = 3;        // stories with a thumbnail at the top of each news column
  var LIST_STEP = 12;
  var FIELD_COUNT = 5;

  var $ = function (id) { return document.getElementById(id); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function label(topic) { return LABEL[topic] || topic; }

  function slug(s) { return s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  // ---------- time ----------

  var DATE_FMT = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
  var FULL_FMT = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

  function ago(iso) {
    var d = new Date(iso);
    var mins = Math.round((Date.now() - d) / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return mins + " min ago";
    var hrs = Math.round(mins / 60);
    if (hrs < 24) return hrs + " h ago";
    var days = Math.round(hrs / 24);
    if (days < 7) return days === 1 ? "yesterday" : days + " days ago";
    return DATE_FMT.format(d);
  }

  function timeEl(iso) {
    var t = el("time", null, ago(iso));
    t.dateTime = iso;
    t.title = FULL_FMT.format(new Date(iso));
    return t;
  }

  // ---------- rendering ----------

  var EXT_ICON = '<svg class="ext" aria-hidden="true" viewBox="0 0 12 12"><path d="M4.5 1.5h6v6M10.5 1.5 4 8M8.5 7v3.5h-7v-7H5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function storyLink(item) {
    var a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = item.title;
    a.insertAdjacentHTML("beforeend", EXT_ICON);
    a.appendChild(el("span", "visually-hidden", " (opens " + item.source + " in a new tab)"));
    return a;
  }

  // ---------- thumbnails ----------
  // Images come through this site (/api/image), never straight from the
  // publisher. Netlify's image service resizes them; if that fails we try the
  // full image, then show the publisher's name instead.

  // The image URL goes in the path as base64url; see netlify/functions/image.mjs.
  function base64url(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function proxied(item) { return "/api/image/" + base64url(item.image); }

  function resized(item, w) {
    return "/.netlify/images?url=" + encodeURIComponent(proxied(item)) + "&w=" + w + "&fm=webp&q=72";
  }

  function placeholder(item) {
    var ph = el("span", "thumb-ph");
    ph.appendChild(el("span", null, item.source));
    return ph;
  }

  function thumb(item, width) {
    var a = el("a", "thumb");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.tabIndex = -1;                       // the headline is the link for keyboard
    a.setAttribute("aria-hidden", "true"); // and screen-reader users
    if (!item.image) { a.appendChild(placeholder(item)); return a; }

    var img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.src = resized(item, width);
    img.srcset = resized(item, width) + " 1x, " + resized(item, width * 2) + " 2x";
    var tries = 0;
    img.addEventListener("error", function () {
      tries++;
      if (tries === 1) { img.removeAttribute("srcset"); img.src = proxied(item); }
      else if (img.parentNode) img.replaceWith(placeholder(item));
    });
    a.appendChild(img);
    return a;
  }

  function meta(item, showTopics) {
    var p = el("p", "story-meta");
    p.appendChild(el("span", "story-source", item.source));
    p.appendChild(document.createTextNode(" · "));
    p.appendChild(timeEl(item.date));
    if (showTopics && item.topics.length) {
      var tags = el("span", "story-topics");
      item.topics.slice(0, 2).forEach(function (t) { tags.appendChild(el("span", "topic-tag", label(t))); });
      p.appendChild(tags);
    }
    return p;
  }

  // thumbWidth: CSS pixels of the thumbnail, or 0 for a headline without one.
  function headline(item, showTopics, thumbWidth) {
    var li = el("li", "story");
    var h = el("h3", "story-title");
    h.appendChild(storyLink(item));
    if (!thumbWidth) {
      li.appendChild(h);
      li.appendChild(meta(item, showTopics));
      return li;
    }
    li.className = "story has-thumb";
    li.appendChild(thumb(item, thumbWidth));
    var body = el("div", "story-body");
    body.appendChild(h);
    body.appendChild(meta(item, showTopics));
    li.appendChild(body);
    return li;
  }

  // Move up to `n` stories that have images, from the first `look` stories, to
  // the front, so the stories shown with thumbnails mostly have real pictures.
  function featureFirst(items, n, look) {
    var head = items.slice(0, look), picked = [], rest = [];
    head.forEach(function (it) { (it.image && picked.length < n ? picked : rest).push(it); });
    return picked.concat(rest, items.slice(look));
  }

  // Newest first, but no more than `perSource` from one publisher until others run out.
  function diverse(items, count, perSource) {
    var picked = [], rest = [], seen = {};
    items.forEach(function (it) {
      var n = seen[it.source] || 0;
      if (picked.length < count && n < perSource) { picked.push(it); seen[it.source] = n + 1; }
      else rest.push(it);
    });
    return picked.concat(rest);
  }

  function renderLeading(items) {
    var list = $("leading-list");
    list.textContent = "";
    var fresh = Date.now() - 36 * 3600e3;
    var bySource = {};
    items.forEach(function (it) {
      if (it.lead && it.region === "global" && new Date(it.date) >= fresh && !bySource[it.source]) bySource[it.source] = it;
    });
    var lead = Object.keys(bySource).map(function (k) { return bySource[k]; })
      .sort(function (a, b) { return a.date < b.date ? 1 : -1; })
      .slice(0, LEAD_COUNT);
    if (!lead.length) lead = items.filter(function (it) { return it.region === "global"; }).slice(0, LEAD_COUNT);
    lead = featureFirst(lead, 1, lead.length);   // the big top story gets a picture if any has one

    lead.forEach(function (it, i) {
      var li = headline(it, true, i === 0 ? 640 : 160);
      li.classList.add("lead-story");
      if (i === 0) li.classList.add("is-top");
      list.appendChild(li);
    });
    return lead;
  }

  // A list that shows LIST_STEP more stories each time its button is pressed.
  function renderGrowing(listId, buttonId, items, showTopics) {
    var list = $(listId), btn = $(buttonId), shown = 0;
    list.textContent = "";
    function more() {
      var first = null;
      items.slice(shown, shown + LIST_STEP).forEach(function (it, i) {
        // In the columns, only stories with a real picture get a thumbnail.
        var li = headline(it, showTopics, shown + i < FEATURED && it.image ? 128 : 0);
        first = first || li;
        list.appendChild(li);
      });
      shown = Math.min(items.length, shown + LIST_STEP);
      btn.hidden = shown >= items.length;
      return first;
    }
    btn.onclick = function () {
      var first = more();
      if (first) first.querySelector("a").focus();
    };
    if (!items.length) list.appendChild(el("li", "story-empty", "No stories right now. Check back soon."));
    else more();
  }

  function courseCount(topic) {
    return RESOURCES.filter(function (r) { return r.topic === topic; }).length;
  }

  function renderFields(items) {
    var chips = $("field-chips"), grid = $("field-grid");
    chips.textContent = "";
    grid.textContent = "";

    TOPICS.forEach(function (topic) {
      var id = "field-" + slug(topic);
      var stories = diverse(items.filter(function (it) { return it.topics.indexOf(topic) !== -1; }), FIELD_COUNT, 2);

      var chip = el("a", "chip", label(topic));
      chip.href = "#" + id;
      chips.appendChild(chip);

      var sec = el("section", "field");
      sec.id = id;
      sec.setAttribute("aria-labelledby", id + "-h");
      var h = el("h3", "field-heading", label(topic));
      h.id = id + "-h";
      sec.appendChild(h);

      var ol = el("ol", "headlines compact");
      var shown = 0;
      function more(n) {
        var first = null;
        stories.slice(shown, shown + n).forEach(function (it) {
          var li = el("li", "story");
          var t = el("h4", "story-title");
          t.appendChild(storyLink(it));
          li.appendChild(t);
          li.appendChild(meta(it, false));
          first = first || li;
          ol.appendChild(li);
        });
        shown = Math.min(stories.length, shown + n);
        return first;
      }
      if (stories.length) more(FIELD_COUNT);
      else ol.appendChild(el("li", "story-empty", "No stories right now."));
      sec.appendChild(ol);

      var foot = el("p", "field-links");
      if (stories.length > FIELD_COUNT) {
        var btn = el("button", "more small", "More stories");
        btn.type = "button";
        btn.setAttribute("aria-label", "More " + label(topic) + " stories");
        btn.onclick = function () {
          var first = more(LIST_STEP);
          if (shown >= stories.length) btn.remove();
          if (first) first.querySelector("a").focus();
        };
        foot.appendChild(btn);
      }
      var n = courseCount(topic);
      if (n) {
        var a = el("a", "course-link", label(topic) + " courses (" + n + ") →");
        a.href = "courses.html?topic=" + encodeURIComponent(topic);
        foot.appendChild(a);
      }
      sec.appendChild(foot);
      grid.appendChild(sec);
    });
  }

  function render(data) {
    var items = (data.items || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var lead = renderLeading(items);
    var leadUrls = {};
    lead.forEach(function (it) { leadUrls[it.url] = true; });

    var world = items.filter(function (it) { return it.region === "global" && it.general && !leadUrls[it.url]; });
    var africa = items.filter(function (it) { return it.region === "africa" && !leadUrls[it.url]; });
    renderGrowing("world-list", "world-more", featureFirst(diverse(world, LIST_STEP, 3), FEATURED, 8), true);
    renderGrowing("africa-list", "africa-more", featureFirst(diverse(africa, LIST_STEP, 3), FEATURED, 8), true);
    renderFields(items);

    var sources = {};
    items.forEach(function (it) { sources[it.source] = true; });
    var status = $("status");
    status.textContent = "";
    status.appendChild(document.createTextNode("Updated "));
    status.appendChild(timeEl(data.generated));
    status.appendChild(document.createTextNode(" · " + items.length + " stories from " + Object.keys(sources).length + " publishers"));
  }

  function showError() {
    var msg = location.protocol === "file:"
      ? "News can't load from a file on disk. Serve the folder instead: python3 -m http.server 8000"
      : "We couldn't load the news just now. Please try again in a few minutes.";
    $("status").textContent = msg;
    $("status").classList.add("is-error");
    ["leading-list", "world-list", "africa-list"].forEach(function (id) { $(id).textContent = ""; });
  }

  function load(i) {
    if (i >= SOURCES.length) return Promise.reject(new Error("no news source"));
    return fetch(SOURCES[i], { headers: { Accept: "application/json" } })
      .then(function (r) {
        var type = r.headers.get("content-type") || "";
        // Static hosts answer a missing /api/news with an HTML 404 page.
        if (!r.ok || type.indexOf("json") === -1) throw new Error("unavailable");
        return r.json();
      })
      .then(function (d) {
        if (!d || !Array.isArray(d.items) || !d.items.length) throw new Error("empty");
        return d;
      })
      .catch(function () { return load(i + 1); });
  }

  load(0).then(render, showError);
})();
