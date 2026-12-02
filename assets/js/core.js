/* ==========================================================================
   COSMOS.CSS — shared UI shell
   Header, footer, starfield, code highlighting, toast, copy, reveal.
   ========================================================================== */

(function () {
  "use strict";

  var CS = (window.CS = window.CS || {});

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function brandMark(suffix) {
    var id = "bmG" + (suffix || "");
    return (
      '<svg class="brand-mark" viewBox="0 0 34 34" fill="none" aria-hidden="true">' +
      "<defs><linearGradient id='" + id + "' x1='5' y1='5' x2='29' y2='29' gradientUnits='userSpaceOnUse'>" +
      "<stop stop-color='#6ee7ff'/><stop offset='.52' stop-color='#a78bfa'/><stop offset='1' stop-color='#f472b6'/></linearGradient></defs>" +
      "<circle cx='17' cy='17' r='8.5' fill='url(#" + id + ")' opacity='.9'/>" +
      "<ellipse cx='17' cy='17' rx='14.5' ry='5' stroke='url(#" + id + ")' stroke-width='1.2' transform='rotate(-24 17 17)' opacity='.75'/>" +
      "<circle cx='26.4' cy='9.2' r='1.6' fill='#6ee7ff'/>" +
      "<circle cx='7.4' cy='24.6' r='1' fill='#f472b6'/>" +
      "</svg>"
    );
  }

  var NAV = [
    { page: "home", href: "index.html", label: "Trạm học" },
    { page: "galaxy", href: "galaxy.html", label: "Bản đồ" },
    { page: "lesson", href: "lesson.html", label: "Bài học" },
    { page: "mission", href: "mission.html", label: "Nhiệm vụ" },
    { page: "cheatsheet", href: "cheatsheet.html", label: "Bảng tra" },
    { page: "playground", href: "playground.html", label: "Sân chơi" }
  ];

  var ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12.5 4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" stroke-linecap="round"/><circle cx="12" cy="12" r="3.2"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 10.5V17M12 7.4v.2" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ------------------------------- header -------------------------------- */
  function buildHeader(active) {
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.page === active ? ' class="active" aria-current="page"' : "") + ">" + n.label + "</a>";
    }).join("");

    var header =
      '<header class="site-header" id="siteHeader"><div class="nav-shell">' +
      '<a class="brand" href="index.html" aria-label="COSMOS.CSS — về trang chủ">' +
      brandMark("H") +
      '<span class="brand-word">SOLARIS<small>CSS SELECTOR DOJO</small></span></a>' +
      '<nav class="nav-links" aria-label="Điều hướng chính">' + links + "</nav>" +
      '<div class="nav-right"><a class="rank-pill" id="rankPill" href="galaxy.html" aria-label="Xem cấp bậc và tiến độ"></a>' +
      '<button class="nav-toggle" id="navToggle" aria-label="Mở menu" aria-expanded="false" aria-controls="mobileMenu">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>' +
      "</button></div></div></header>";

    var menu =
      '<div class="mobile-menu" id="mobileMenu">' +
      NAV.map(function (n) {
        return '<a href="' + n.href + '">' + n.label + ICON.arrow + "</a>";
      }).join("") +
      '<a class="btn btn-primary btn-block" href="' + (CS.store.missionUnlocked() ? "mission.html" : "lesson.html?c=" + CS.store.nextLessonId()) + '">' + (CS.store.missionUnlocked() ? "Vào nhiệm vụ cuối" : "Tiếp tục học") + ICON.arrow + "</a>" +
      "</div>";

    document.body.insertAdjacentHTML("afterbegin", header + menu);
  }

  function paintRank() {
    var pill = document.getElementById("rankPill");
    if (!pill) return;
    var r = CS.store.rank();
    pill.innerHTML =
      '<span class="rank-medal">' + r.mark + "</span>" +
      '<span class="rank-name"><b>' + r.name + "</b> · " + r.xp + " XP</span>";
    pill.title = r.next
      ? r.name + " — " + r.xp + " XP. Còn " + Math.max(0, r.nextAt - r.xp) + " XP để lên " + r.next + "."
      : r.name + " — cấp cao nhất. " + r.xp + " XP.";
    $$("[data-xp]").forEach(function (el) { el.textContent = r.xp; });
    $$("[data-rank]").forEach(function (el) { el.textContent = r.name; });
  }

  function wireHeader() {
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("mobileMenu");
    var header = document.getElementById("siteHeader");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
      });
      $$("a", menu).forEach(function (a) {
        a.addEventListener("click", function () {
          menu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
    if (header) {
      var onScroll = function () {
        header.classList.toggle("scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /* ------------------------------- footer -------------------------------- */
  function buildFooter() {
    var next = CS.store.nextLessonId();
    var footer =
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><a class="brand" href="index.html">' + brandMark("F") +
      '<span class="brand-word">SOLARIS<small>CSS SELECTOR DOJO</small></span></a>' +
      "<p>Học CSS selector từ con số 0 cho tới khi tự tay dựng được giao diện cho một trang web hoàn chỉnh. Tương tác, miễn phí, chạy hoàn toàn trong trình duyệt.</p></div>" +
      '<div class="footer-col"><h4>Học tập</h4>' +
      '<a href="galaxy.html">Bản đồ 8 trạm</a>' +
      '<a href="lesson.html?c=' + next + '">Bài học hiện tại</a>' +
      '<a href="mission.html">Nhiệm vụ cuối</a>' +
      '<a href="cheatsheet.html">Bảng tra selector</a></div>' +
      '<div class="footer-col"><h4>Công cụ</h4>' +
      '<a href="playground.html">Sân chơi selector</a>' +
      '<a href="lesson.html?c=7#specTool">Máy đo specificity</a>' +
      '<a href="cheatsheet.html">Tra cứu selector</a>' +
      '<a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors" target="_blank" rel="noopener">MDN Selectors ↗</a></div>' +
      '<div class="footer-col"><h4>Trạm điều khiển</h4>' +
      '<span>Tiến độ lưu trong trình duyệt của bạn.</span>' +
      '<span>Không tài khoản. Không theo dõi.</span>' +
      '<span>Cấp bậc hiện tại: <b style="color:var(--ink-soft)" data-rank>—</b></span></div>' +
      "</div>" +
      '<div class="footer-note"><span>© 2026 SOLARIS ACADEMY · CSS SELECTOR DOJO</span>' +
      '<span>HTML · CSS · JavaScript thuần</span>' +
      '<span class="statusline"><i class="pulse-dot"></i>ĐANG TRỰC TUYẾN</span></div>' +
      "</div></footer>";
    document.body.insertAdjacentHTML("beforeend", footer);
  }

  /* ------------------------------ starfield ------------------------------ */
  function starfield() {
    var canvas = document.getElementById("starfield");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "starfield";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var stars = [];
    var w = 0, h = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var colors = ["110,231,255", "167,139,250", "244,114,182", "255,255,255"];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(190, Math.max(60, Math.round((w * h) / 11000)));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.25,
          a: Math.random() * 0.55 + 0.15,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.0007 + 0.0002,
          drift: Math.random() * 0.014 + 0.004,
          c: colors[(Math.random() * colors.length) | 0]
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = reduce ? 1 : 0.65 + Math.sin(t * s.speed + s.phase) * 0.35;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + s.c + "," + (s.a * tw).toFixed(3) + ")";
        ctx.fill();
        if (!reduce) {
          s.y += s.drift;
          if (s.y > h + 2) { s.y = -2; s.x = Math.random() * w; }
        }
      }
      if (!reduce) requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw(0);
  }

  /* --------------------------- code highlight ---------------------------- */
  function punc(s) { return '<span class="tok-punc">' + esc(s) + "</span>"; }
  function span(cls, s) { return '<span class="' + cls + '">' + esc(s) + "</span>"; }

  function colorCssValue(value) {
    var v = esc(value);
    return v.replace(
      /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:[a-zA-Z%]+)?)/g,
      function (m, str, hex, num) {
        if (str) return '<span class="tok-str">' + str + "</span>";
        if (hex) return '<span class="tok-num">' + hex + "</span>";
        return '<span class="tok-num">' + num + "</span>";
      }
    );
  }

  function colorDecls(body) {
    var out = "";
    var i = 0;
    while (i < body.length) {
      if (body.substr(i, 2) === "/*") {
        var endC = body.indexOf("*/", i + 2);
        var eC = endC === -1 ? body.length : endC + 2;
        out += span("tok-com", body.slice(i, eC));
        i = eC;
        continue;
      }
      var start = i;
      var depth = 0;
      var quote = null;
      while (i < body.length) {
        var ch = body[i];
        if (quote) {
          if (ch === quote && body[i - 1] !== "\\") quote = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; i++; continue; }
        if (body.substr(i, 2) === "/*") break;
        if (ch === "(") depth++;
        if (ch === ")") depth = Math.max(0, depth - 1);
        if (ch === ";" && depth === 0) break;
        i++;
      }
      var chunk = body.slice(start, i);
      if (chunk.trim()) {
        var ci = chunk.indexOf(":");
        if (ci > 0) {
          out += span("tok-prop", chunk.slice(0, ci)) + punc(":") + colorCssValue(chunk.slice(ci + 1));
        } else {
          out += esc(chunk);
        }
      } else {
        out += esc(chunk);
      }
      if (body[i] === ";") { out += punc(";"); i++; }
    }
    return out;
  }

  function colorCss(src) {
    var out = "";
    var i = 0;
    var inBlock = false;
    while (i < src.length) {
      if (src.substr(i, 2) === "/*") {
        var endC = src.indexOf("*/", i + 2);
        var eC = endC === -1 ? src.length : endC + 2;
        out += span("tok-com", src.slice(i, eC));
        i = eC;
        continue;
      }
      if (!inBlock) {
        var start = i;
        while (i < src.length && src[i] !== "{" && src[i] !== "}") {
          if (src.substr(i, 2) === "/*") break;
          i++;
        }
        var chunk = src.slice(start, i);
        if (chunk) out += span("tok-sel", chunk);
        if (i < src.length) {
          if (src[i] === "{") { out += punc("{"); inBlock = true; i++; }
          else { out += punc("}"); i++; }
        }
      } else {
        var bStart = i;
        var depth = 1;
        var quote = null;
        i++;
        while (i < src.length && depth > 0) {
          var c = src[i];
          if (quote) {
            if (c === quote && src[i - 1] !== "\\") quote = null;
            i++;
            continue;
          }
          if (c === '"' || c === "'") { quote = c; i++; continue; }
          if (src.substr(i, 2) === "/*") {
            var e2 = src.indexOf("*/", i + 2);
            i = e2 === -1 ? src.length : e2 + 2;
            continue;
          }
          if (c === "{") depth++;
          else if (c === "}") depth--;
          i++;
        }
        var body = src.slice(bStart, i - 1);
        out += colorDecls(body) + punc("}");
        inBlock = false;
      }
    }
    return out;
  }

  function colorHtml(src) {
    var out = "";
    var last = 0;
    var re = /<!--[\s\S]*?-->|<[^>]*>/g;
    var m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      last = m.index + m[0].length;
      var tag = m[0];
      if (tag.indexOf("<!--") === 0) {
        out += span("tok-com", tag);
        continue;
      }
      var inner = tag.slice(1, -1);
      var mm = /^(\/?)([a-zA-Z][\w-]*)([\s\S]*)$/.exec(inner);
      if (!mm) { out += punc(tag); continue; }
      out += punc("<" + mm[1]) + span("tok-tag", mm[2]);
      out += mm[3].replace(
        /([a-zA-Z_:][-\w:.]*)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'=<>`]+)?/g,
        function (all, attr, eq, val) {
          return " " + span("tok-attr", attr) + punc(eq) + (val ? span("tok-str", val) : "");
        }
      );
      out += punc(">");
    }
    out += esc(src.slice(last));
    return out;
  }

  function highlightAll(root) {
    $$("pre.code[data-lang]", root || document).forEach(function (pre) {
      if (pre.dataset.hl === "1") return;
      var lang = (pre.dataset.lang || "").toLowerCase();
      var raw = pre.textContent;
      var html = lang === "css" ? colorCss(raw) : lang === "html" ? colorHtml(raw) : esc(raw);
      pre.innerHTML = html;
      pre.dataset.hl = "1";
    });
    $$(".code-card", root || document).forEach(function (card) {
      var head = $(".code-head", card);
      if (!head || $(".copy-btn", head)) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "COPY";
      btn.addEventListener("click", function () {
        var pre = $("pre", card);
        copyText(pre ? pre.textContent : "");
        btn.textContent = "ĐÃ COPY";
        setTimeout(function () { btn.textContent = "COPY"; }, 1600);
      });
      head.appendChild(btn);
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ------------------------------- toast --------------------------------- */
  function toast(title, msg, type) {
    var stack = $(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      stack.setAttribute("role", "status");
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    var icon = type === "success" ? ICON.check : type === "spark" ? ICON.spark : ICON.info;
    var el = document.createElement("div");
    el.className = "toast" + (type === "success" ? " success" : "");
    el.innerHTML = '<div class="t-icon">' + icon + "</div><div><b>" + esc(title) + "</b><span>" + msg + "</span></div>";
    stack.appendChild(el);
    setTimeout(function () {
      el.classList.add("out");
      setTimeout(function () { el.remove(); }, 300);
    }, 5200);
  }

  /* ------------------------------- reveal -------------------------------- */
  var revealObserver = null;
  function reveal(root) {
    var els = $$(".reveal:not(.in)", root || document);
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------ gradient ------------------------------- */
  function injectDefs() {
    if (document.getElementById("csSvgDefs")) return;
    var holder = document.createElement("div");
    holder.innerHTML =
      '<svg id="csSvgDefs" width="0" height="0" aria-hidden="true" style="position:absolute">' +
      "<defs><linearGradient id='ringGrad' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0' stop-color='#6ee7ff'/><stop offset='.55' stop-color='#a78bfa'/><stop offset='1' stop-color='#f472b6'/>" +
      "</linearGradient></defs></svg>";
    document.body.insertBefore(holder.firstChild, document.body.firstChild);
  }

  /* -------------------------------- init --------------------------------- */
  var active = (document.body && document.body.dataset.page) || "home";
  injectDefs();
  buildHeader(active);
  buildFooter();
  starfield();
  wireHeader();
  paintRank();
  highlightAll();
  reveal();

  document.addEventListener("cs:progress", function () {
    paintRank();
  });

  document.addEventListener("cs:chapter-complete", function (e) {
    var ids = (e.detail && e.detail.ids) || [];
    ids.forEach(function (id) {
      var title = CS.store.chapterTitle(id);
      toast("Trạm " + String(id).padStart(2, "0") + " hoàn thành", "Bạn đã mở khoá trạm tiếp theo. +200 XP · " + esc(title), "success");
    });
  });

  CS.ui = {
    $: $,
    $$: $$,
    esc: esc,
    icon: ICON,
    toast: toast,
    reveal: reveal,
    highlight: highlightAll,
    copy: copyText,
    paintRank: paintRank,
    nav: NAV
  };
})();
