/*!
 * FixerTools — central Adsterra ad loader
 * Applies to the homepage and tool pages only.
 * Legal/info pages and the 404 page are intentionally excluded.
 */
(function () {
  "use strict";

  if (window.__fixertoolsAdsterraLoaded) return;

  var path = (location.pathname || "/").replace(/\/index\.html?$/i, "/").replace(/\.html?$/i, "").replace(/\/+$/, "") || "/";
  if (/^\/(?:about|contact|disclaimer|privacy-policy|cookie-policy|terms-and-conditions|404|image-to-text)(?:\.html)?$/i.test(path)) return;

  window.__fixertoolsAdsterraLoaded = true;

  var style = document.createElement("style");
  style.textContent =
    ".ft-adsterra-units{width:calc(100% - 32px);max-width:1160px;margin:28px auto 36px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:20px}" +
    ".ft-adsterra-slot{display:flex;align-items:center;justify-content:center;min-width:0;max-width:100%;overflow:hidden}" +
    ".ft-adsterra-banner{width:300px;min-height:250px;max-width:100%}" +
    ".ft-adsterra-native{width:100%;min-height:90px;flex:1 1 100%}" +
    "@media(max-width:640px){.ft-adsterra-units{width:100%;padding:0 12px;box-sizing:border-box;gap:16px}.ft-adsterra-native{min-height:90px}}";
  (document.head || document.documentElement).appendChild(style);

  var footer = document.querySelector("footer");
  var wrapper = document.createElement("div");
  wrapper.className = "ft-adsterra-units";
  wrapper.id = "ft-adsterra-units";
  wrapper.setAttribute("aria-label", "Advertisements");

  var banner = document.createElement("div");
  banner.className = "ft-adsterra-slot ft-adsterra-banner";
  banner.id = "ft-adsterra-banner";
  wrapper.appendChild(banner);

  var nativeSlot = document.createElement("div");
  nativeSlot.className = "ft-adsterra-slot ft-adsterra-native";
  wrapper.appendChild(nativeSlot);

  if (footer && footer.parentNode) {
    footer.parentNode.insertBefore(wrapper, footer);
  } else {
    document.body.appendChild(wrapper);
  }

  /* Banner 300x250: define options before loading the provider script. */
  window.atOptions = {
    key: "fbc4429bba4bd70cccf2564621e7f0ae",
    format: "iframe",
    height: 250,
    width: 300,
    params: {}
  };
  var bannerScript = document.createElement("script");
  bannerScript.setAttribute("data-cfasync", "false");
  bannerScript.async = false;
  bannerScript.src = "https://bauval.org/22/fbc4429bba4bd70cccf2564621e7f0ae";
  banner.appendChild(bannerScript);

  /* Native / in-page unit. Create its target before loading the provider script. */
  var nativeContainer = document.createElement("div");
  nativeContainer.id = "container-9171ce8a89d0052c8c4c74f63ee9eec5";
  nativeSlot.appendChild(nativeContainer);

  var nativeScript = document.createElement("script");
  nativeScript.async = true;
  nativeScript.setAttribute("fetchpriority", "high");
  nativeScript.setAttribute("data-cfasync", "false");
  nativeScript.src = "https://bauval.org/21/9171ce8a89d0052c8c4c74f63ee9eec5";
  nativeSlot.appendChild(nativeScript);

  /* Social Bar: provider-controlled floating unit. */
  var socialScript = document.createElement("script");
  socialScript.setAttribute("data-cfasync", "false");
  socialScript.src = "https://bauval.org/14/aab1a3cf789fd215a772fd0605ecce65";
  socialScript.async = false;
  /* Adsterra requires the Social Bar snippet immediately before </body>. */
  (document.body || document.documentElement).appendChild(socialScript);
})();
