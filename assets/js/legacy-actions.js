(function () {
  "use strict";
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-ft-click]");
    if (!button) return;
    var action = button.getAttribute("data-ft-click");
    if (typeof window[action] === "function") window[action]();
  });
})();
