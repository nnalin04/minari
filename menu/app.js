/* Minari menu: builds the menu from menu-data.js and runs search, filter and the jump bar.
   You should not need to edit this file to change dishes or prices. */
(function () {
  "use strict";

  var data = window.MINARI;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) root.classList.add("js-anim");

  /* ---- tiny DOM helper: el("p", {class: "x"}, "text", child) ---- */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === undefined || attrs[k] === null || attrs[k] === false) return;
        if (k === "class") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === undefined || c === null || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }
  var SVGNS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  /* ---- links and phone numbers from the data file ---- */
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = data[a.getAttribute("data-link")];
    if (url) a.href = url;
  });
  document.querySelectorAll("[data-text]").forEach(function (n) {
    n.textContent = data[n.getAttribute("data-text")] || "";
  });
  var phoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>';
  document.querySelectorAll("[data-phones]").forEach(function (p) {
    data.phones.forEach(function (num) {
      var a = el("a", { href: "tel:+91" + num, "aria-label": "Call Minari on " + num.split("").join(" ") });
      a.innerHTML = phoneIcon; /* static icon markup, no data inside */
      a.appendChild(document.createTextNode(num));
      p.appendChild(a);
    });
  });

  document.querySelectorAll("[data-call]").forEach(function (a) { a.href = "tel:+91" + data.phones[0]; });

  /* ---- build the menu ---- */
  var menu = document.getElementById("menu");
  var sections = [];   // { id, short, node, chip }
  var itemsIndex = []; // { node, text, diet, section }
  var plates = [];

  function itemRow(item, section) {
    var li;
    var nm = el("span", { class: "item-nm" }, item.name);
    var name = el("span", { class: "item-name" }, nm);
    var extras = [];
    if (item.note) extras.push(" ", el("span", { class: "item-note" }, item.note));
    if (item.bestseller) extras.push(" ", el("span", { class: "item-best" }, "(Bestseller)"));
    extras.forEach(function (x) { name.appendChild(typeof x === "string" ? document.createTextNode(x) : x); });

    if (section.columns) {
      li = el("li", { class: "item" }, name,
        el("span", { class: "item-price col-veg" }, item.veg || ""),
        el("span", { class: "item-price col-nonveg" }, item.nonveg || ""));
      li._diets = { veg: !!item.veg, nonveg: !!item.nonveg };
    } else {
      var lead = null;
      if (item.icon) {
        lead = el("img", { class: "item-icon", src: "assets/img/drinks/" + item.icon + ".webp", alt: "", width: "34", height: "40", loading: "lazy" });
      } else if (section.dots !== false) {
        lead = el("span", { class: "dot dot--" + (item.diet === "nonveg" ? "nonveg" : "veg"), role: "img", "aria-label": item.diet === "nonveg" ? "Non-veg" : "Veg" });
      }
      li = el("li", { class: "item" }, lead, name, el("span", { class: "item-price" }, item.price));
      if (item.sub) li.appendChild(el("span", { class: "item-sub" }, item.sub));
      li._diets = { veg: item.diet !== "nonveg", nonveg: item.diet === "nonveg" };
    }
    itemsIndex.push({
      node: li, nameNode: nm, name: item.name,
      text: [item.name, item.note, item.sub].join(" ").toLowerCase(),
      section: section.id
    });
    return li;
  }

  function itemList(items, section) {
    var ul = el("ul", { class: "items" });
    items.forEach(function (it) { ul.appendChild(itemRow(it, section)); });
    return ul;
  }

  function buildSection(s) {
    var cls = "cat";
    if (s.dots === false) cls += " no-dots";
    if (s.columns) cls += " cols";
    if (s.items && s.items.some(function (i) { return i.icon; })) cls += " has-icons";
    var titleId = s.id + "-title";
    var h = el("h2", { class: "cat-title", id: titleId },
      s.icon ? el("img", { src: "assets/img/icons/" + s.icon + ".webp", alt: "", width: "40", height: "34" }) : null,
      s.title);
    var node = el("section", { class: cls, id: s.id, "aria-labelledby": titleId }, h, el("div", { class: "rule", "aria-hidden": "true" }));
    if (s.columns) {
      node.appendChild(el("div", { class: "cols-head", "aria-hidden": "true" }, el("span"),
        el("span", { class: "col-veg" }, el("span", { class: "dot dot--veg" }), "Veg"),
        el("span", { class: "col-nonveg" }, el("span", { class: "dot dot--nonveg" }), "Non-Veg")));
    }
    if (s.groups) {
      s.groups.forEach(function (g) {
        var wrap = el("div", { class: "group" });
        if (g.title) wrap.appendChild(el("h3", { class: "group-title" }, g.title));
        wrap.appendChild(itemList(g.items, s));
        node.appendChild(wrap);
      });
    } else {
      node.appendChild(itemList(s.items, s));
    }
    sections.push({ id: s.id, short: s.short || s.title, node: node });
    return node;
  }

  // hand-drawn arrow beside a price, curving in from the food side
  function arrowSvg() {
    var s = svg("svg", { class: "arrow", viewBox: "0 0 100 100", "aria-hidden": "true" });
    s.appendChild(svg("path", { pathLength: "1", d: "M14 86 C 6 52, 30 20, 70 17" }));
    s.appendChild(svg("path", { class: "arrow-head", pathLength: "1", d: "M58 6 L 72 17 L 57 27" }));
    return s;
  }

  function buildPlate(p) {
    var fig = el("figure", { class: "plate", id: p.id });
    function photo(src, alt, box, clip, focus) {
      var img = el("img", { class: "plate-img", src: src, alt: alt || "", loading: "lazy", decoding: "async" });
      if (box) {
        // placed exactly as on the printed page: [left, top, width, height] in % of the page
        img.style.inset = "auto";
        img.style.left = box[0] + "%"; img.style.top = box[1] + "%";
        img.style.width = box[2] + "%"; img.style.height = box[3] + "%";
      } else {
        img.style.objectPosition = focus || "50% 50%";
      }
      if (clip) img.style.clipPath = clip;
      return img;
    }
    fig.appendChild(photo(p.image, p.alt, p.box, p.clip, p.focus));
    if (p.image2) fig.appendChild(photo(p.image2, p.alt2, p.box2, p.clip2, p.focus2));
    var cap = el("figcaption");
    p.dishes.forEach(function (d) {
      var tag = el("span", { class: "dish-price-tag" }, d.price);
      if (d.priceNote) { tag.appendChild(document.createTextNode(" ")); tag.appendChild(el("small", null, d.priceNote)); }
      if (d.arrow) tag.appendChild(arrowSvg());
      var price = el("p", { class: "dish-price" }, tag);
      var box = el("div", { class: "dish dish--" + (d.align || "left") }, el("p", { class: "dish-name" }, d.name), el("p", { class: "dish-desc" }, d.desc), price);
      if (d.bottom !== undefined) box.style.bottom = d.bottom + "%"; else box.style.top = d.y + "%";
      box.style[d.align === "right" ? "right" : "left"] = d.x + "%";
      cap.appendChild(box);
    });
    fig.appendChild(cap);
    plates.push(fig);
    return fig;
  }

  var freeTpl = document.getElementById("free-item");
  data.pages.forEach(function (page) {
    if (page.type === "photo") { menu.appendChild(buildPlate(page)); return; }
    var sheet = el("div", { class: "sheet sheet--menu" });
    sheet.appendChild(el("div", { class: "sheet-frame", "aria-hidden": "true" }, el("i"), el("i"), el("i"), el("i")));
    page.sections.forEach(function (s) { sheet.appendChild(buildSection(s)); });
    if (page.freeItem && freeTpl) {
      var frag = freeTpl.content.cloneNode(true);
      frag.querySelectorAll("[data-link]").forEach(function (a) { a.href = data[a.getAttribute("data-link")] || "#"; });
      frag.querySelectorAll("[data-text]").forEach(function (n) { n.textContent = data[n.getAttribute("data-text")] || ""; });
      sheet.appendChild(frag);
    }
    menu.appendChild(sheet);
  });

  /* ---- cover frame: double gold line with inward-curved corners ---- */
  var cover = document.querySelector(".cover");
  var outer = document.querySelector(".frame-outer");
  var inner = document.querySelector(".frame-inner");
  function framePath(x0, y0, x1, y1, r) {
    return "M" + (x0 + r) + " " + y0 + " H" + (x1 - r) +
      " A" + r + " " + r + " 0 0 0 " + x1 + " " + (y0 + r) + " V" + (y1 - r) +
      " A" + r + " " + r + " 0 0 0 " + (x1 - r) + " " + y1 + " H" + (x0 + r) +
      " A" + r + " " + r + " 0 0 0 " + x0 + " " + (y1 - r) + " V" + (y0 + r) +
      " A" + r + " " + r + " 0 0 0 " + (x0 + r) + " " + y0 + " Z";
  }
  function drawFrame() {
    var w = cover.clientWidth, h = cover.clientHeight;
    outer.setAttribute("d", framePath(14, 14, w - 14, h - 14, 26));
    inner.setAttribute("d", framePath(21, 21, w - 21, h - 21, 19));
  }
  drawFrame();
  // redraw when the cover changes size (rotation, window resize, late font load)
  if ("ResizeObserver" in window) new ResizeObserver(drawFrame).observe(cover);

  /* ---- jump bar ---- */
  var jump = document.getElementById("jump");
  var chipFor = {};
  [{ id: "offers", short: "Offers" }].concat(sections).forEach(function (s) {
    var a = el("a", { href: "#" + s.id }, s.short);
    var li = el("li", null, a);
    jump.appendChild(li);
    chipFor[s.id] = { li: li, a: a };
  });
  var tools = document.getElementById("tools");
  function setToolsHeight() { root.style.setProperty("--tools-h", tools.offsetHeight + "px"); }
  setToolsHeight();

  var current = null;
  function setCurrent(id) {
    if (id === current || !chipFor[id]) return;
    if (current && chipFor[current]) chipFor[current].a.removeAttribute("aria-current");
    current = id;
    var a = chipFor[id].a;
    a.setAttribute("aria-current", "true");
    var bar = jump;
    var left = a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2;
    bar.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
  }
  var watched = [document.getElementById("offers")].concat(sections.map(function (s) { return s.node; }));
  function onScroll() {
    var line = tools.getBoundingClientRect().bottom + 24;
    var best = null;
    for (var i = 0; i < watched.length; i++) {
      var n = watched[i];
      if (!n.offsetParent) continue; // hidden by a filter
      if (n.getBoundingClientRect().top <= line) best = n.id;
    }
    if (best) setCurrent(best);
    else if (current) { chipFor[current].a.removeAttribute("aria-current"); current = null; }
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });

  /* ---- photo pages: draw the arrows when a photo comes into view ---- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.35 });
    plates.forEach(function (p) { io.observe(p); });
  } else {
    plates.forEach(function (p) { p.classList.add("in"); });
  }

  /* ---- search and veg / non-veg filter ---- */
  var q = document.getElementById("q");
  var dietButtons = document.querySelectorAll(".diet button");
  var status = document.getElementById("status");
  var statusText = document.getElementById("status-text");
  var empty = document.getElementById("empty");
  var emptyQ = document.getElementById("empty-q");
  var diet = "all";

  // mark the matching part of a dish name; names are set as text, never as HTML
  function highlight(entry, query) {
    var n = entry.nameNode;
    var i = query ? entry.name.toLowerCase().indexOf(query) : -1;
    if (i < 0) {
      if (n.firstChild && n.childNodes.length === 1 && n.firstChild.nodeType === 3) return;
      n.textContent = entry.name;
      return;
    }
    n.textContent = "";
    n.appendChild(document.createTextNode(entry.name.slice(0, i)));
    n.appendChild(el("mark", null, entry.name.slice(i, i + query.length)));
    n.appendChild(document.createTextNode(entry.name.slice(i + query.length)));
  }

  function apply() {
    var query = q.value.trim().toLowerCase();
    var filtering = query.length > 0 || diet !== "all";
    root.classList.toggle("filtering", filtering);
    root.classList.toggle("diet-veg", diet === "veg");
    root.classList.toggle("diet-nonveg", diet === "nonveg");

    var shown = 0;
    var sectionTitleHit = {};
    if (query) sections.forEach(function (s) { sectionTitleHit[s.id] = s.node.querySelector(".cat-title").textContent.toLowerCase().indexOf(query) >= 0; });

    itemsIndex.forEach(function (entry) {
      var d = entry.node._diets;
      var dietOk = diet === "all" || d[diet];
      var textOk = !query || entry.text.indexOf(query) >= 0 || sectionTitleHit[entry.section];
      var ok = dietOk && textOk;
      entry.node.hidden = !ok;
      highlight(entry, ok ? query : "");
      if (ok) shown++;
    });

    // hide groups, sections and pages that are left empty
    document.querySelectorAll(".group").forEach(function (g) { g.hidden = !g.querySelector(".item:not([hidden])"); });
    sections.forEach(function (s) {
      var has = !!s.node.querySelector(".item:not([hidden])");
      s.node.hidden = !has;
      chipFor[s.id].li.hidden = !has;
    });
    chipFor.offers.li.hidden = filtering;
    document.querySelectorAll(".sheet--menu").forEach(function (sh) { sh.hidden = !sh.querySelector(".cat:not([hidden])"); });

    if (filtering) {
      var label = diet === "veg" ? "veg " : diet === "nonveg" ? "non-veg " : "";
      var msg = query
        ? shown + " " + label + (shown === 1 ? "dish matches" : "dishes match") + " “" + q.value.trim() + "”"
        : "Showing " + shown + " " + label + "dishes";
      statusText.textContent = msg;
    }
    status.hidden = !filtering || shown === 0;
    empty.hidden = !(filtering && shown === 0);
    if (shown === 0) emptyQ.textContent = query ? "“" + q.value.trim() + "”" : (diet === "veg" ? "Veg" : "Non-veg");
    requestAnimationFrame(onScroll);
  }

  var searchTimer;
  q.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      apply();
      if (q.value.trim()) scrollToMenu();
    }, 120);
  });
  q.addEventListener("keydown", function (e) { if (e.key === "Enter") q.blur(); });

  dietButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      diet = b.getAttribute("data-diet");
      dietButtons.forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
      apply();
      scrollToMenu();
    });
  });
  // arrow keys move between the three filter options
  document.querySelector(".diet").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var list = Array.prototype.slice.call(dietButtons);
    var i = list.indexOf(document.activeElement);
    if (i < 0) return;
    var next = list[(i + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
    next.focus(); next.click();
    e.preventDefault();
  });

  function scrollToMenu() {
    var top = tools.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY < top - 1) window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    else if (window.scrollY > top) window.scrollTo({ top: top, behavior: "auto" });
  }

  function clearAll() {
    q.value = "";
    diet = "all";
    dietButtons.forEach(function (x) { x.setAttribute("aria-checked", x.getAttribute("data-diet") === "all" ? "true" : "false"); });
    apply();
    scrollToMenu();
  }
  document.getElementById("clear").addEventListener("click", clearAll);
  document.getElementById("empty-clear").addEventListener("click", clearAll);

  /* ---- keep things measured on resize ---- */
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { drawFrame(); setToolsHeight(); }, 100);
  });

  onScroll();
})();
