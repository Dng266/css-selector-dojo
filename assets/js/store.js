/* ==========================================================================
   COSMOS.CSS — progress store
   Tiến độ, XP, cấp bậc — lưu cục bộ trong localStorage.
   ========================================================================== */

(function () {
  "use strict";

  var KEY = "cosmos-css-progress-v1";
  var LAB_XP = 25;
  var QUIZ_XP = 30;
  var CHAPTER_XP = 200;
  var TASK_XP = 15;
  var MISSION_XP = 500;
  var PLAY_XP = 5;
  var PLAY_DAILY_CAP = 10;

  var RANKS = [
    { at: 0, name: "Tân binh quỹ đạo", mark: "01" },
    { at: 180, name: "Phi công tập sự", mark: "02" },
    { at: 450, name: "Hoa tiêu", mark: "03" },
    { at: 850, name: "Kỹ sư hệ thống", mark: "04" },
    { at: 1300, name: "Chỉ huy trạm", mark: "05" },
    { at: 1800, name: "Kiểm soát viên quỹ đạo", mark: "06" },
    { at: 2400, name: "Thuyền trưởng", mark: "07" },
    { at: 3000, name: "Thuyền trưởng huyền thoại", mark: "08" }
  ];

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function blank() {
    return {
      v: 1,
      labs: {},
      quiz: {},
      completed: [],
      mission: { tasks: [], done: false, css: null, finishedAt: null },
      play: { date: today(), count: 0, lastAt: 0 },
      startedAt: Date.now()
    };
  }

  var state = blank();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      state = Object.assign(blank(), parsed);
      state.labs = parsed.labs || {};
      state.quiz = parsed.quiz || {};
      state.completed = Array.isArray(parsed.completed) ? parsed.completed : [];
      state.mission = Object.assign({ tasks: [], done: false, css: null, finishedAt: null }, parsed.mission || {});
      state.play = Object.assign({ date: today(), count: 0, lastAt: 0 }, parsed.play || {});
    } catch (e) {
      state = blank();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* localStorage có thể bị chặn — chạy tiếp không lưu */
    }
    document.dispatchEvent(new CustomEvent("cs:progress"));
  }

  function chapterTitle(id) {
    var d = window.CS_DATA && window.CS_DATA.byId[id];
    return d ? d.title : "Trạm " + id;
  }

  function chapterSolvedLabs(ch) {
    if (!ch || !ch.labs) return 0;
    return ch.labs.reduce(function (n, lab) { return n + (state.labs[lab.id] ? 1 : 0); }, 0);
  }

  function quizPass(ch) {
    return (state.quiz[ch.id] || 0) >= passMark(ch);
  }

  function passMark(ch) {
    return Math.ceil((ch.quiz ? ch.quiz.length : 4) * 0.75);
  }

  function isComplete(id) {
    return state.completed.indexOf(Number(id)) !== -1;
  }

  function isLabSolved(id) {
    return !!state.labs[id];
  }

  function syncCompletion() {
    var fresh = [];
    var data = window.CS_DATA;
    if (!data) return fresh;
    data.chapters.forEach(function (ch) {
      if (isComplete(ch.id)) return;
      var labs = ch.labs || [];
      var allLabs = labs.length > 0 && labs.every(function (lab) { return !!state.labs[lab.id]; });
      var quizOk = (state.quiz[ch.id] || 0) >= passMark(ch);
      if (allLabs && quizOk) {
        state.completed.push(ch.id);
        fresh.push(ch.id);
      }
    });
    if (fresh.length) {
      save();
      document.dispatchEvent(new CustomEvent("cs:chapter-complete", { detail: { ids: fresh } }));
    }
    return fresh;
  }

  function markLab(id, value) {
    var was = !!state.labs[id];
    state.labs[id] = { sel: value, at: Date.now() };
    save();
    syncCompletion();
    return !was;
  }

  function setQuiz(chId, score) {
    var prev = state.quiz[chId] || 0;
    var wasPass = window.CS_DATA.byId[chId] ? prev >= passMark(window.CS_DATA.byId[chId]) : false;
    if (score > prev) {
      state.quiz[chId] = score;
      save();
      syncCompletion();
      return { improved: true, firstPass: !wasPass && window.CS_DATA.byId[chId] && score >= passMark(window.CS_DATA.byId[chId]) };
    }
    return { improved: false, firstPass: false };
  }

  function bestQuiz(chId) {
    return state.quiz[chId] || 0;
  }

  function countCompleted() {
    return state.completed.length;
  }

  function pct() {
    return Math.round((countCompleted() / 8) * 100);
  }

  function xp() {
    var total = 0;
    Object.keys(state.labs).forEach(function (k) {
      if (state.labs[k]) total += LAB_XP;
    });
    var data = window.CS_DATA;
    if (data) {
      data.chapters.forEach(function (ch) {
        if ((state.quiz[ch.id] || 0) >= passMark(ch)) total += QUIZ_XP;
      });
    }
    total += state.completed.length * CHAPTER_XP;
    total += (state.mission.tasks || []).length * TASK_XP;
    if (state.mission.done) total += MISSION_XP;
    total += (state.play && state.play.bonus ? state.play.bonus : 0);
    return total;
  }

  function rank() {
    var points = xp();
    var current = RANKS[0];
    var next = null;
    for (var i = 0; i < RANKS.length; i++) {
      if (points >= RANKS[i].at) current = RANKS[i];
      else { next = RANKS[i]; break; }
    }
    return {
      name: current.name,
      mark: current.mark,
      xp: points,
      next: next ? next.name : null,
      nextAt: next ? next.at : null,
      pct: next ? Math.min(100, Math.round(((points - current.at) / (next.at - current.at)) * 100)) : 100
    };
  }

  function unlocked(chId) {
    chId = Number(chId);
    if (chId === 1) return true;
    return isComplete(chId - 1);
  }

  function nextLessonId() {
    var data = window.CS_DATA;
    if (!data) return 1;
    var next = null;
    for (var i = 0; i < data.chapters.length; i++) {
      var ch = data.chapters[i];
      if (!isComplete(ch.id) && unlocked(ch.id)) { next = ch.id; break; }
    }
    if (next === null) {
      for (var j = 0; j < data.chapters.length; j++) {
        if (!isComplete(data.chapters[j].id)) { next = data.chapters[j].id; break; }
      }
    }
    return next || 8;
  }

  function missionUnlocked() {
    return countCompleted() >= 8;
  }

  function isTaskDone(id) {
    return (state.mission.tasks || []).indexOf(id) !== -1;
  }

  function setMissionTasks(ids) {
    var unique = {};
    (ids || []).forEach(function (id) { unique[id] = true; });
    state.mission.tasks = Object.keys(unique);
    save();
  }

  function missionDone() {
    return !!state.mission.done;
  }

  function finishMission() {
    if (!state.mission.done) {
      state.mission.done = true;
      state.mission.finishedAt = Date.now();
      save();
    }
  }

  function saveMissionCss(css) {
    state.mission.css = css;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }

  function addPlayXp() {
    var now = Date.now();
    if (now - (state.play.lastAt || 0) < 6000) return 0;
    if (state.play.date !== today()) {
      state.play = { date: today(), count: 0, lastAt: 0, bonus: state.play.bonus || 0 };
    }
    if ((state.play.count || 0) >= PLAY_DAILY_CAP) {
      state.play.lastAt = now;
      save();
      return 0;
    }
    state.play.count = (state.play.count || 0) + 1;
    state.play.lastAt = now;
    state.play.bonus = (state.play.bonus || 0) + PLAY_XP;
    save();
    return PLAY_XP;
  }

  function reset() {
    state = blank();
    save();
  }

  load();

  window.CS = window.CS || {};
  window.CS.store = {
    KEY: KEY,
    LAB_XP: LAB_XP,
    QUIZ_XP: QUIZ_XP,
    CHAPTER_XP: CHAPTER_XP,
    TASK_XP: TASK_XP,
    MISSION_XP: MISSION_XP,
    state: state,
    chapters: null,
    passMark: passMark,
    isComplete: isComplete,
    isLabSolved: isLabSolved,
    solvedLabs: chapterSolvedLabs,
    quizPass: quizPass,
    bestQuiz: bestQuiz,
    markLab: markLab,
    setQuiz: setQuiz,
    pct: pct,
    xp: xp,
    rank: rank,
    unlocked: unlocked,
    nextLessonId: nextLessonId,
    missionUnlocked: missionUnlocked,
    isTaskDone: isTaskDone,
    setMissionTasks: setMissionTasks,
    missionDone: missionDone,
    finishMission: finishMission,
    saveMissionCss: saveMissionCss,
    addPlayXp: addPlayXp,
    reset: reset,
    save: save,
    syncCompletion: syncCompletion,
    chapterTitle: chapterTitle
  };
})();
