/* ==========================================================================
   COSMOS.CSS — interactive labs
   Selector labs (querySelectorAll) + CSS labs (live preview & checks).
   ========================================================================== */

(function () {
  "use strict";

  var CS = (window.CS = window.CS || {});
  var U = CS.ui;

  function labSolvedFlag(def) {
    return CS.store.isLabSolved(def.id);
  }

  function statusHTML(solved) {
    return '<span class="lab-status' + (solved ? " solved" : "") + '"><i></i><span>' + (solved ? "Đã giải" : "Chưa giải") + "</span></span>";
  }

  /* ------------------------------ markup --------------------------------- */
  function buildSelectorLab(def, idx, ch) {
    var solved = labSolvedFlag(def);
    return (
      '<section class="lab' + (solved ? " solved" : "") + '" id="lab-' + def.id + '" data-lab="' + def.id + '">' +
      '<div class="lab-head"><span class="lab-no">LAB ' + String(idx).padStart(2, "0") + " · SELECTOR</span>" +
      "<h3>" + def.title + "</h3>" + statusHTML(solved) + "</div>" +
      '<div class="lab-body">' +
      '<p class="lab-prompt">' + def.prompt + "</p>" +
      '<div class="lab-stage"><div class="lab-stage-bar"><span class="live-dot"></span>Vùng mô phỏng · DOM</div>' +
      '<div class="lab-sandbox">' + def.html + "</div></div>" +
      '<div class="lab-editor">' +
      '<label class="selector-field"><span class="sf-prefix">selector</span>' +
      '<input type="text" spellcheck="false" autocomplete="off" aria-label="Nhập selector cho lab ' + def.id + '" placeholder="ví dụ: .class hoặc p" value="' + (solved && CS.store.state.labs[def.id] ? U.esc(CS.store.state.labs[def.id].sel) : "") + '">' +
      "</label>" +
      '<div class="lab-actions"><button type="button" class="btn btn-sm btn-check js-run">Chạy kiểm tra</button>' +
      '<button type="button" class="btn btn-sm btn-quiet js-hint">Gợi ý</button>' +
      '<button type="button" class="btn btn-sm btn-quiet js-sol">Lời giải</button></div></div>' +
      '<div class="feedback js-fb" role="status"></div>' +
      '<div class="lab-extras"><div class="hint-box js-hintbox"><b>Gợi ý:</b> ' + def.hint + "</div>" +
      '<div class="solution-box js-solbox"><b>Lời giải:</b> <code>' + U.esc(def.solution) + "</code>" +
      '<button type="button" class="try-btn js-try">Điền vào ô ↗</button></div></div>' +
      "</div></section>"
    );
  }

  function buildCssLab(def, idx) {
    var solved = labSolvedFlag(def);
    var saved = solved && CS.store.state.labs[def.id] ? CS.store.state.labs[def.id].sel : "";
    var reqs = def.requirements
      .map(function (r) { return '<div class="req-item"><i>✓</i><span>' + r.label + "</span></div>"; })
      .join("");
    return (
      '<section class="lab' + (solved ? " solved" : "") + '" id="lab-' + def.id + '" data-lab="' + def.id + '" data-type="css">' +
      '<div class="lab-head"><span class="lab-no">LAB ' + String(idx).padStart(2, "0") + " · CSS</span>" +
      "<h3>" + def.title + "</h3>" + statusHTML(solved) + "</div>" +
      '<div class="lab-body">' +
      '<p class="lab-prompt">' + def.prompt + "</p>" +
      '<div class="css-lab-editor"><div class="cle-head"><span class="live-dot"></span>CSS · chỉnh sửa trực tiếp</div>' +
      '<textarea spellcheck="false" aria-label="CSS cho lab ' + def.id + '" placeholder="' + U.esc(def.starter) + '">' + U.esc(saved || def.starter) + "</textarea></div>" +
      '<div class="css-preview"><iframe title="Preview lab ' + def.id + '" sandbox="allow-same-origin"></iframe></div>' +
      '<div class="req-list">' + reqs + "</div>" +
      '<div class="lab-actions"><button type="button" class="btn btn-sm btn-check js-run">Chạy kiểm tra</button>' +
      '<button type="button" class="btn btn-sm btn-quiet js-hint">Gợi ý</button>' +
      '<button type="button" class="btn btn-sm btn-quiet js-sol">Lời giải</button></div>' +
      '<div class="feedback js-fb" role="status"></div>' +
      '<div class="lab-extras"><div class="hint-box js-hintbox"><b>Gợi ý:</b> ' + def.hint + "</div>" +
      '<div class="solution-box js-solbox"><b>Lời giải:</b><pre style="margin:8px 0 0;font-family:var(--font-mono);font-size:11.5px;line-height:1.7;white-space:pre-wrap">' + U.esc(def.solution) + "</pre>" +
      '<button type="button" class="try-btn js-try">Điền lời giải ↗</button></div></div>' +
      "</div></section>"
    );
  }

  function sectionHTML(ch) {
    var solved = CS.store.solvedLabs(ch);
    var labs = (ch.labs || [])
      .map(function (def, i) {
        return def.type === "css" ? buildCssLab(def, i + 1) : buildSelectorLab(def, i + 1, ch);
      })
      .join("");
    return (
      '<section class="labs-section" id="labs">' +
      '<div class="labs-head"><div><h2>Phòng thí nghiệm</h2><p>Chạy thử selector trên DOM mô phỏng, nhận phản hồi tức thì.</p></div>' +
      '<span class="labs-count">' + solved + "/" + (ch.labs || []).length + " LAB ĐÃ GIẢI</span></div>" +
      '<div class="lab-list">' + labs + "</div></section>"
    );
  }

  /* --------------------------- selector lab ------------------------------ */
  function initSelectorLab(root, def) {
    var sandbox = root.querySelector(".lab-sandbox");
    var input = root.querySelector(".selector-field input");
    var fb = root.querySelector(".js-fb");
    var status = root.querySelector(".lab-status");
    var expected;
    try {
      expected = Array.prototype.slice.call(sandbox.querySelectorAll(def.solution));
    } catch (e) {
      expected = [];
    }

    function clearMarks() {
      sandbox.querySelectorAll(".lab-hit, .lab-miss, .lab-extra").forEach(function (el) {
        el.classList.remove("lab-hit", "lab-miss", "lab-extra");
      });
    }

    function showFeedback(type, main, sub) {
      var icon = type === "ok" ? U.icon.check : type === "warn" ? U.icon.spark : U.icon.info;
      fb.className = "feedback show " + type + " js-fb";
      fb.innerHTML = '<div class="fb-ico">' + icon + "</div><div>" + main + (sub ? '<span class="fb-sub">' + sub + "</span>" : "") + "</div>";
    }

    function markSolved() {
      root.classList.add("solved");
      status.classList.add("solved");
      status.innerHTML = "<i></i><span>Đã giải</span>";
      var isNew = CS.store.markLab(def.id, input.value.trim());
      if (isNew) U.toast("Lab hoàn thành", "Chính xác! +25 XP · " + U.esc(def.title), "success");
    }

    function run() {
      var val = input.value.trim();
      if (!val) {
        showFeedback("err", "Ô selector đang trống.", "Hãy gõ một selector trước khi kiểm tra.");
        return;
      }
      var found;
      try {
        found = Array.prototype.slice.call(sandbox.querySelectorAll(val));
      } catch (e) {
        clearMarks();
        showFeedback("err", "Cú pháp selector chưa hợp lệ.", "Kiểm tra lại dấu chấm, dấu thăng, ngoặc hoặc dấu phẩy. Trình duyệt báo: <code>" + U.esc(String(e.message).slice(0, 90)) + "</code>");
        return;
      }

      clearMarks();
      var expSet = new Set(expected);
      var gotSet = new Set(found);
      var extras = found.filter(function (el) { return !expSet.has(el); });
      var misses = expected.filter(function (el) { return !gotSet.has(el); });
      var hits = found.filter(function (el) { return expSet.has(el); });

      hits.forEach(function (el) { el.classList.add("lab-hit"); });
      misses.forEach(function (el) { el.classList.add("lab-miss"); });
      extras.forEach(function (el) { el.classList.add("lab-extra"); });

      if (!found.length) {
        showFeedback("err", "Selector không chọn được phần tử nào.", "Không có phần tử nào khớp. Hãy kiểm tra lại loại selector: thẻ, class (<code>.</code>) hay id (<code>#</code>).");
        return;
      }

      if (!misses.length && !extras.length) {
        showFeedback("ok", "Chính xác! Chọn đủ <b>" + expected.length + "</b> phần tử.", def.explanation);
        markSolved();
      } else {
        var bits = [];
        if (misses.length) bits.push("còn thiếu <b>" + misses.length + "</b> (viền vàng nét đứt)");
        if (extras.length) bits.push("chọn thừa <b>" + extras.length + "</b> (viền đỏ)");
        showFeedback("warn", "Gần đúng — " + bits.join(", ") + ".", "Màu xanh là phần tử đúng. Hãy thu hẹp hoặc mở rộng selector.");
      }
    }

    root.querySelector(".js-run").addEventListener("click", run);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); run(); }
    });
    root.querySelector(".js-hint").addEventListener("click", function () {
      root.querySelector(".js-hintbox").classList.toggle("show");
    });
    root.querySelector(".js-sol").addEventListener("click", function () {
      root.querySelector(".js-solbox").classList.toggle("show");
    });
    root.querySelector(".js-try").addEventListener("click", function () {
      input.value = def.solution;
      run();
    });
  }

  /* ----------------------------- CSS lab --------------------------------- */
  function initCssLab(root, def) {
    var ta = root.querySelector("textarea");
    var iframe = root.querySelector(".css-preview iframe");
    var fb = root.querySelector(".js-fb");
    var status = root.querySelector(".lab-status");
    var reqEls = Array.prototype.slice.call(root.querySelectorAll(".req-item"));
    var doc = null;
    var styleEl = null;

    var docString =
      "<!DOCTYPE html><html lang='vi'><head><meta charset='utf-8'>" +
      "<style>" + def.baseCss + "</style><style id='user-css'></style>" +
      "</head><body>" + def.html + "</body></html>";

    function attach() {
      try {
        doc = iframe.contentDocument;
        styleEl = doc.getElementById("user-css");
        apply();
      } catch (e) {
        doc = null;
      }
    }

    function apply() {
      if (styleEl) styleEl.textContent = ta.value;
    }

    iframe.addEventListener("load", attach);
    iframe.srcdoc = docString;
    ta.addEventListener("input", apply);

    function showFeedback(type, main, sub) {
      var icon = type === "ok" ? U.icon.check : type === "warn" ? U.icon.spark : U.icon.info;
      fb.className = "feedback show " + type + " js-fb";
      fb.innerHTML = '<div class="fb-ico">' + icon + "</div><div>" + main + (sub ? '<span class="fb-sub">' + sub + "</span>" : "") + "</div>";
    }

    function markSolved() {
      root.classList.add("solved");
      status.classList.add("solved");
      status.innerHTML = "<i></i><span>Đã giải</span>";
      var isNew = CS.store.markLab(def.id, ta.value);
      if (isNew) U.toast("Lab hoàn thành", "CSS của bạn đã chạy đúng! +25 XP", "success");
    }

    function run() {
      apply();
      if (!doc) {
        attach();
      }
      if (!doc) {
        showFeedback("warn", "Preview đang khởi động.", "Chờ khung xem trước hiện nội dung rồi thử lại.");
        return;
      }
      if (!ta.value.trim()) {
        showFeedback("err", "Vùng CSS đang trống.", "Hãy viết ít nhất một rule trước khi kiểm tra.");
        return;
      }
      var result = CS.css.evaluate(ta.value, def, doc);
      reqEls.forEach(function (el, i) {
        var res = result.results[i];
        el.classList.toggle("pass", !!(res && res.pass));
      });

      if (result.forbidden) {
        showFeedback("err", def.forbidLabel || "Có thuộc tính bị cấm trong bài này.", "Hãy giải bằng selector và cascade thay vì ép buộc.");
        return;
      }
      if (result.allPass) {
        showFeedback("ok", "Tất cả yêu cầu đã đạt!", def.explanation);
        markSolved();
      } else {
        var failed = result.results.filter(function (r) { return !r.pass; });
        showFeedback("warn", "Còn <b>" + failed.length + "</b> yêu cầu chưa đạt.", failed.map(function (r) { return U.esc(r.label.replace(/<[^>]+>/g, "")); }).join(" · "));
      }
    }

    root.querySelector(".js-run").addEventListener("click", run);
    root.querySelector(".js-hint").addEventListener("click", function () {
      root.querySelector(".js-hintbox").classList.toggle("show");
    });
    root.querySelector(".js-sol").addEventListener("click", function () {
      root.querySelector(".js-solbox").classList.toggle("show");
    });
    root.querySelector(".js-try").addEventListener("click", function () {
      ta.value = def.solution;
      apply();
      run();
    });

    if (labSolvedFlag(def)) {
      // preview đã có CSS lưu từ lần trước; đánh dấu các yêu cầu đạt
      reqEls.forEach(function (el) { el.classList.add("pass"); });
      showFeedback("ok", "Lab đã hoàn thành trước đó. Bạn vẫn có thể chỉnh sửa và chạy lại.", "CSS đã lưu trong trình duyệt.");
    }
  }

  function init(root, chapter) {
    var lookup = {};
    if (chapter) {
      (chapter.labs || []).forEach(function (l) { lookup[l.id] = l; });
    } else if (window.CS_DATA) {
      window.CS_DATA.chapters.forEach(function (ch) {
        ch.labs.forEach(function (l) { lookup[l.id] = l; });
      });
    }
    U.$$(".lab[data-lab]", root).forEach(function (el) {
      var def = lookup[el.dataset.lab];
      if (!def) return;
      if (el.dataset.type === "css") initCssLab(el, def);
      else initSelectorLab(el, def);
    });
  }

  CS.labs = {
    section: sectionHTML,
    build: buildSelectorLab,
    buildCss: buildCssLab,
    init: init
  };
})();
