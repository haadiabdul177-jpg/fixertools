/* FixerTools Adsterra Native Banner placement. Legal pages are intentionally excluded. */
(function () {
  "use strict";
  if (window.__fixerToolsNativeBannerLoaded) return;
  window.__fixerToolsNativeBannerLoaded = true;

  function addBanner() {
    var path = (location.pathname || "/").toLowerCase().replace(/\\/+$/, "") || "/";
    if (/\/(privacy-policy|terms-and-conditions|disclaimer|cookie-policy)(\.html)?$/.test(path)) return;
    if (document.getElementById("container-9171ce8a89d0052c8c4c74f63ee9eec5")) return;

    var slot = document.createElement("div");
    slot.className = "ft-native-ad";
    slot.setAttribute("aria-label", "Advertisement");
    slot.style.cssText = "box-sizing:border-box;width:calc(100% - 32px);max-width:1100px;margin:24px auto;text-align:center;clear:both;overflow:hidden;";
    var label = document.createElement("div");
    label.textContent = "Advertisement";
    label.style.cssText = "font:11px/1.4 Arial,sans-serif;color:#8993a3;letter-spacing:.04em;margin:0 0 6px;";
    var container = document.createElement("div");
    container.id = "container-9171ce8a89d0052c8c4c74f63ee9eec5";
    container.style.cssText = "width:100%;min-width:0;";
    slot.appendChild(label);
    slot.appendChild(container);

    var main = document.querySelector("main");
    if (!main) return;
    var page = document.body && document.body.getAttribute("data-page");

    if (page === "index" || path === "/") {
      var picks = document.querySelector(".quick-picks-section");
      if (picks && picks.parentNode) picks.parentNode.insertBefore(slot, picks.nextSibling);
      else main.insertBefore(slot, main.firstChild);
    } else {
      var faq = Array.prototype.find.call(main.querySelectorAll("section"), function (section) {
        var heading = section.querySelector("h2,h3");
        return heading && /common questions|frequently asked|\bfaq\b/i.test(heading.textContent || "");
      });
      var related = main.querySelector("#related-tools");
      if (faq) main.insertBefore(slot, faq);
      else if (related) main.insertBefore(slot, related);
      else {
        var firstSection = main.querySelector(":scope > section");
        if (firstSection && firstSection.parentNode) firstSection.parentNode.insertBefore(slot, firstSection.nextSibling);
        else main.appendChild(slot);
      }
    }

    var adScript = document.createElement("script");
    adScript.async = true;
    adScript.setAttribute("fetchpriority", "high");
    adScript.setAttribute("data-cfasync", "false");
    adScript.src = "https://bauval.org/21/9171ce8a89d0052c8c4c74f63ee9eec5";
    container.parentNode.insertBefore(adScript, container.nextSibling);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addBanner, {once:true});
  else addBanner();
})();
