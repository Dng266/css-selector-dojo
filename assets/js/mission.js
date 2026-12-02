/* ==========================================================================
   COSMOS.CSS — final mission
   Trang dự án cuối: editor + live preview + 11 yêu cầu tự động chấm.
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;
  var U = CS.ui;
  var data = window.CS_DATA;
  var mission = data.mission;
  var root = document.getElementById("missionRoot");
  if (!root) return;

  document.title = "Nhiệm vụ cuối · " + mission.title + " — COSMOS.CSS";

  /* ------------------------------- locked -------------------------------- */
  if (!CS.store.missionUnlocked()) {
    var remaining = data.chapters.filter(function (c) { return !CS.store.isComplete(c.id); });
    var chips = data.chapters
      .map(function (c) {
        var done = CS.store.isComplete(c.id);
        var cls = done ? "chip mint" : CS.store.unlocked(c.id) ? "chip plain" : "chip";
        var label = String(c.id).padStart(2, "0") + " · " + c.title;
        if (done) return '<span class="' + cls + '">✓ ' + label + "</span>";
        if (CS.store.unlocked(c.id)) return '<a class="' + cls + '" href="lesson.html?c=' + c.id + '" style="text-decoration:none">' + label + "</a>";
        return '<span class="' + cls + '">' + label + "</span>";
      })
      .join("");

    root.innerHTML =
      '<div class="mission-brief"><span class="eyebrow">Sứ mệnh cuối · Quỹ đạo 08</span><h1>' + mission.title + "</h1>" +
      "<p>Sứ mệnh cuối chỉ mở khi bạn đã chinh phục đủ 8 trạm. Đây là lúc kiểm tra xem bạn có thể tự viết toàn bộ selector cho một trang web thật hay chưa.</p>" +
      '<div class="mb-meta"><span class="chip plain">' + mission.tasks.length + " yêu cầu</span><span class=\"chip plain\">HTML có sẵn</span><span class=\"chip amber\">Chưa mở khoá</span></div></div>" +
      '<div class="locked-panel"><div class="lock-orb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>' +
      "<h2>Còn " + remaining.length + " trạm cần hoàn thành</h2>" +
      "<p>Mỗi trạm cần toàn bộ lab đã giải và bài kiểm tra đạt ít nhất 3/4. Bạn đang ở " + CS.store.pct() + "% hành trình.</p>" +
      "<div style='display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-bottom:22px'>" + chips + "</div>" +
      '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn btn-primary" href="lesson.html?c=' + CS.store.nextLessonId() + '">Tiếp tục Trạm ' + String(CS.store.nextLessonId()).padStart(2, "0") + U.icon.arrow + "</a>" +
      '<a class="btn btn-ghost" href="galaxy.html">Xem bản đồ</a></div></div>';
    U.reveal(root);
    return;
  }

  /* ------------------------------- render -------------------------------- */
  var savedCss = CS.store.state.mission.css;
  var initialCss = savedCss != null ? savedCss : mission.starter;

  var tasksHTML = mission.tasks
    .map(function (task, i) {
      var done = CS.store.isTaskDone(task.id);
      return (
        '<div class="task-item' + (done ? " done" : "") + '" data-task="' + task.id + '">' +
        '<div class="task-top"><span class="task-check">✓</span><div>' +
        '<span class="task-num">YÊU CẦU ' + String(i + 1).padStart(2, "0") + "</span>" +
        "<h4>" + task.title + "</h4></div></div>" +
        "<details><summary>Gợi ý</summary><div class='task-hint'>" + task.hint + "</div></details></div>"
      );
    })
    .join("");

  var doneCount = mission.tasks.filter(function (t) { return CS.store.isTaskDone(t.id); }).length;

  root.innerHTML =
    '<div class="mission-brief"><span class="eyebrow">Sứ mệnh cuối · Quỹ đạo 08</span>' +
    "<h1>" + mission.title + "</h1>" +
    "<p>Giao diện trạm đang chạy nhưng mọi thứ còn xám xịt. Bên trái là HTML và layout có sẵn; bên phải là kết quả trực tiếp. Nhiệm vụ của bạn: viết CSS để hoàn thành " + mission.tasks.length + " yêu cầu — tất cả đều xoay quanh selector, cascade và pseudo-class.</p>" +
    '<div class="mb-meta"><span class="chip plain">' + mission.tasks.length + " yêu cầu</span>" +
    '<span class="chip plain">' + mission.file + "</span>" +
    '<span class="chip mint">+' + CS.store.MISSION_XP + " XP khi hoàn tất</span>" +
    '<a class="chip cyan" href="cheatsheet.html" style="text-decoration:none">Mở bảng tra ↗</a></div></div>' +

    '<div class="mission-grid">' +
    '<div class="mission-editor-card"><div class="panel-head"><div class="ph-title"><span class="live-dot"></span>' + mission.file + "</div>" +
    '<div class="ph-tools"><button type="button" class="btn btn-xs btn-quiet js-reset">Khôi phục khung</button></div></div>' +
    '<div class="mission-code"><div class="line-gutter" id="lineGutter" aria-hidden="true"></div>' +
    '<textarea id="missionCode" spellcheck="false" aria-label="Vùng viết CSS cho nhiệm vụ">' + U.esc(initialCss) + "</textarea></div>" +
    '<div class="mission-actions"><button type="button" class="btn btn-sm btn-primary js-check">Chạy kiểm tra</button>' +
    '<span class="mission-msg" id="missionMsg">Viết CSS rồi bấm kiểm tra — hệ thống chấm từng yêu cầu.</span></div></div>' +

    '<div class="mission-preview-card"><div class="panel-head"><div class="ph-title"><span class="live-dot"></span>Live preview · 1280×470</div>' +
    '<div class="ph-tools"><button type="button" class="btn btn-xs btn-quiet js-refresh" title="Tải lại preview">Tải lại</button></div></div>' +
    '<iframe id="missionPreview" title="Preview trang Nova" sandbox="allow-same-origin"></iframe></div>' +
    "</div>" +

    '<div class="mission-progress-strip"><b>TIẾN ĐỘ NHIỆM VỤ</b><span class="mp-label" id="missionCount">' + doneCount + "/" + mission.tasks.length + "</span>" +
    '<div class="meter"><i id="missionMeter" style="width:' + Math.round((doneCount / mission.tasks.length) * 100) + '%"></i></div>' +
    '<span class="mp-label">+' + doneCount * CS.store.TASK_XP + " XP</span></div>" +
    '<div class="task-grid" id="taskGrid">' + tasksHTML + "</div>" +
    '<div class="mission-complete' + (CS.store.missionDone() ? " show" : "") + '" id="missionComplete">' +
    '<div class="mc-badge">' + U.icon.check + "</div>" +
    "<h2>Trạm Nova đã hoạt động</h2>" +
    "<p>Bạn đã viết toàn bộ CSS cho một trang web hoàn chỉnh bằng selector — từ body, header, hero, lưới card cho tới footer. Đây chính là kỹ năng bạn mang theo sang mọi dự án thật.</p>" +
    '<div class="mc-stats"><div><strong>' + mission.tasks.length + "/" + mission.tasks.length + "</strong><span>Yêu cầu</span></div>" +
    "<div><strong>+" + (CS.store.MISSION_XP + mission.tasks.length * CS.store.TASK_XP) + "</strong><span>XP nhiệm vụ</span></div>" +
    "<div><strong id='mcRank'>" + CS.store.rank().name + "</strong><span>Cấp bậc hiện tại</span></div></div>" +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary" href="playground.html">Thử sân chơi selector' + U.icon.arrow + "</a>" +
    '<a class="btn btn-ghost" href="galaxy.html">Về bản đồ</a>' +
    '<a class="btn btn-quiet" href="cheatsheet.html">Bảng tra</a></div></div>';

  var ta = document.getElementById("missionCode");
  var gutter = document.getElementById("lineGutter");
  var iframe = document.getElementById("missionPreview");
  var msg = document.getElementById("missionMsg");
  var completeEl = document.getElementById("missionComplete");
  var taskEls = Array.prototype.slice.call(root.querySelectorAll(".task-item"));
  var doc = null;
  var styleEl = null;
  var saveTimer = null;

  var docString =
    "<!DOCTYPE html><html lang='vi'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<style>" + mission.css + "</style><style id='user-css'></style></head><body>" + mission.html + "</body></html>";

  function updateGutter() {
    var lines = ta.value.split("\n").length;
    var arr = [];
    for (var i = 1; i <= lines; i++) arr.push(i);
    gutter.textContent = arr.join("\n");
  }

  function apply() {
    if (styleEl) styleEl.textContent = ta.value;
    updateGutter();
  }

  function attach() {
    try {
      doc = iframe.contentDocument;
      styleEl = doc.getElementById("user-css");
      apply();
    } catch (e) {
      doc = null;
    }
  }

  iframe.addEventListener("load", attach);
  iframe.srcdoc = docString;

  ta.addEventListener("input", function () {
    apply();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      CS.store.saveMissionCss(ta.value);
    }, 700);
  });
  ta.addEventListener("scroll", function () {
    gutter.scrollTop = ta.scrollTop;
  });
  ta.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {
      e.preventDefault();
      var start = ta.selectionStart;
      var end = ta.selectionEnd;
      ta.value = ta.value.slice(0, start) + "  " + ta.value.slice(end);
      ta.selectionStart = ta.selectionEnd = start + 2;
      apply();
    }
  });
  updateGutter();

  root.querySelector(".js-reset").addEventListener("click", function () {
    if (ta.value.trim() && ta.value !== mission.starter && !window.confirm("Khôi phục khung CSS ban đầu? Các thay đổi chưa chấm sẽ mất.")) return;
    ta.value = mission.starter;
    apply();
    CS.store.saveMissionCss(ta.value);
    setMsg("Đã khôi phục khung ban đầu. Viết lại từng yêu cầu nhé.", "");
  });
  root.querySelector(".js-refresh").addEventListener("click", function () {
    iframe.srcdoc = docString;
    setMsg("Đã tải lại preview.", "");
  });

  function setMsg(text, cls) {
    msg.className = "mission-msg" + (cls ? " " + cls : "");
    msg.innerHTML = text;
  }

  function markTaskEl(el, done) {
    el.classList.toggle("done", done);
  }

  function check() {
    apply();
    if (!doc) attach();
    if (!doc) {
      setMsg("Preview chưa sẵn sàng — chờ một chút rồi thử lại.", "err");
      return;
    }
    var doneIds = [];
    var failed = [];
    mission.tasks.forEach(function (task, i) {
      var res = CS.css.evaluate(ta.value, { requirements: [task.check] }, doc);
      var ok = res.allPass;
      if (ok) doneIds.push(task.id);
      else failed.push(i + 1);
      markTaskEl(taskEls[i], ok);
    });

    CS.store.setMissionTasks(doneIds);
    CS.store.saveMissionCss(ta.value);
    var countEl = document.getElementById("missionCount");
    var meter = document.getElementById("missionMeter");
    if (countEl) countEl.textContent = doneIds.length + "/" + mission.tasks.length;
    if (meter) meter.style.width = Math.round((doneIds.length / mission.tasks.length) * 100) + "%";

    var xpLabel = document.querySelector(".mission-progress-strip .mp-label:last-child");
    if (xpLabel) xpLabel.textContent = "+" + doneIds.length * CS.store.TASK_XP + " XP";

    if (doneIds.length === mission.tasks.length) {
      setMsg("Toàn bộ yêu cầu đã đạt — nhiệm vụ hoàn tất!", "ok");
      CS.store.finishMission();
      completeEl.classList.add("show");
      var mcRank = document.getElementById("mcRank");
      if (mcRank) mcRank.textContent = CS.store.rank().name;
      U.toast("Nhiệm vụ hoàn tất", "Bạn đã viết CSS cho cả một trang web. +" + (CS.store.MISSION_XP + mission.tasks.length * CS.store.TASK_XP) + " XP.", "success");
      setTimeout(function () {
        completeEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 250);
    } else {
      var next = failed.length ? failed[0] : 1;
      setMsg("Đạt <b>" + doneIds.length + "/" + mission.tasks.length + "</b> yêu cầu. Còn thiếu: " + failed.join(", ") + ". Mở gợi ý của yêu cầu " + String(next).padStart(2, "0") + " để xem hướng dẫn.", "");
      if (CS.store.missionDone()) completeEl.classList.add("show");
    }
    U.paintRank();
  }

  root.querySelector(".js-check").addEventListener("click", check);

  if (CS.store.missionDone()) {
    setMsg("Nhiệm vụ đã hoàn thành trước đó. Bạn vẫn có thể chỉnh sửa và chạy lại — tiến độ được giữ nguyên.", "ok");
  }

  document.addEventListener("cs:progress", function () {
    U.paintRank();
  });
})();
