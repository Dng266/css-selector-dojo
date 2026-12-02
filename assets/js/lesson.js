/* ==========================================================================
   COSMOS.CSS — lesson renderer
   Trang bài học: nội dung, lab, quiz, tiến độ.
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;
  var U = CS.ui;
  var data = window.CS_DATA;
  var params = new URLSearchParams(window.location.search);
  var requested = Number(params.get("c"));
  var chapterId = requested && data.byId[requested] ? requested : CS.store.nextLessonId();
  var ch = data.byId[chapterId];
  var sideEl = document.getElementById("lessonSide");
  var mainEl = document.getElementById("lessonMain");
  if (!ch || !sideEl || !mainEl) return;

  document.title = "Trạm " + ch.id + " · " + ch.title + " — COSMOS.CSS";

  /* ------------------------------- helpers ------------------------------- */
  function stats() {
    var total = ch.labs.length + 1;
    var solved = CS.store.solvedLabs(ch);
    var quizOk = CS.store.quizPass(ch);
    var done = solved + (quizOk ? 1 : 0);
    return {
      solved: solved,
      labTotal: ch.labs.length,
      quizOk: quizOk,
      best: CS.store.bestQuiz(ch.id),
      quizTotal: ch.quiz.length,
      passMark: CS.store.passMark(ch),
      percent: Math.round((done / total) * 100),
      xp: solved * CS.store.LAB_XP + (quizOk ? CS.store.QUIZ_XP : 0) + (CS.store.isComplete(ch.id) ? CS.store.CHAPTER_XP : 0),
      complete: CS.store.isComplete(ch.id)
    };
  }

  function progressHTML() {
    var s = stats();
    return (
      '<div class="lp-copy"><b>Tiến độ trạm</b>' + (s.solved + (s.quizOk ? 1 : 0)) + "/" + (s.labTotal + 1) + " mục hoàn thành</div>" +
      '<div class="meter" style="flex:1;min-width:140px"><i style="width:' + s.percent + '%"></i></div>' +
      '<div class="lp-pct">' + s.percent + "%</div>" +
      '<div class="lp-stats"><span>LAB <b>' + s.solved + "/" + s.labTotal + "</b></span>" +
      "<span>QUIZ <b>" + s.best + "/" + s.quizTotal + "</b></span>" +
      "<span>XP <b>" + s.xp + "</b></span></div>"
    );
  }

  function nextHref() {
    if (ch.id < 8) return "lesson.html?c=" + (ch.id + 1);
    return "mission.html";
  }

  function nextLabel() {
    if (ch.id < 8) return "Trạm " + String(ch.id + 1).padStart(2, "0") + " · " + data.byId[ch.id + 1].title;
    return "Nhiệm vụ cuối · Khởi động Trạm Nova";
  }

  function completeBannerHTML() {
    if (!stats().complete) return "";
    return (
      '<div class="chapter-complete-banner"><div class="badge-ico">' + U.icon.check + "</div>" +
      "<div><b>Trạm đã được chinh phục</b><span>Toàn bộ lab và bài kiểm tra đã hoàn thành. +" + CS.store.CHAPTER_XP + " XP</span></div>" +
      '<a class="btn btn-sm btn-primary" href="' + nextHref() + '">' + (ch.id < 8 ? "Trạm tiếp theo" : "Mở nhiệm vụ cuối") + U.icon.arrow + "</a></div>"
    );
  }

  function sidebarHTML() {
    var s = stats();
    var items = data.chapters
      .map(function (c) {
        var done = CS.store.isComplete(c.id);
        var open = CS.store.unlocked(c.id);
        var cls = "side-chapter";
        if (c.id === ch.id) cls += " active";
        if (done) cls += " done";
        if (!open) cls += " locked";
        var inner =
          '<span class="sc-num">' + (done ? "✓" : String(c.id).padStart(2, "0")) + "</span>" +
          "<span>" + c.title + "</span>";
        if (!open) return '<span class="' + cls + '" aria-disabled="true">' + inner + "</span>";
        return '<a class="' + cls + '" href="lesson.html?c=' + c.id + '">' + inner + "</a>";
      })
      .join("");

    return (
      '<div class="side-card"><div class="side-progress">' +
      '<div class="sp-top"><b>HÀNH TRÌNH</b><span>' + CS.store.pct() + "%</span></div>" +
      '<div class="meter"><i style="width:' + CS.store.pct() + '%"></i></div>' +
      '<div style="font-family:var(--font-mono);font-size:9.5px;color:var(--faint);margin-top:9px;letter-spacing:.06em">' +
      CS.store.state.completed.length + "/8 TRẠM · " + CS.store.xp() + " XP</div></div>" +
      '<nav class="side-chapters" aria-label="Danh sách trạm">' + items + "</nav>" +
      '<div class="side-foot"><a href="galaxy.html">' + U.icon.arrow + "Bản đồ thiên hà</a>" +
      '<a href="cheatsheet.html">' + U.icon.spark + "Bảng tra selector</a>" +
      '<a href="playground.html">' + U.icon.info + "Sân chơi thử nghiệm</a></div></div>"
    );
  }

  /* ------------------------------- sidebar ------------------------------- */
  function renderSidebar() {
    sideEl.innerHTML = sidebarHTML();
  }

  /* -------------------------------- locked ------------------------------- */
  if (!CS.store.unlocked(ch.id)) {
    renderSidebar();
    var prev = data.byId[ch.id - 1];
    mainEl.innerHTML =
      '<div class="lesson-crumb"><a href="galaxy.html">Bản đồ</a><span>/</span><span>Quỹ đạo ' + String(ch.id).padStart(2, "0") + "</span></div>" +
      '<div class="locked-panel"><div class="lock-orb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>' +
      "<h2>Trạm này đang bị khoá</h2>" +
      "<p>Để mở Trạm " + String(ch.id).padStart(2, "0") + " · <b>" + ch.title + "</b>, bạn cần hoàn thành trạm trước đó: <b>" + (prev ? prev.title : "Trạm 01") + "</b>. Hoàn thành toàn bộ lab và đạt ít nhất 3/4 câu quiz.</p>" +
      '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn btn-primary" href="lesson.html?c=' + (prev ? prev.id : 1) + '">Quay lại Trạm ' + String(prev ? prev.id : 1).padStart(2, "0") + U.icon.arrow + "</a>" +
      '<a class="btn btn-ghost" href="galaxy.html">Xem bản đồ</a></div></div>';
    U.reveal(mainEl);
    return;
  }

  /* -------------------------------- quiz --------------------------------- */
  var quizState = { answered: {}, score: 0 };

  function quizHTML() {
    var s = stats();
    var dots = ch.quiz.map(function () { return "<i></i>"; }).join("");
    var best = CS.store.bestQuiz(ch.id);
    var qs = ch.quiz
      .map(function (q, qi) {
        var opts = q.options
          .map(function (opt, oi) {
            return (
              '<button type="button" class="quiz-opt" data-q="' + qi + '" data-o="' + oi + '">' +
              '<span class="opt-letter">' + "ABCD"[oi] + "</span><span>" + opt + "</span></button>"
            );
          })
          .join("");
        return (
          '<div class="quiz-q" data-q="' + qi + '"><div class="q-top"><span class="q-no">Q' + String(qi + 1).padStart(2, "0") + "</span>" +
          '<span class="q-text">' + q.q + "</span></div>" +
          '<div class="quiz-options">' + opts + "</div>" +
          '<div class="quiz-explain"><b>Giải thích.</b> ' + q.explain + "</div></div>"
        );
      })
      .join("");

    return (
      '<div class="quiz-panel"><div class="quiz-head"><div><h2>Trạm kiểm tra</h2>' +
      '<div class="qh-sub">' + ch.quiz.length + " câu · cần đạt " + s.passMark + "/" + ch.quiz.length + " để mở khoá trạm tiếp theo" +
      (best > 0 ? " · điểm tốt nhất " + best + "/" + ch.quiz.length : "") + "</div></div>" +
      '<div class="quiz-score" id="quizScore">' + dots + '<span id="quizScoreText">0/' + ch.quiz.length + "</span></div></div>" +
      '<div class="quiz-body" id="quizBody">' + qs + "</div>" +
      '<div class="quiz-result" id="quizResult"></div></div>'
    );
  }

  function updateDots() {
    var scoreEl = document.getElementById("quizScore");
    if (!scoreEl) return;
    var dots = scoreEl.querySelectorAll("i");
    dots.forEach(function (dot, i) {
      dot.classList.remove("ok", "no");
      if (quizState.answered[i] !== undefined) {
        var correct = quizState.answered[i] === ch.quiz[i].answer;
        dot.classList.add(correct ? "ok" : "no");
      }
    });
    var txt = document.getElementById("quizScoreText");
    if (txt) txt.textContent = quizState.score + "/" + ch.quiz.length;
  }

  function finishQuiz() {
    var s = stats();
    var pass = quizState.score >= s.passMark;
    var res = CS.store.setQuiz(ch.id, quizState.score);
    var resultEl = document.getElementById("quizResult");
    if (!resultEl) return;

    var after = stats();
    var copy;
    if (pass) {
      copy =
        "<b>Đạt yêu cầu — " + quizState.score + "/" + ch.quiz.length + " câu đúng.</b>" +
        "<span>" + (res.firstPass ? "Bài kiểm tra đã được ghi nhận. +" + CS.store.QUIZ_XP + " XP." : "Bạn đã đạt từ trước; điểm số vẫn được giữ.") +
        (after.complete
          ? " Trạm đã hoàn thành toàn bộ."
          : after.solved < after.labTotal
          ? " Còn " + (after.labTotal - after.solved) + " lab chưa giải để hoàn thành trạm."
          : "") + "</span>";
    } else {
      copy = "<b>Chưa đạt — " + quizState.score + "/" + ch.quiz.length + " câu đúng.</b><span>Cần thêm " + (s.passMark - quizState.score) + " câu đúng. Đọc lại giải thích rồi làm lại — không giới hạn số lần.</span>";
    }

    var action = "";
    if (pass) {
      if (after.complete) {
        action = '<a class="btn btn-sm btn-primary" href="' + nextHref() + '">' + (ch.id < 8 ? "Sang trạm tiếp theo" : "Mở nhiệm vụ cuối") + U.icon.arrow + "</a>";
      } else {
        action = '<a class="btn btn-sm btn-ghost" href="#labs">Hoàn thành ' + (after.labTotal - after.solved) + " lab còn lại</a>";
      }
      action += '<button type="button" class="js-retry" style="margin-left:10px;color:var(--faint);font-size:11px;text-decoration:underline">Làm lại</button>';
    } else {
      action = '<button type="button" class="btn btn-sm btn-primary js-retry">Làm lại bài kiểm tra</button>';
    }

    resultEl.className = "quiz-result show" + (pass ? " pass" : "");
    resultEl.innerHTML = '<div class="qr-copy">' + copy + "</div>" + action;

    var retry = resultEl.querySelector(".js-retry");
    if (retry) retry.addEventListener("click", resetQuiz);

    if (pass && res.firstPass) {
      U.toast("Quiz đạt yêu cầu", "Chính xác " + quizState.score + "/" + ch.quiz.length + ". +" + CS.store.QUIZ_XP + " XP.", "success");
    }
    updateDynamic();
  }

  function resetQuiz() {
    quizState = { answered: {}, score: 0 };
    var body = document.getElementById("quizBody");
    if (!body) return;
    body.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.disabled = false;
      btn.classList.remove("correct", "wrong");
    });
    body.querySelectorAll(".quiz-explain").forEach(function (el) { el.classList.remove("show"); });
    var resultEl = document.getElementById("quizResult");
    resultEl.className = "quiz-result";
    resultEl.innerHTML = "";
    updateDots();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function initQuiz() {
    var body = document.getElementById("quizBody");
    if (!body) return;
    body.addEventListener("click", function (e) {
      var btn = e.target.closest(".quiz-opt");
      if (!btn || btn.disabled) return;
      var qi = Number(btn.getAttribute("data-q"));
      var oi = Number(btn.getAttribute("data-o"));
      if (quizState.answered[qi] !== undefined) return;

      quizState.answered[qi] = oi;
      var q = ch.quiz[qi];
      var correct = oi === q.answer;
      if (correct) quizState.score++;

      var qEl = body.querySelector('.quiz-q[data-q="' + qi + '"]');
      qEl.querySelectorAll(".quiz-opt").forEach(function (opt) {
        opt.disabled = true;
        var o = Number(opt.getAttribute("data-o"));
        if (o === q.answer) opt.classList.add("correct");
        if (o === oi && !correct) opt.classList.add("wrong");
      });
      qEl.querySelector(".quiz-explain").classList.add("show");
      updateDots();

      if (Object.keys(quizState.answered).length === ch.quiz.length) {
        finishQuiz();
      }
    });
  }

  /* ------------------------------- render -------------------------------- */
  var crumbs =
    '<div class="lesson-crumb"><a href="index.html">Solaris</a><span>/</span><a href="galaxy.html">Bản đồ</a><span>/</span><span>' +
    ch.orbit + "</span></div>";

  var meta =
    '<div class="lesson-meta">' +
    '<span class="chip plain">' + ch.duration + "</span>" +
    '<span class="chip plain">' + ch.labs.length + " lab</span>" +
    '<span class="chip plain">' + ch.quiz.length + " câu quiz</span>" +
    '<span class="chip plain">' + ch.skills[0] + "</span>" +
    (ch.skills[1] ? '<span class="chip plain">' + ch.skills[1] + "</span>" : "") +
    "</div>";

  mainEl.innerHTML =
    crumbs +
    '<div class="lesson-head"><span class="eyebrow">Trạm ' + String(ch.id).padStart(2, "0") + " · " + ch.orbit + "</span>" +
    "<h1>" + ch.title + "</h1>" +
    '<p class="lead">' + ch.intro + "</p>" + meta + "</div>" +
    '<div class="lesson-progress" id="lessonProgress">' + progressHTML() + "</div>" +
    '<div class="js-complete-banner">' + completeBannerHTML() + "</div>" +
    '<div class="prose" style="--accent:' + ch.accent + '">' + ch.sections + "</div>" +
    CS.labs.section(ch) +
    '<section class="quiz-section" id="quiz">' + quizHTML() + "</section>" +
    '<div class="lesson-end">' +
    '<a class="btn btn-ghost" href="' + (ch.id > 1 ? "lesson.html?c=" + (ch.id - 1) : "galaxy.html") + '">' +
    '<span class="label">' + (ch.id > 1 ? "TRẠM TRƯỚC" : "BẢN ĐỒ") + "</span>" + (ch.id > 1 ? "Trạm " + String(ch.id - 1).padStart(2, "0") + " · " + data.byId[ch.id - 1].title : "Về bản đồ thiên hà") + "</a>" +
    '<a class="btn btn-primary next" href="' + nextHref() + '">' +
    '<span class="label">' + (ch.id < 8 ? "TRẠM TIẾP THEO" : "NHIỆM VỤ CUỐI") + "</span>" + nextLabel() + U.icon.arrow + "</a></div>";

  renderSidebar();
  CS.labs.init(mainEl, ch);
  initQuiz();
  U.highlight(mainEl);
  U.reveal(mainEl);
  if (ch.id === 7 && CS.spec) CS.spec.init();

  if (window.location.hash === "#specTool") {
    var tool = document.getElementById("specTool");
    if (tool) setTimeout(function () { tool.scrollIntoView({ behavior: "smooth", block: "center" }); }, 120);
  }

  /* --------------------------- live updates ------------------------------ */
  function updateDynamic() {
    var p = document.getElementById("lessonProgress");
    if (p) p.innerHTML = progressHTML();
    var banner = mainEl.querySelector(".js-complete-banner");
    if (banner) banner.innerHTML = completeBannerHTML();
    var count = mainEl.querySelector(".labs-count");
    if (count) count.textContent = CS.store.solvedLabs(ch) + "/" + ch.labs.length + " LAB ĐÃ GIẢI";
    document.querySelectorAll(".side-chapter.active").forEach(function (el) {
      if (CS.store.isComplete(ch.id)) el.classList.add("done");
    });
    renderSidebar();
    var active = sideEl.querySelector(".side-chapter.active");
    if (active) active.classList.add("active");
  }

  document.addEventListener("cs:progress", updateDynamic);
  document.addEventListener("cs:chapter-complete", function (e) {
    var ids = (e.detail && e.detail.ids) || [];
    if (ids.indexOf(ch.id) === -1) return;
    updateDynamic();
    var banner = mainEl.querySelector(".js-complete-banner");
    if (banner) banner.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
