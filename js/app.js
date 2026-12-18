(function () {
  "use strict";

  var RESOURCES = window.SPECAI_RESOURCES || [];
  var TOPICS = window.SPECAI_TOPICS || [];
  var FORMATS = window.SPECAI_FORMATS || [];
  // "All levels" resources match every level filter, so it isn't offered as a filter itself.
  var LEVELS = ["Beginner", "Intermediate", "Advanced"];

  var $ = function (id) { return document.getElementById(id); };
  var els = {
    form: $("search-form"),
    q: $("q"),
    topics: $("topic-options"),
    formats: $("format-options"),
    levels: $("level-options"),
    free: $("free-only"),
    clear: $("clear"),
    emptyClear: $("empty-clear"),
    sort: $("sort"),
    list: $("list"),
    empty: $("empty"),
    count: $("results-heading"),
    panel: $("filter-panel"),
    activeCount: $("active-count")
  };

  var state = {
    q: "",
    topic: new Set(),
    format: new Set(),
    level: new Set(),
    free: false,
    sort: "topic"
  };

  // ---------- helpers ----------

  function fold(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function domainOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); }
    catch (e) { return ""; }
  }

  function tokens(q) {
    return fold(q).split(/\s+/).filter(Boolean);
  }

  RESOURCES.forEach(function (r) {
    r.domain = domainOf(r.url);
    r._hay = fold([r.title, r.description, r.source, r.domain, r.topic, r.format, r.level, r.free ? "free" : "paid"].join(" "));
  });

  // ---------- filtering ----------

  function matches(r, terms, skip) {
    for (var i = 0; i < terms.length; i++) {
      if (r._hay.indexOf(terms[i]) === -1) return false;
    }
    if (skip !== "topic" && state.topic.size && !state.topic.has(r.topic)) return false;
    if (skip !== "format" && state.format.size && !state.format.has(r.format)) return false;
    if (skip !== "level" && state.level.size && r.level !== "All levels" && !state.level.has(r.level)) return false;
    if (skip !== "free" && state.free && !r.free) return false;
    return true;
  }

  function facetCounts(key, terms) {
    var counts = {};
    RESOURCES.forEach(function (r) {
      if (!matches(r, terms, key)) return;
      if (key === "level") {
        if (r.level === "All levels") LEVELS.forEach(function (l) { counts[l] = (counts[l] || 0) + 1; });
        else counts[r.level] = (counts[r.level] || 0) + 1;
      } else {
        counts[r[key]] = (counts[r[key]] || 0) + 1;
      }
    });
    return counts;
  }

  // ---------- rendering ----------

  function highlight(text, terms) {
    var frag = document.createDocumentFragment();
    if (!terms.length) { frag.appendChild(document.createTextNode(text)); return frag; }

    // Find match ranges on the accent-folded text. Folding keeps length for the
    // Latin text used here, so indices map back to the original string.
    var folded = fold(text);
    var hits = [];
    terms.forEach(function (t) {
      var from = 0, at;
      while ((at = folded.indexOf(t, from)) !== -1) { hits.push([at, at + t.length]); from = at + t.length; }
    });
    if (!hits.length || folded.length !== text.length) {
      frag.appendChild(document.createTextNode(text));
      return frag;
    }
    hits.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [hits[0]];
    for (var i = 1; i < hits.length; i++) {
      var last = merged[merged.length - 1];
      if (hits[i][0] <= last[1]) last[1] = Math.max(last[1], hits[i][1]);
      else merged.push(hits[i]);
    }
    var pos = 0;
    merged.forEach(function (m) {
      if (m[0] > pos) frag.appendChild(document.createTextNode(text.slice(pos, m[0])));
      var mark = document.createElement("mark");
      mark.textContent = text.slice(m[0], m[1]);
      frag.appendChild(mark);
      pos = m[1];
    });
    if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
    return frag;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var EXT_ICON = '<svg class="ext" aria-hidden="true" viewBox="0 0 12 12"><path d="M4.5 1.5h6v6M10.5 1.5 4 8M8.5 7v3.5h-7v-7H5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderItem(r, terms) {
    var li = el("li", "item");

    var h = el(state.sort === "topic" ? "h4" : "h3", "item-title");
    var a = document.createElement("a");
    a.href = r.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.appendChild(highlight(r.title, terms));
    a.insertAdjacentHTML("beforeend", EXT_ICON);
    a.appendChild(el("span", "visually-hidden", " (opens " + r.domain + " in a new tab)"));
    h.appendChild(a);
    li.appendChild(h);

    var src = el("p", "item-source");
    src.appendChild(highlight(r.source, terms));
    src.appendChild(document.createTextNode(" on "));
    var d = el("span", "domain");
    d.appendChild(highlight(r.domain, terms));
    src.appendChild(d);
    li.appendChild(src);

    var desc = el("p", "item-desc");
    desc.appendChild(highlight(r.description, terms));
    li.appendChild(desc);

    var tags = el("ul", "tags");
    tags.setAttribute("aria-label", "Details");
    tags.appendChild(el("li", null, r.format));
    tags.appendChild(el("li", null, r.level));
    tags.appendChild(r.free ? el("li", null, "Free") : el("li", "paid", "Paid or partly paid"));
    if (state.sort !== "topic") tags.appendChild(el("li", null, r.topic));
    li.appendChild(tags);

    return li;
  }

  function renderOptions(container, name, values, counts, selected) {
    container.textContent = "";
    values.forEach(function (v) {
      var n = counts[v] || 0;
      var label = el("label", "option" + (n === 0 && !selected.has(v) ? " is-zero" : ""));
      var input = document.createElement("input");
      input.type = "checkbox";
      input.name = name;
      input.value = v;
      input.checked = selected.has(v);
      label.appendChild(input);
      label.appendChild(el("span", null, v));
      label.appendChild(el("span", "n", String(n)));
      container.appendChild(label);
    });
  }

  function activeFilterCount() {
    return state.topic.size + state.format.size + state.level.size + (state.free ? 1 : 0);
  }

  function render() {
    var terms = tokens(state.q);
    var shown = RESOURCES.filter(function (r) { return matches(r, terms); });

    var byTitle = function (a, b) { return a.title.localeCompare(b.title); };
    if (state.sort === "az") shown.sort(byTitle);
    else if (state.sort === "source") shown.sort(function (a, b) { return a.source.localeCompare(b.source) || byTitle(a, b); });
    else shown.sort(function (a, b) { return TOPICS.indexOf(a.topic) - TOPICS.indexOf(b.topic); });

    els.list.textContent = "";
    var lastTopic = null;
    shown.forEach(function (r) {
      if (state.sort === "topic" && r.topic !== lastTopic) {
        lastTopic = r.topic;
        var gh = el("li", "group");
        gh.appendChild(el("h3", "group-heading", r.topic));
        els.list.appendChild(gh);
      }
      els.list.appendChild(renderItem(r, terms));
    });

    var total = RESOURCES.length;
    els.count.textContent = shown.length === total
      ? "All " + total + " resources"
      : shown.length + " of " + total + " resources";
    els.empty.hidden = shown.length !== 0;

    renderOptions(els.topics, "topic", TOPICS.filter(function (t) { return RESOURCES.some(function (r) { return r.topic === t; }); }), facetCounts("topic", terms), state.topic);
    renderOptions(els.formats, "format", FORMATS.filter(function (f) { return RESOURCES.some(function (r) { return r.format === f; }); }), facetCounts("format", terms), state.format);
    renderOptions(els.levels, "level", LEVELS, facetCounts("level", terms), state.level);
    els.free.checked = state.free;

    var active = activeFilterCount();
    els.clear.disabled = active === 0;
    els.activeCount.hidden = active === 0;
    els.activeCount.textContent = String(active);
    els.activeCount.setAttribute("aria-label", active + " active");
  }

  // ---------- URL state ----------

  function readUrl() {
    var p = new URLSearchParams(location.search);
    state.q = p.get("q") || "";
    ["topic", "format", "level"].forEach(function (k) { state[k] = new Set(p.getAll(k)); });
    state.free = p.get("free") === "1";
    var s = p.get("sort");
    state.sort = (s === "az" || s === "source") ? s : "topic";
  }

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.q.trim()) p.set("q", state.q.trim());
    ["topic", "format", "level"].forEach(function (k) { state[k].forEach(function (v) { p.append(k, v); }); });
    if (state.free) p.set("free", "1");
    if (state.sort !== "topic") p.set("sort", state.sort);
    var qs = p.toString();
    try { history.replaceState(null, "", qs ? "?" + qs : location.pathname); } catch (e) { /* file:// in some browsers */ }
  }

  function update() { render(); writeUrl(); }

  // ---------- events ----------

  els.form.addEventListener("submit", function (e) {
    e.preventDefault();
    els.q.blur();
    $("results").focus();
  });

  els.q.addEventListener("input", function () { state.q = els.q.value; update(); });

  els.q.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && els.q.value) { e.preventDefault(); els.q.value = ""; state.q = ""; update(); }
  });

  document.querySelector(".filters").addEventListener("change", function (e) {
    var t = e.target;
    if (t === els.free) { state.free = t.checked; }
    else if (t.name && state[t.name] instanceof Set) {
      if (t.checked) state[t.name].add(t.value); else state[t.name].delete(t.value);
    }
    update();
    // Re-rendering replaced the checkbox; keep keyboard focus on its replacement.
    if (t.name && t !== els.free) {
      var again = document.querySelector('.filters input[name="' + t.name + '"][value="' + CSS.escape(t.value) + '"]');
      if (again) again.focus();
    }
  });

  els.sort.addEventListener("change", function () { state.sort = els.sort.value; update(); });

  function clearFilters() {
    state.topic.clear(); state.format.clear(); state.level.clear(); state.free = false;
  }
  els.clear.addEventListener("click", function () { clearFilters(); update(); });
  els.emptyClear.addEventListener("click", function () {
    clearFilters(); state.q = ""; els.q.value = ""; update(); els.q.focus();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    e.preventDefault();
    els.q.focus();
    els.q.select();
  });

  // ---------- page viewer support (claude.ai) ----------
  // Harmless on a normal host: window.claude is undefined there.

  // "Export as Markdown" hands over the full list, not just what the filters show.
  document.addEventListener("claude:export", function (e) {
    e.detail.setRows("#list", RESOURCES.map(function (r) {
      return { Title: r.title, Publisher: r.source, Link: r.url, Description: r.description,
               Topic: r.topic, Format: r.format, Level: r.level, Cost: r.free ? "Free" : "Paid or partly paid" };
    }));
  });

  function snapshot() {
    return { q: state.q, topic: Array.from(state.topic), format: Array.from(state.format),
             level: Array.from(state.level), free: state.free, sort: state.sort };
  }

  function restore(d) {
    if (!d || typeof d !== "object" || !("q" in d)) return;
    state.q = String(d.q || "");
    ["topic", "format", "level"].forEach(function (k) { state[k] = new Set(Array.isArray(d[k]) ? d[k] : []); });
    state.free = !!d.free;
    state.sort = (d.sort === "az" || d.sort === "source") ? d.sort : "topic";
  }

  // ---------- start ----------

  function start(saved) {
    readUrl();
    restore(saved);
    els.q.value = state.q;
    els.sort.value = state.sort;
    var narrow = window.matchMedia("(max-width: 899px)");
    // Closed by default on phones so results come first; always open as a sidebar.
    els.panel.open = !narrow.matches || activeFilterCount() > 0;
    // On wide screens the panel is a sidebar and must stay open.
    narrow.addEventListener("change", function (e) { if (!e.matches) els.panel.open = true; });
    render();
  }

  // Keep search and filters when the viewer reloads the page for a new version.
  var hot = window.claude && window.claude.hot;
  if (hot) {
    hot.snapshot(snapshot);
    if (hot.ready) hot.ready(start); else start(hot.data);
  } else {
    start();
  }
})();
