/* ==========================================================================
   COSMOS.CSS — playground
   Thử selector trên một giao diện mẫu + tự do viết CSS.
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;
  var U = CS.ui;
  var root = document.getElementById("pgRoot");
  if (!root) return;

  var SAMPLE_HTML =
    '<div class="shell">\n' +
    '  <header class="site-bar">\n' +
    '    <div class="logo">NOVA<span>LAB</span></div>\n' +
    '    <nav class="nav">\n' +
    '      <a href="#" class="nav-link active">Tổng quan</a>\n' +
    '      <a href="#" class="nav-link">Quỹ đạo</a>\n' +
    '      <a href="#" class="nav-link">Phi hành đoàn</a>\n' +
    "    </nav>\n" +
    '    <span class="badge">TRỰC TUYẾN</span>\n' +
    "  </header>\n" +
    '  <section class="hero">\n' +
    '    <p class="eyebrow">TRẠM NOVA · 07</p>\n' +
    "    <h1>Chào mừng trở lại, <em>hoa tiêu</em>.</h1>\n" +
    '    <p class="hero-sub">Bảng điều khiển này là nơi thử mọi selector. Chuyển sang tab CSS để thay đổi giao diện, tab selector để kiểm tra phạm vi ảnh hưởng.</p>\n' +
    '    <div class="actions">\n' +
    '      <a href="#" class="btn btn-primary">Khởi động</a>\n' +
    '      <a href="#" class="btn btn-ghost">Nhật ký</a>\n' +
    "    </div>\n" +
    "  </section>\n" +
    '  <div class="cards">\n' +
    '    <article class="card">\n' +
    '      <span class="tag">Khoang</span>\n' +
    "      <h3>Suite quỹ đạo</h3>\n" +
    "      <p>Cửa sổ panorama nhìn thẳng ra vành đai băng.</p>\n" +
    '      <span class="price">1.200 cr</span>\n' +
    "    </article>\n" +
    '    <article class="card featured">\n' +
    '      <span class="tag">Nổi bật</span>\n' +
    "      <h3>Đài quan sát</h3>\n" +
    "      <p>Kính viễn vọng 4K, mở cửa 24/7 cho phi hành đoàn.</p>\n" +
    '      <span class="price">2.400 cr</span>\n' +
    "    </article>\n" +
    '    <article class="card">\n' +
    '      <span class="tag">Ẩm thực</span>\n' +
    "      <h3>Quán Zero-G</h3>\n" +
    "      <p>Thực đơn thực vật phục vụ trong môi trường không trọng lực.</p>\n" +
    '      <span class="price">320 cr</span>\n' +
    "    </article>\n" +
    "  </div>\n" +
    '  <div class="split">\n' +
    '    <div class="panel">\n' +
    "      <h4>Phi hành đoàn</h4>\n" +
    '      <ul class="crew">\n' +
    '        <li><span>Linh</span><span class="role">Phi công</span></li>\n' +
    '        <li><span>Minh</span><span class="role">Kỹ sư</span></li>\n' +
    '        <li><span>An</span><span class="role">Hoa tiêu</span></li>\n' +
    '        <li><span>Khôi</span><span class="role">Y tế</span></li>\n' +
    '        <li><span>Vy</span><span class="role">Nghiên cứu</span></li>\n' +
    "      </ul>\n" +
    "    </div>\n" +
    '    <div class="panel">\n' +
    "      <h4>Đăng ký ca trực</h4>\n" +
    '      <p class="muted">Chọn ca trực và để lại mã hiệu.</p>\n' +
    '      <form class="form">\n' +
    '        <input type="text" placeholder="Tên phi hành gia">\n' +
    '        <button class="btn btn-primary" type="button">Gửi</button>\n' +
    "      </form>\n" +
    '      <p class="notice">Cảnh báo: cửa khoang 3 đang bảo trì.</p>\n' +
    "    </div>\n" +
    "  </div>\n" +
    '  <p class="footer-note">Dữ liệu mô phỏng · <mark>NOVA LAB</mark> · <a href="#">Tài liệu</a></p>\n' +
    "</div>";

  var SAMPLE_CSS =
    "*{box-sizing:border-box}body{margin:0;background:#070b17;color:#cbd6f2;font-family:system-ui,'Segoe UI',sans-serif;font-size:12px}" +
    ".shell{padding:22px 22px 26px}" +
    ".site-bar{display:flex;align-items:center;gap:18px;padding-bottom:14px;border-bottom:1px solid #1c2540}" +
    ".logo{font-weight:800;letter-spacing:.13em;font-size:12.5px;color:#eef3ff}.logo span{color:#6ee7ff}" +
    ".nav{display:flex;gap:14px;margin-left:6px;flex-wrap:wrap}" +
    ".nav-link{font-size:10.5px;color:#7c88a8;text-decoration:none}.nav-link.active{color:#6ee7ff}" +
    ".badge{margin-left:auto;font-family:ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#5eead4;border:1px solid rgba(94,234,212,.3);border-radius:999px;padding:4px 9px}" +
    ".hero{padding:26px 0 8px}" +
    ".eyebrow{font-family:ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8b79d9;margin:0 0 8px}" +
    ".hero h1{font-size:29px;line-height:1.12;letter-spacing:-.03em;margin:0 0 10px;color:#eef3ff}.hero h1 em{font-style:normal;background:linear-gradient(100deg,#6ee7ff,#a78bfa,#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent}" +
    ".hero-sub{max-width:430px;font-size:11.5px;line-height:1.7;color:#8b98ba;margin:0 0 14px}" +
    ".actions{display:flex;gap:8px;flex-wrap:wrap}" +
    ".btn{display:inline-block;padding:8px 15px;border-radius:999px;border:1px solid #33405f;font-size:10.5px;font-weight:600;color:#dfe6ff;text-decoration:none;background:transparent}" +
    ".btn-primary{background:linear-gradient(100deg,#6ee7ff,#a78bfa);border-color:transparent;color:#05060f;font-weight:700}" +
    ".cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:22px}" +
    ".card{padding:14px;border:1px solid #1d2742;border-radius:12px;background:#0d1327}" +
    ".card.featured{border-color:#4a3f78;background:linear-gradient(160deg,#161c38,#10152b)}" +
    ".tag{font-family:ui-monospace,monospace;font-size:7.5px;letter-spacing:.15em;color:#7c8ab0}" +
    ".card h3{font-size:12.5px;margin:6px 0 5px;color:#e7edff;letter-spacing:0}" +
    ".card p{margin:0 0 9px;font-size:10px;line-height:1.6;color:#8a96b8}" +
    ".price{font-family:ui-monospace,monospace;font-size:9.5px;color:#6ee7ff}" +
    ".split{display:grid;grid-template-columns:1.15fr .85fr;gap:9px;margin-top:12px}" +
    ".panel{padding:14px;border:1px solid #1d2742;border-radius:12px;background:#0c1224}" +
    ".panel h4{font-size:11px;margin:0 0 4px;color:#e7edff;letter-spacing:0}" +
    ".muted{font-size:9.5px;color:#7e8aaa;margin:0 0 8px;line-height:1.6}" +
    ".crew{list-style:none;margin:6px 0 0;padding:0}" +
    ".crew li{display:flex;justify-content:space-between;gap:10px;font-size:10px;color:#b8c4e4;padding:6px 0;border-bottom:1px dashed #1d2742}.crew li:last-child{border-bottom:0}" +
    ".crew .role{color:#7c88a8;font-family:ui-monospace,monospace;font-size:8.5px}" +
    ".form{display:flex;gap:6px;margin-top:8px}.form input{flex:1;min-width:0;padding:7px 9px;border-radius:8px;border:1px solid #2a3653;background:#080d1c;color:#dbe6ff;font-size:10px}" +
    ".form .btn{padding:7px 11px;font-size:9.5px}" +
    ".notice{margin:10px 0 0;padding:9px 11px;border-radius:9px;border:1px solid rgba(251,191,36,.28);background:rgba(251,191,36,.06);font-size:9.5px;color:#f8e3ae;line-height:1.55}" +
    ".footer-note{margin:16px 0 0;font-family:ui-monospace,monospace;font-size:8.5px;color:#5f6a88;letter-spacing:.04em}.footer-note a{color:#6ee7ff;text-decoration:none}" +
    ".footer-note mark{background:rgba(110,231,255,.12);color:#bff4ff;padding:1px 4px;border-radius:3px}" +
    "@media(max-width:560px){.cards{grid-template-columns:1fr}.split{grid-template-columns:1fr}.hero h1{font-size:24px}}";

  root.innerHTML =
    '<div class="pg-grid">' +
    '<div class="pg-card"><div class="pg-tabs" role="tablist">' +
    '<button class="pg-tab active" data-tab="selector" role="tab" aria-selected="true">Selector</button>' +
    '<button class="pg-tab" data-tab="css" role="tab" aria-selected="false">CSS tự do</button></div>' +

    '<div class="pg-panel active" data-panel="selector">' +
    '<p class="pg-help">Gõ một selector để xem nó chạm vào những phần tử nào trong giao diện mẫu. Kết quả được tô viền xanh ngay bên phải, kèm độ ưu tiên.</p>' +
    '<div class="lab-editor"><label class="selector-field"><span class="sf-prefix">selector</span>' +
    '<input id="pgSelector" type="text" spellcheck="false" autocomplete="off" placeholder="ví dụ: .card:first-child" aria-label="Nhập selector để thử"></label>' +
    '<div class="lab-actions"><button type="button" class="btn btn-sm btn-check" id="pgRun">Chạy thử</button>' +
    '<button type="button" class="btn btn-sm btn-quiet" id="pgClear">Xoá</button></div></div>' +
    '<div class="spec-examples" id="pgPresets">' +
    '<button data-preset=".card">.card</button>' +
    '<button data-preset=".card:first-child">.card:first-child</button>' +
    '<button data-preset=".nav-link.active">.nav-link.active</button>' +
    '<button data-preset=".btn:not(.btn-primary)">.btn:not(.btn-primary)</button>' +
    '<button data-preset=".crew li:nth-child(2n)">.crew li:nth-child(2n)</button>' +
    '<button data-preset=".card:has(.tag)">.card:has(.tag)</button>' +
    "</div>" +
    '<div class="pg-result" id="pgResult"></div>' +
    '<div class="pg-error" id="pgError"></div>' +
    '<div class="pg-legend"><span><i class="hit"></i>Viền xanh = phần tử khớp selector</span><span>Thử pseudo-element trong tab CSS</span></div>' +
    '<div class="pg-spec" id="pgSpec"><div class="ps-top"><span>ĐỘ ƯU TIÊN</span><span class="ps-num" id="pgSpecNum">(0,0,0)</span><span id="pgSpecCopy"></span></div></div>' +
    "</div>" +

    '<div class="pg-panel" data-panel="css">' +
    '<p class="pg-help">Tự do viết CSS áp dụng lên giao diện mẫu. Đây là nơi thử <code>::before</code>, <code>:hover</code>, gradient, layout — mọi thứ. CSS được áp dụng trực tiếp, không cần bấm gì.</p>' +
    '<textarea class="pg-code" id="pgCss" spellcheck="false" aria-label="CSS tự do">/* Viết CSS của bạn ở đây — áp dụng ngay lên khung bên phải.\n\n   Gợi ý:\n   .card { border-radius: 20px; }\n   .nav-link.active { color: #fbbf24; }\n   .card.featured { transform: translateY(-4px); }\n*/\n</textarea>' +
    '<div class="pg-actions"><button type="button" class="btn btn-sm btn-check" id="pgApply">Áp dụng ngay</button>' +
    '<button type="button" class="btn btn-sm btn-quiet" id="pgResetCss">Xoá CSS</button></div>' +
    '<div style="font-family:var(--font-mono);font-size:10px;color:var(--faint);margin-top:10px" id="pgCssMsg">0 ký tự</div>' +
    "</div>" +
    "</div>" +

    '<div class="pg-card"><div class="panel-head"><div class="ph-title"><span class="live-dot"></span>Preview · Nova dashboard</div>' +
    '<div class="ph-tools"><button type="button" class="btn btn-xs btn-quiet" id="pgReload">Tải lại</button></div></div>' +
    '<div class="pg-stage-wrap"><iframe id="pgPreview" title="Giao diện mẫu để thử selector" sandbox="allow-same-origin"></iframe></div>' +
    '<div class="pg-sample-note">Mẫu có sẵn: <b>.site-bar</b>, <b>.nav-link</b>, <b>.hero</b>, <b>.btn</b>, <b>.card</b>, <b>.card.featured</b>, <b>.crew li</b>, <b>.panel</b>, <b>.notice</b>. Thử chúng trong tab selector, hoặc mở <a href="cheatsheet.html" style="color:var(--cyan)">bảng tra</a> để tìm cú pháp.</div>' +
    "</div></div>";

  var iframe = document.getElementById("pgPreview");
  var selectorInput = document.getElementById("pgSelector");
  var result = document.getElementById("pgResult");
  var error = document.getElementById("pgError");
  var specBox = document.getElementById("pgSpec");
  var specNum = document.getElementById("pgSpecNum");
  var specCopy = document.getElementById("pgSpecCopy");
  var cssArea = document.getElementById("pgCss");
  var cssMsg = document.getElementById("pgCssMsg");
  var doc = null;
  var styleEl = null;

  var docString =
    "<!DOCTYPE html><html lang='vi'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<style>" + SAMPLE_CSS + "</style><style id='pg-user-css'></style></head><body>" + SAMPLE_HTML + "</body></html>";

  function attach() {
    try {
      doc = iframe.contentDocument;
      styleEl = doc.getElementById("pg-user-css");
      applyCss();
      run(false);
    } catch (e) {
      doc = null;
    }
  }

  iframe.addEventListener("load", attach);
  iframe.srcdoc = docString;

  /* tabs */
  root.querySelectorAll(".pg-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var name = tab.getAttribute("data-tab");
      root.querySelectorAll(".pg-tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      root.querySelectorAll(".pg-panel").forEach(function (p) {
        p.classList.toggle("active", p.getAttribute("data-panel") === name);
      });
      if (name === "css") cssArea.focus();
    });
  });

  /* selector */
  function clearMarks() {
    if (!doc) return;
    doc.querySelectorAll(".lab-hit").forEach(function (el) { el.classList.remove("lab-hit"); });
  }

  function describe(el) {
    var d = el.tagName.toLowerCase();
    if (el.id) d += "#" + el.id;
    if (el.classList && el.classList.length) d += "." + Array.prototype.slice.call(el.classList).join(".");
    return d;
  }

  function showError(text) {
    error.textContent = text;
    error.classList.add("show");
  }

  function hideError() {
    error.classList.remove("show");
    error.textContent = "";
  }

  function run(award) {
    if (!doc) return;
    clearMarks();
    hideError();
    var sel = selectorInput.value.trim();
    if (!sel) {
      result.innerHTML = '<span class="pg-count">Chưa có selector</span>';
      specBox.classList.remove("show");
      return;
    }
    if (/::(before|after|first-letter|first-line|selection|placeholder|marker)/.test(sel)) {
      result.innerHTML = '<span class="pg-count bad">0 phần tử</span>';
      showError("Pseudo-element không thể chọn bằng querySelectorAll — nhưng CSS của nó vẫn hoạt động khi viết trong tab CSS tự do.");
      specBox.classList.remove("show");
      return;
    }
    var nodes;
    try {
      nodes = Array.prototype.slice.call(doc.querySelectorAll(sel));
    } catch (e) {
      result.innerHTML = '<span class="pg-count bad">Selector không hợp lệ</span>';
      showError("Trình duyệt không hiểu selector này. Kiểm tra lại dấu chấm, ngoặc hoặc dấu phẩy.");
      specBox.classList.remove("show");
      return;
    }

    nodes.forEach(function (el) { el.classList.add("lab-hit"); });

    var countText = nodes.length ? nodes.length + " phần tử khớp" : "0 phần tử khớp";
    var html = '<span class="pg-count ' + (nodes.length ? "ok" : "bad") + '">' + countText + "</span>";
    nodes.slice(0, 8).forEach(function (el, i) {
      if (i === 0) { /* chip đầu tiên đã có count */ }
      html += '<span class="pg-match-chip">' + U.esc(describe(el)) + "</span>";
    });
    if (nodes.length > 8) html += '<span class="pg-match-chip">+' + (nodes.length - 8) + " nữa</span>";
    if (award) {
      var gained = CS.store.addPlayXp();
      if (gained) html += '<span class="pg-count ok">+' + gained + " XP</span>";
    }
    result.innerHTML = html;

    var spec = CS.css.maxSpec(sel);
    specNum.textContent = "(" + spec.a + "," + spec.b + "," + spec.c + ")";
    var bits = [];
    if (spec.a) bits.push(spec.a + " ID");
    if (spec.b) bits.push(spec.b + " class/pseudo");
    if (spec.c) bits.push(spec.c + " element");
    specCopy.textContent = bits.length ? bits.join(" · ") : "universal — không điểm";
    specBox.classList.add("show");
    U.paintRank();
  }

  document.getElementById("pgRun").addEventListener("click", function () { run(true); });
  selectorInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); run(true); }
  });
  var debounce;
  selectorInput.addEventListener("input", function () {
    clearTimeout(debounce);
    debounce = setTimeout(function () { run(false); }, 350);
  });
  document.getElementById("pgClear").addEventListener("click", function () {
    selectorInput.value = "";
    clearMarks();
    result.innerHTML = "";
    specBox.classList.remove("show");
    hideError();
    selectorInput.focus();
  });
  document.getElementById("pgPresets").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-preset]");
    if (!btn) return;
    selectorInput.value = btn.getAttribute("data-preset");
    run(true);
  });

  /* CSS tab */
  function applyCss() {
    if (styleEl) styleEl.textContent = cssArea.value;
    cssMsg.textContent = cssArea.value.length + " ký tự · đã áp dụng lên preview";
  }

  var cssTimer;
  cssArea.addEventListener("input", function () {
    clearTimeout(cssTimer);
    cssTimer = setTimeout(applyCss, 280);
  });
  document.getElementById("pgApply").addEventListener("click", applyCss);
  document.getElementById("pgResetCss").addEventListener("click", function () {
    cssArea.value = "";
    applyCss();
  });

  document.getElementById("pgReload").addEventListener("click", function () {
    iframe.srcdoc = docString;
  });

  /* prefill từ bảng tra */
  var q = new URLSearchParams(window.location.search).get("q");
  selectorInput.value = q || ".card.featured";
})();
