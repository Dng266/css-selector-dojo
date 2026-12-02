/* ==========================================================================
   COSMOS.CSS — specificity scanner (chapter 7)
   ========================================================================== */

(function () {
  "use strict";

  var CS = window.CS;

  function init() {
    var tool = document.getElementById("specTool");
    if (!tool) return;
    var input = document.getElementById("specInput");
    var outA = document.querySelector("#specA b");
    var outB = document.querySelector("#specB b");
    var outC = document.querySelector("#specC b");
    var barA = document.getElementById("specBarA");
    var barB = document.getElementById("specBarB");
    var barC = document.getElementById("specBarC");
    var err = document.getElementById("specError");

    function update() {
      var value = input.value.trim();
      var valid = value && CS.css.isValid(value);
      tool.querySelector(".spec-output").style.opacity = valid ? "1" : ".35";
      err.classList.toggle("show", !valid && value.length > 0);

      var spec = valid ? CS.css.maxSpec(value) : { a: 0, b: 0, c: 0 };
      outA.textContent = spec.a;
      outB.textContent = spec.b;
      outC.textContent = spec.c;

      barA.style.width = spec.a ? "100%" : "0%";
      barB.style.width = Math.min(100, spec.b * 16) + "%";
      barC.style.width = Math.min(100, spec.c * 16) + "%";

      tool.dataset.value = spec.a + "," + spec.b + "," + spec.c;
    }

    input.addEventListener("input", update);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); update(); }
    });
    tool.querySelectorAll("[data-spec]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        input.value = btn.getAttribute("data-spec");
        update();
        input.focus();
      });
    });
    update();
  }

  CS.spec = { init: init };
})();
