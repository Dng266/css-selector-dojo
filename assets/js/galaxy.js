/* ==========================================================================
   COSMOS.CSS — galaxy map page
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;
  var U = CS.ui;
  var data = window.CS_DATA;
  var root = document.getElementById("galaxyRoot");
  if (!root) return;

  var NEXT = CS.store.nextLessonId();
  var completed = CS.store.state.completed;
  var positions = [
    [10, 78], [24, 60], [35, 79], [47, 54], [60, 73], [71, 46], [83, 61], [89, 29]
  ];
  var nodeCoords = positions.map(function (p) { return [p[0] * 10, p[1] * 5.6]; });
  var pathD =
    "M" + nodeCoords[0][0] + " " + nodeCoords[0][1] +
    " C 140 390, 200 320, 240 336" +
    " S 310 440, 350 442" +
    " S 430 330, 470 302" +
    " S 560 400, 600 409" +
    " S 670 280, 710 258" +
    " S 790 330, 830 342" +
    " S 875 215, 890 162";

  function iconCheck() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function iconLock() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  }
  function iconDot() {
    return '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/></svg>';
  }

  function nodesHTML() {
    return data.chapters
      .map(function (ch) {
        var isDone = completed.indexOf(ch.id) !== -1;
        var open = CS.store.unlocked(ch.id);
        var current = open && !isDone;
        var cls = "map-node c" + ch.id + (isDone ? " completed" : "") + (current ? " current" : "") + (!open ? " locked" : "");
        var status = isDone ? iconCheck() : !open ? iconLock() : iconDot();
        var inner =
          '<span class="orb"></span>' +
          '<span class="node-label">TRẠM ' + String(ch.id).padStart(2, "0") + "</span>" +
          '<span class="node-title">' + ch.title + "</span>" +
          '<span class="node-status">' + status + "</span>";
        var style = "left:" + positions[ch.id - 1][0] + "%;top:" + positions[ch.id - 1][1] + "%";
        if (!open) return '<span class="' + cls + '" style="' + style + '" aria-disabled="true">' + inner + "</span>";
        return '<a class="' + cls + '" style="' + style + '" href="lesson.html?c=' + ch.id + '" aria-label="Trạm ' + ch.id + ": " + ch.title + '">' + inner + "</a>";
      })
      .join("");
  }

  function chapterCardsHTML() {
    return data.chapters
      .map(function (ch) {
        var isDone = completed.indexOf(ch.id) !== -1;
        var open = CS.store.unlocked(ch.id);
        var current = open && !isDone;
        var cls = "chapter-card c" + ch.id + (isDone ? " is-done" : "") + (current ? " is-current" : "") + (!open ? " is-locked" : "");
        var status = isDone
          ? '<span class="status-tag">✓ ĐÃ CHINH PHỤC</span>'
          : !open
          ? '<span class="status-tag locked">CÒN KHOÁ</span>'
          : '<span class="status-tag current">ĐANG KHÁM PHÁ</span>';
        var desc = ch.intro.replace(/<[^>]*>/g, " ");
        if (desc.length > 128) desc = desc.slice(0, 126).trim() + "…";
        var inner =
          '<div class="cc-head"><div class="cc-top"><span class="orb sm"></span><div><h3>' + ch.title + "</h3>" +
          '<div class="cc-sub">' + ch.orbit + " · " + ch.subtitle + "</div></div></div>" + status + "</div>" +
          '<p class="cc-desc">' + desc + "</p>" +
          '<div class="cc-foot"><span>' + ch.labs.length + " LAB · " + ch.quiz.length + " CÂU</span>" +
          '<span class="go">' + (open ? "Vào trạm " : "Chưa mở ") + U.icon.arrow + "</span></div>";
        if (!open) return '<div class="' + cls + '">' + inner + "</div>";
        return '<a class="' + cls + '" href="lesson.html?c=' + ch.id + '">' + inner + "</a>";
      })
      .join("");
  }

  function fragmentsHTML() {
    return data.chapters
      .map(function (ch) {
        var open = CS.store.isComplete(ch.id);
        return (
          '<div class="fragment c' + ch.id + (open ? " unlocked" : " locked") + '" style="--accent:' + ch.accent + '">' +
          '<span class="frag-id">MẢNH ' + String(ch.id).padStart(2, "0") + "</span>" +
          '<span class="frag-body">' + (open ? ch.log : "Chưa giải mã. Hoàn thành Trạm " + String(ch.id).padStart(2, "0") + " để mở mảnh nhật ký này.") + "</span></div>"
        );
      })
      .join("");
  }

  var pct = CS.store.pct();
  var rank = CS.store.rank();

  root.innerHTML =
    '<div class="page-hero"><div class="container page-hero-grid"><div>' +
    '<span class="eyebrow">Bản đồ thiên hà</span>' +
    "<h1>Hành trình <span class='grad-text'>8 trạm</span></h1>" +
    '<p class="lead">Mỗi trạm mở khoá bằng cách hoàn thành trạm trước: toàn bộ lab đã giải và bài kiểm tra đạt ít nhất 3/4. Bạn đang đứng ở trạm nào?</p>' +
    '<div style="margin-top:22px;display:flex;gap:8px;flex-wrap:wrap">' +
    '<a class="btn btn-primary" href="' + (pct === 100 ? "mission.html" : "lesson.html?c=" + NEXT) + '">' + (pct === 100 ? "Vào nhiệm vụ cuối" : pct === 0 ? "Bắt đầu Trạm 01" : "Tiếp tục Trạm " + String(NEXT).padStart(2, "0")) + U.icon.arrow + "</a>" +
    '<a class="btn btn-ghost" href="mission.html">' + (CS.store.missionUnlocked() ? "Mở nhiệm vụ cuối" : "Nhiệm vụ cuối") + "</a></div></div>" +
    '<div class="hero-side"><div class="ring-wrap"><div class="ring">' +
    '<svg viewBox="0 0 104 104"><circle class="track" cx="52" cy="52" r="44"/>' +
    '<circle class="bar" cx="52" cy="52" r="44" pathLength="100" stroke-dasharray="100" stroke-dashoffset="' + (100 - pct) + '"/></svg>' +
    '<div class="ring-label"><b>' + pct + "%</b><span>hoàn thành</span></div></div>" +
    '<div class="ring-copy"><small>Tiến độ của bạn</small><b>' + completed.length + "/8 trạm</b><span>" + CS.store.xp() + " XP · " + rank.name + "</span></div></div></div>" +
    "</div></div>" +

    '<section class="section" style="padding-top:8px"><div class="container">' +
    '<div class="map-panel"><div class="map-topline"><span>Sơ đồ quỹ đạo · 8 trạm</span>' +
    '<div class="legend"><span><i></i>Đã chinh phục</span><span><i class="cur"></i>Đang khám phá</span><span><i class="lock"></i>Còn khoá</span></div></div>' +
    '<div class="map-stage">' +
    '<svg class="map-svg" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">' +
    "<defs><linearGradient id='mapGrad' x1='0' y1='0' x2='1' y2='0'>" +
    "<stop offset='0' stop-color='#6ee7ff'/><stop offset='.55' stop-color='#a78bfa'/><stop offset='1' stop-color='#f472b6'/>" +
    "</linearGradient></defs>" +
    '<path class="path-base" d="' + pathD + '"/>' +
    (completed.length ? '<path class="path-done" d="' + pathD + '" pathLength="100" stroke-dasharray="' + (completed.length / 8) * 100 + ' 100"/>' : "") +
    '<g class="specks"><circle cx="18%" cy="30%" r="1.2"/><circle cx="62%" cy="16%" r="1"/><circle cx="30%" cy="88%" r="1.2"/><circle cx="78%" cy="82%" r="1"/><circle cx="55%" cy="38%" r="1.3"/></g>' +
    "</svg>" + nodesHTML() + "</div></div>" +
    "</div></section>" +

    '<section class="section" style="padding-top:20px"><div class="container">' +
    '<div class="section-head"><span class="eyebrow">Danh sách trạm</span><h2>Tất cả trạm và trạng thái</h2>' +
    "<p>Mỗi trạm là một cụm kiến thức, kết thúc bằng lab thực hành và một bài kiểm tra ngắn.</p></div>" +
    '<div class="chapter-grid">' + chapterCardsHTML() + "</div></div></section>" +

    '<section class="section" style="padding-top:24px"><div class="container">' +
    '<div class="section-head"><span class="eyebrow">Nhật ký phi hành đoàn</span><h2>Những mảnh ký ức</h2>' +
    "<p>Mỗi trạm hoàn thành sẽ giải mã một mảnh nhật ký của phi hành đoàn Solaris. Đủ 8 mảnh là bạn đã đi hết hành trình.</p></div>" +
    '<div class="fragment-grid">' + fragmentsHTML() + "</div></div></section>" +

    '<section class="section tight"><div class="container">' +
    '<div class="glow-card feature-card" style="display:flex;align-items:center;gap:26px;flex-wrap:wrap;justify-content:space-between">' +
    '<div style="max-width:640px"><span class="chip ' + (CS.store.missionUnlocked() ? "mint" : "amber") + '" style="margin-bottom:14px">SỨ MỆNH CUỐI</span>' +
    '<h2 style="font-size:clamp(24px,3vw,34px);margin-bottom:10px">' + (CS.store.missionUnlocked() ? "Trạm Nova đang chờ bạn" : "Hoàn thành 8 trạm để mở nhiệm vụ cuối") + "</h2>" +
    '<p style="color:var(--muted);font-size:14px;line-height:1.8">Bạn sẽ nhận một trang web thật với HTML hoàn chỉnh nhưng giao diện xám xịt. Viết CSS — chính là những selector đã học — để làm sống lại từng khu vực và nhận chấm điểm tự động.</p></div>' +
    '<a class="btn btn-primary" href="mission.html">' + (CS.store.missionUnlocked() ? "Mở nhiệm vụ" : "Xem điều kiện") + U.icon.arrow + "</a></div>" +
    "</div></section>";

  U.reveal(root);
})();
