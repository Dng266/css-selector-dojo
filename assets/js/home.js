/* ==========================================================================
   COSMOS.CSS — home page
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;
  var U = CS.ui;
  var data = window.CS_DATA;

  var NEXT = CS.store.nextLessonId();
  var pct = CS.store.pct();
  var started = pct > 0 || Object.keys(CS.store.state.labs).length > 0;

  function $(id) { return document.getElementById(id); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* --------------------------------- CTA --------------------------------- */
  var allDone = pct === 100;
  var label = allDone ? "Vào nhiệm vụ cuối" : started ? "Tiếp tục Trạm " + String(NEXT).padStart(2, "0") : "Bắt đầu miễn phí";
  var ctaHref = allDone ? "mission.html" : "lesson.html?c=" + NEXT;
  $$("#startBtn, #ctaStart").forEach(function (btn) {
    btn.setAttribute("href", ctaHref);
    if (btn.id === "ctaStart") btn.textContent = allDone ? "Mở nhiệm vụ Nova" : started ? "Vào Trạm " + String(NEXT).padStart(2, "0") : "Vào Trạm 01";
    else btn.innerHTML = label + " " + U.icon.arrow;
  });

  var hint = $("startHint");
  if (hint) {
    if (!started) {
      hint.textContent = "Không cần cài đặt · Tiến độ lưu ngay trong trình duyệt";
    } else if (pct === 100) {
      hint.innerHTML = "Bạn đã hoàn thành cả 8 trạm — nhiệm vụ Nova đang mở. <b style='color:var(--mint)'>" + CS.store.xp() + " XP</b>";
    } else {
      hint.innerHTML = "Đang ở <b style='color:var(--cyan)'>" + pct + "%</b> hành trình · " +
        CS.store.state.completed.length + "/8 trạm · <b style='color:var(--ink)'>" + CS.store.xp() + " XP</b>";
    }
  }

  /* -------------------------------- counts ------------------------------- */
  var totalLabs = data.chapters.reduce(function (n, ch) { return n + ch.labs.length; }, 0);
  var totalRefs = data.refs.reduce(function (n, g) { return n + (g.items || g.rows || []).length; }, 0);
  $$('[data-count="labs"]').forEach(function (el) { el.textContent = totalLabs; });
  $$('[data-count="refs"]').forEach(function (el) { el.textContent = totalRefs; });

  /* ------------------------------- stations ------------------------------ */
  var wrap = $("stationPreview");
  if (wrap) {
    wrap.innerHTML = data.chapters.map(function (ch) {
      var done = CS.store.isComplete(ch.id);
      var open = CS.store.unlocked(ch.id);
      var current = open && !done;
      var status = done ? "✓ ĐÃ XONG" : current ? "ĐANG HỌC" : "CÒN KHOÁ";
      var inner =
        '<div class="top"><span class="idx">TRẠM ' + String(ch.id).padStart(2, "0") + "</span>" +
        '<span class="orb sm"></span></div>' +
        "<h3>" + ch.title + "</h3>" +
        "<p>" + ch.orbit + " · " + ch.labs.length + " lab · " + ch.duration + "</p>" +
        '<div class="foot"><span>' + status + "</span>" +
        '<span class="arrow">' + (open ? U.icon.arrow : "•••") + "</span></div>";
      if (!open) return '<div class="station-mini c' + ch.id + '" style="opacity:.55">' + inner + "</div>";
      return '<a class="station-mini c' + ch.id + '" href="lesson.html?c=' + ch.id + '">' + inner + "</a>";
    }).join("");
  }

  /* ------------------------------ progress chip -------------------------- */
  if (started) {
    var tags = document.querySelector(".hero-tags");
    if (tags) {
      var chip = document.createElement("span");
      chip.className = "chip mint";
      chip.innerHTML = "<i class='dot'></i>" + pct + "% · " + CS.store.rank().name;
      tags.appendChild(chip);
    }
  }

  U.reveal();
})();
