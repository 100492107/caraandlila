/* Cara & Lila: shared page behaviour. No trackers, no third-party requests. */
(function () {
  "use strict";
  var cfg = window.CL_CONFIG || {};
  var social = cfg.social || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) { return /^https:\/\//i.test(u || "") ? u : ""; }
  function qs(sel, el) { return (el || document).querySelector(sel); }
  function qsa(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  var ICONS = {
    tiktok: '<path d="M16.6 3c.4 2.3 1.9 3.9 4.1 4.1v3.2c-1.5 0-2.9-.4-4.1-1.2v6.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.3a2.4 2.4 0 1 0 1.5 2.2V3h3.2z"/>',
    instagram: '<path d="M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 2.5c-2.6 0-2.9 0-3.9.1-3.5.2-5.4 2.1-5.6 5.6-.1 1-.1 1.3-.1 3.8s0 2.9.1 3.9c.2 3.5 2.1 5.4 5.6 5.6 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.5-.2 5.4-2.1 5.6-5.6.1-1 .1-1.3.1-3.9s0-2.8-.1-3.8c-.2-3.5-2.1-5.4-5.6-5.6-1-.1-1.3-.1-3.9-.1zm0 1.7c2.5 0 2.8 0 3.8.1 2.5.1 3.6 1.3 3.8 3.8.1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.5-1.3 3.6-3.8 3.8-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.5-.1-3.6-1.3-3.8-3.8-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-2.5 1.3-3.6 3.8-3.8 1-.1 1.3-.1 3.8-.1z"/>',
    youtube: '<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15V9l5.2 3-5.2 3z"/>',
    x: '<path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/>',
    facebook: '<path d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5v3.2h2.7v8h3.3z"/>'
  };
  var NAMES = { tiktok: "TikTok", instagram: "Instagram", youtube: "YouTube", x: "X", facebook: "Facebook" };

  function icon(k) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">' + ICONS[k] + "</svg>";
  }

  /* Social rows: <div data-socials></div>, add data-labels for names */
  qsa("[data-socials]").forEach(function (el) {
    var labels = el.hasAttribute("data-labels");
    el.innerHTML = ["tiktok", "instagram", "youtube", "x", "facebook"].filter(function (k) { return safeUrl(social[k]); }).map(function (k) {
      return '<a class="social" href="' + esc(social[k]) + '" target="_blank" rel="noopener" aria-label="Cara and Lila on ' + NAMES[k] + '">' +
        icon(k) + (labels ? "<span>" + NAMES[k] + "</span>" : "") + "</a>";
    }).join("");
  });

  /* Amazon Associates line, only once confirmed in config.js */
  if (cfg.amazonAssociate) {
    qsa("[data-amazon-line]").forEach(function (el) {
      el.hidden = false;
      el.textContent = "As an Amazon Associate we earn from qualifying purchases.";
    });
  }

  /* Episodes */
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function shortDate(d) { return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; }
  function longDate(iso) {
    var d = new Date(iso + "T12:00:00");
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }

  function partLink(p) {
    var l = p.links || {};
    return safeUrl(l.tiktok) || safeUrl(l.instagram) || safeUrl(l.youtube) || "";
  }

  qsa("[data-episodes]").forEach(function (el) {
    var seasons = window.CL_EPISODES || [];
    var now = new Date();
    var full = el.getAttribute("data-episodes") === "full";
    el.innerHTML = seasons.map(function (s) {
      return s.parts.map(function (p) {
        var date = new Date(p.premiere);
        var live = !isNaN(date) && date <= now;
        var url = partLink(p);
        var href = url || safeUrl(social.tiktok);
        var status = live
          ? (url ? "Watch now" : "Out now on TikTok")
          : "Premieres " + shortDate(date);
        var extra = "";
        if (full) {
          var l = p.links || {};
          var more = ["tiktok", "instagram", "youtube"].filter(function (k) { return safeUrl(l[k]); }).map(function (k) {
            return '<a href="' + esc(l[k]) + '" target="_blank" rel="noopener">' + icon(k) + "<span>" + NAMES[k] + "</span></a>";
          }).join("");
          extra = '<p class="ep-log">' + esc(p.logline) + "</p>" + (more ? '<div class="ep-platforms">' + more + "</div>" : "");
        }
        return '<article class="ep' + (live ? " is-live" : "") + '">' +
          '<a class="ep-poster" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' + esc(s.series + " part " + p.part + ": " + p.title + ". " + status) + '">' +
            '<img src="' + esc(p.poster) + '" alt="" loading="lazy" width="640" height="1138">' +
            '<span class="ep-status">' + esc(status) + "</span>" +
          "</a>" +
          '<div class="ep-meta"><span class="ep-num">Part ' + p.part + " of " + s.parts.length + "</span>" +
          "<h3>" + esc(p.title) + "</h3>" + extra + "</div>" +
        "</article>";
      }).join("");
    }).join("");
  });

  /* Products */
  function productCard(p) {
    var img = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">'
      : '<span class="pick-noimg" aria-hidden="true">' + esc(p.name.charAt(0)) + "</span>";
    return '<article class="pick">' +
      '<div class="pick-img">' + img + '<span class="chip chip-ad">Ad</span>' + (p.winner ? '<span class="chip chip-hot">Top pick</span>' : "") + "</div>" +
      '<div class="pick-body">' +
        '<p class="pick-cat">' + esc(p.category) + "</p>" +
        "<h3>" + esc(p.name) + "</h3>" +
        (p.variant ? '<p class="pick-variant">' + esc(p.variant) + "</p>" : "") +
        (p.fixes ? '<p class="pick-fixes"><b>Fixes:</b> ' + esc(p.fixes) + "</p>" : "") +
        (p.price
          ? '<div class="pick-price"><strong>£' + esc(p.price) + '</strong><span>Price checked ' + esc(longDate(p.checked)) + ". It may have changed.</span></div>"
          : '<div class="pick-price"><span>See today\'s price on ' + esc(p.retailer) + ".</span></div>") +
        '<a class="btn btn-ink pick-go" href="' + esc(p.url) + '" target="_blank" rel="sponsored noopener">See it on ' + esc(p.retailer) + ' <span aria-hidden="true">↗</span></a>' +
      "</div>" +
    "</article>";
  }

  function emptyState() {
    var tpl = qs("#picks-empty");
    return tpl ? tpl.innerHTML : "";
  }

  var products = (window.CL_PRODUCTS || []).filter(function (p) { return p && safeUrl(p.url); });

  qsa("[data-picks-preview]").forEach(function (el) {
    var n = Number(el.getAttribute("data-picks-preview")) || 4;
    el.innerHTML = products.length
      ? '<div class="pick-grid">' + products.slice(0, n).map(productCard).join("") + "</div>"
      : emptyState();
  });

  var shop = qs("[data-shop]");
  if (shop) {
    var mode = "series";
    var filter = "all";
    var tabs = qs("[data-shop-tabs]");
    var chips = qs("[data-shop-chips]");

    function groupsBy(key) {
      var map = {}, order = [];
      products.forEach(function (p) {
        var k = p[key] || "Other";
        if (!map[k]) { map[k] = { name: k, date: p.seriesDate, items: [] }; order.push(k); }
        map[k].items.push(p);
        if (p.seriesDate > map[k].date) map[k].date = p.seriesDate;
      });
      var groups = order.map(function (k) { return map[k]; });
      groups.sort(function (a, b) { return b.date.localeCompare(a.date); });
      return groups;
    }

    function render() {
      if (!products.length) {
        if (tabs) tabs.hidden = true;
        if (chips) chips.hidden = true;
        shop.innerHTML = emptyState();
        return;
      }
      var key = mode === "series" ? "series" : "category";
      var groups = groupsBy(key);
      if (chips) {
        chips.innerHTML = '<button type="button" data-f="all" aria-pressed="' + (filter === "all") + '">All</button>' +
          groups.map(function (g) {
            return '<button type="button" data-f="' + esc(g.name) + '" aria-pressed="' + (filter === g.name) + '">' + esc(g.name) + "</button>";
          }).join("");
      }
      shop.innerHTML = groups.filter(function (g) { return filter === "all" || g.name === filter; }).map(function (g) {
        return '<section class="pick-group"><header><h2>' + esc(g.name) + "</h2><span>" + g.items.length + (g.items.length === 1 ? " pick" : " picks") +
          (mode === "series" ? " · " + esc(longDate(g.date)) : "") + "</span></header>" +
          '<div class="pick-grid">' + g.items.map(productCard).join("") + "</div></section>";
      }).join("");
    }

    if (tabs) tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-mode]");
      if (!b) return;
      mode = b.getAttribute("data-mode");
      filter = "all";
      qsa("button[data-mode]", tabs).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
    if (chips) chips.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-f]");
      if (!b) return;
      filter = b.getAttribute("data-f");
      render();
    });
    render();
  }

  /* The £20 Fix list sign-up */
  qsa("form[data-signup]").forEach(function (form) {
    var action = safeUrl(cfg.emailFormAction);
    var input = qs("input[type=email]", form);
    var btn = qs("button", form);
    var note = qs("[data-signup-note]", form.parentNode);
    if (!action) {
      // PLACEHOLDER: no email tool connected yet (set emailFormAction in config.js).
      form.classList.add("is-soon");
      input.disabled = true;
      input.placeholder = "Opening soon";
      btn.disabled = true;
      btn.textContent = "Opening soon";
      if (note) note.textContent = "The list opens soon. Follow us on TikTok to hear the minute it does.";
      return;
    }
    form.action = action;
    form.method = "post";
    form.target = "_blank";
    input.name = cfg.emailFieldName || "email";
  });

  /* Year */
  qsa("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
