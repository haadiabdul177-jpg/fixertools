/* FixerTools Adsterra Native Banner placement. Legal pages are intentionally excluded. */
(function () {
  "use strict";
  if (window.__fixerToolsNativeBannerLoaded) return;
  window.__fixerToolsNativeBannerLoaded = true;

  function addBanner() {
    var path = (location.pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
    /* Homepage is intentionally ad-free; keep both formats on other eligible pages. */
    if (path === "/" || (document.body && document.body.getAttribute("data-page") === "index")) return;
    if (/\/(about|contact|privacy-policy|terms-and-conditions|disclaimer|cookie-policy)(\.html)?$/.test(path)) return;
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

    /* 300x250 display banner: exclude About, Contact and all legal pages. */
    if (!/\/(about|contact)(\.html)?$/.test(path)) {
      var displaySlot = document.createElement("div");
      displaySlot.className = "ft-display-ad";
      displaySlot.setAttribute("aria-label", "Advertisement");
      displaySlot.style.cssText = "box-sizing:border-box;width:100%;max-width:300px;min-height:250px;margin:20px auto;text-align:center;clear:both;overflow:hidden;";
      var displayLabel = document.createElement("div");
      displayLabel.textContent = "Advertisement";
      displayLabel.style.cssText = "font:11px/1.4 Arial,sans-serif;color:#8993a3;letter-spacing:.04em;margin:0 0 6px;";
      displaySlot.appendChild(displayLabel);
      var displayContainer = document.createElement("div");
      displayContainer.id = "container-fbc4429bba4bd70cccf2564621e7f0ae";
      displayContainer.style.cssText = "width:300px;height:250px;max-width:100%;margin:0 auto;";
      displaySlot.appendChild(displayContainer);
      if (slot.parentNode) slot.parentNode.insertBefore(displaySlot, slot.nextSibling);
      else main.appendChild(displaySlot);

      /* Set the Adsterra options directly; injected inline script tags are blocked by CSP. */
      window.atOptions = {
        key: "fbc4429bba4bd70cccf2564621e7f0ae",
        format: "iframe",
        height: 250,
        width: 300,
        params: {}
      };
      var displayScript = document.createElement("script");
      displayScript.async = true;
      displayScript.setAttribute("data-cfasync", "false");
      displayScript.src = "https://bauval.org/22/fbc4429bba4bd70cccf2564621e7f0ae";
      displayContainer.appendChild(displayScript);
    }

    var adScript = document.createElement("script");
    adScript.async = true;
    adScript.setAttribute("fetchpriority", "low");
    adScript.setAttribute("data-cfasync", "false");
    adScript.src = "https://bauval.org/21/9171ce8a89d0052c8c4c74f63ee9eec5";
    container.parentNode.insertBefore(adScript, container.nextSibling);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addBanner, {once:true});
  else addBanner();
})();
