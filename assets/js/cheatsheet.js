/* ==========================================================================
   COSMOS.CSS — cheat sheet
   Bảng tra selector có tìm kiếm, lọc nhóm, copy và mở sân chơi.
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;
  var U = CS.ui;
  var data = window.CS_DATA;
  var body = document.getElementById("chartBody");
  var empty = document.getElementById("chartEmpty");
  var search = document.getElementById("chartSearch");
  var filters = document.getElementById("chartFilters");
  var countEl = document.getElementById("chartCount");
  if (!body) return;

  var total = 0;
  data.refs.forEach(function (g) { total += g.items.length; });
  var totalEl = document.getElementById("chartTotal");
  if (totalEl) totalEl.textContent = total;

  var activeGroup = "all";
  var query = "";

  function plain(html) {
    return String(html || "").replace(/<[^>]*>/g, " ");
  }

  /* filters */
  var chips = [{ id: "all", label: "TẤT CẢ" }].concat(
    data.refs.map(function (g) { return { id: g.id, label: g.group.toUpperCase() }; })
  );
  filters.innerHTML = chips
    .map(function (c) {
      return '<button type="button" class="filter-chip' + (c.id === "all" ? " active" : "") + '" data-group="' + c.id + '">' + c.label + "</button>";
    })
    .join("");

  filters.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-chip");
    if (!btn) return;
    activeGroup = btn.getAttribute("data-group");
    filters.querySelectorAll(".filter-chip").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    render();
  });

  /* rows */
  var groupsHTML = data.refs
    .map(function (g) {
      var rows = g.items
        .map(function (item) {
          var searchText = (item.syntax + " " + item.name + " " + plain(item.desc)).toLowerCase();
          return (
            '<div class="ref-row" data-group="' + g.id + '" data-search="' + U.esc(searchText) + '">' +
            '<code class="ref-example">' + U.esc(item.syntax) + "</code>" +
            '<div class="ref-desc"><b>' + item.name + "</b> — " + item.desc + "</div>" +
            '<div class="ref-actions"><button type="button" data-copy="' + U.esc(item.syntax) + '">COPY</button>' +
            '<button type="button" data-try="' + U.esc(item.syntax) + '">THỬ</button></div></div>'
          );
        })
        .join("");
      return (
        '<section class="chart-group" data-group="' + g.id + '">' +
        '<div class="chart-group-head"><h2>' + g.group + '</h2><span>' + g.items.length + " MẪU</span></div>" +
        '<div class="ref-list">' + rows + "</div></section>"
      );
    })
    .join("");

  body.innerHTML = groupsHTML;

  function render() {
    var visible = 0;
    body.querySelectorAll(".chart-group").forEach(function (group) {
      var gid = group.getAttribute("data-group");
      var groupVisible = activeGroup === "all" || activeGroup === gid;
      var rows = group.querySelectorAll(".ref-row");
      var shownHere = 0;
      rows.forEach(function (row) {
        var textOk = !query || row.getAttribute("data-search").indexOf(query) !== -1;
        var show = groupVisible && textOk;
        row.style.display = show ? "" : "none";
        if (show) { shownHere++; visible++; }
      });
      group.style.display = shownHere ? "" : "none";
    });
    empty.classList.toggle("show", visible === 0);
    if (countEl) countEl.textContent = visible + " / " + total + " MỤC";
  }

  search.addEventListener("input", function () {
    query = search.value.trim().toLowerCase();
    render();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== search && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      search.focus();
    }
    if (e.key === "Escape" && document.activeElement === search) {
      search.value = "";
      query = "";
      render();
      search.blur();
    }
  });

  body.addEventListener("click", function (e) {
    var copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      U.copy(copyBtn.getAttribute("data-copy"));
      copyBtn.textContent = "ĐÃ COPY";
      setTimeout(function () { copyBtn.textContent = "COPY"; }, 1500);
      return;
    }
    var tryBtn = e.target.closest("[data-try]");
    if (tryBtn) {
      window.location.href = "playground.html?q=" + encodeURIComponent(tryBtn.getAttribute("data-try"));
    }
  });

  render();
})();
