/*!
 * FixerTools — "Explore More Tools" generator
 * ---------------------------------------------------------------------
 * Runs on every individual tool page. It reads the central database in
 * /tools-data.js (window.FIXERTOOLS) and fills <div id="related-tools"></div>
 * with links to other tools. Nothing here needs editing when you add a tool:
 * add the tool to tools-data.js and every tool page picks it up.
 *
 * Rules
 *  - relatedTools ids of the current tool come first (in the order listed).
 *  - Then other tools from the same category.
 *  - Then tools from other categories, so the section is never nearly empty.
 *  - The current page, duplicates, inactive tools and incomplete entries
 *    are never shown.
 *  - Optional: <div id="related-tools" data-limit="8"></div> changes how many
 *    links are shown (default: 8, allowed 1-12).
 *
 * It also adds BreadcrumbList structured data when the page does not already
 * have one. If the page has a visible breadcrumb trail (.crumbs), the
 * structured data copies that trail so the two always agree.
 *
 * Plain JavaScript, no libraries. Content is built with createElement and
 * textContent only (no innerHTML). If anything is missing the script does
 * nothing and the page works exactly as before.
 */
(function () {
  "use strict";

  var DEFAULT_LIMIT = 8;
  var MAX_LIMIT = 12;

  /* ---------- helpers ---------- */

  function normPath(p) {
    p = String(p || "/").split("#")[0].split("?")[0];
    p = p.replace(/\/index\.html?$/i, "/");
    p = p.replace(/\.html?$/i, "");
    if (p.length > 1) p = p.replace(/\/+$/, "");
    /* Normalise "./" prefix so relative and absolute paths match. */
    if (p.charAt(0) === "." && p.charAt(1) === "/") p = p.slice(2);
    return p.toLowerCase() || "/";
  }

  function isText(v) {
    return typeof v === "string" && v.trim() !== "";
  }

  /* Only complete, live tools with a site-relative URL are usable. */
  function usableTools(data) {
    if (!data || !Array.isArray(data.tools)) return [];
    var ids = {};
    var out = [];
    data.tools.forEach(function (t) {
      if (!t || t.status !== "active") return;
      if (!isText(t.id) || !isText(t.name) || !isText(t.url)) return;
      if (t.url.charAt(0) !== "/" && t.url.charAt(0) !== ".") return;
      if (ids[t.id]) return; /* duplicate id: keep the first */
      ids[t.id] = true;
      out.push(t);
    });
    return out;
  }

  function canonicalUrl() {
    var link = document.querySelector('link[rel="canonical"]');
    if (!link) return null;
    try {
      return new URL(link.getAttribute("href"), location.href);
    } catch (e) {
      return null;
    }
  }

  /* Which database entry is this page? URL first, then canonical, then body[data-page]. */
  function findCurrent(tools) {
    var here = normPath(location.pathname);
    var i;
    for (i = 0; i < tools.length; i++) {
      if (normPath(tools[i].url) === here) return tools[i];
    }
    var canon = canonicalUrl();
    if (canon) {
      var cp = normPath(canon.pathname);
      for (i = 0; i < tools.length; i++) {
        if (normPath(tools[i].url) === cp) return tools[i];
      }
    }
    var page = document.body && document.body.getAttribute("data-page");
    if (page) {
      for (i = 0; i < tools.length; i++) {
        if (tools[i].id === page) return tools[i];
      }
    }
    return null;
  }

  /* ---------- choosing the links ---------- */

  function pickRelated(current, tools, limit) {
    var byId = {};
    tools.forEach(function (t) { byId[t.id] = t; });

    var hereUrl = normPath(location.pathname);
    var seenIds = {};
    var seenUrls = {};
    var out = [];

    if (current) {
      seenIds[current.id] = true;
      seenUrls[normPath(current.url)] = true;
    }
    seenUrls[hereUrl] = true;

    function add(t) {
      if (!t || out.length >= limit) return;
      var u = normPath(t.url);
      if (seenIds[t.id] || seenUrls[u]) return;
      seenIds[t.id] = true;
      seenUrls[u] = true;
      out.push(t);
    }

    if (current && Array.isArray(current.relatedTools)) {
      current.relatedTools.forEach(function (id) { add(byId[id]); });
    }
    if (current) {
      tools.forEach(function (t) { if (t.category === current.category) add(t); });
    }
    tools.forEach(add);
    return out;
  }

  /* ---------- rendering ---------- */

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function render(box, list) {
    var nav = el("nav", "ft-related");
    nav.setAttribute("aria-labelledby", "ft-related-title");

    var h = el("h2", "ft-related__title", "Explore More Tools");
    h.id = "ft-related-title";
    nav.appendChild(h);

    var ul = el("ul", "ft-related__list");
    list.forEach(function (t) {
      var li = el("li", "ft-related__item");
      var a = el("a", "ft-related__link");
      a.href = t.url;

      if (isText(t.icon)) {
        var ic = el("span", "ft-related__icon", t.icon);
        ic.setAttribute("aria-hidden", "true");
        a.appendChild(ic);
      }
      var txt = el("span", "ft-related__text");
      txt.appendChild(el("span", "ft-related__name", t.name));
      if (isText(t.description)) txt.appendChild(el("span", "ft-related__desc", t.description));
      a.appendChild(txt);

      li.appendChild(a);
      ul.appendChild(li);
    });
    nav.appendChild(ul);

    var all = el("p", "ft-related__all");
    var allLink = el("a", "ft-related__alllink", "Browse all tools");
    allLink.href = "/#tools";
    all.appendChild(allLink);
    nav.appendChild(all);

    box.textContent = "";
    box.appendChild(nav);
    box.setAttribute("data-ft-rendered", "true");
  }

  /* ---------- BreadcrumbList structured data ---------- */

  function hasBreadcrumbData() {
    var s = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < s.length; i++) {
      if (s[i].id === "ft-breadcrumb-ld" || /"BreadcrumbList"/.test(s[i].textContent || "")) return true;
    }
    return false;
  }

  function addBreadcrumbData(current) {
    if (!current || hasBreadcrumbData()) return;

    var canon = canonicalUrl();
    var origin = canon ? canon.origin : location.origin;
    var pageUrl = canon ? canon.href : origin + current.url;
    var items = [];

    var trail = document.querySelector('.crumbs, nav[aria-label="Breadcrumb"]');
    if (trail) {
      var kids = trail.children;
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        var label = (k.textContent || "").trim();
        if (!label) continue;
        if (k.tagName === "A" && k.getAttribute("href")) {
          try {
            items.push({ name: label, item: new URL(k.getAttribute("href"), origin + "/").href });
          } catch (e) { /* skip bad href */ }
        } else if (k.tagName === "B" || k.tagName === "SPAN" || k.tagName === "STRONG") {
          items.push({ name: label, item: pageUrl });
        }
      }
    }

    /* No usable visible trail: use the database hierarchy. */
    if (items.length < 2 || items[items.length - 1].item !== pageUrl) {
      items = [
        { name: "Home", item: origin + "/" },
        { name: current.category, item: origin + "/#tools" },
        { name: current.name, item: pageUrl }
      ];
    }

    var data = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": items.map(function (it, idx) {
        return { "@type": "ListItem", "position": idx + 1, "name": it.name, "item": it.item };
      })
    };

    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "ft-breadcrumb-ld";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }


  /* ---------- tool FAQ + shared polish stylesheet ---------- */
  var TOOL_FAQS = {"age-difference-calculator":[["How is the age difference calculated?","The calculator compares the two dates and reports the elapsed difference in years, months and days. The result is based on calendar dates, not an estimate in decimal years."],["Can I compare two people’s birthdays?","Yes. Enter each person’s date of birth in the two date fields to see the time between them."],["Does the order of the dates matter?","No. The calculator should show the elapsed difference regardless of which date is entered first."]],"percentage-calculator":[["How do I calculate a percentage of a number?","Divide the percentage by 100, then multiply by the number. For example, 20% of 150 is 30."],["How do I find what percentage one number is of another?","Divide the part by the total and multiply the result by 100. Make sure the total is not zero."],["Can I calculate percentage increase or decrease?","Use the percentage change calculation: (new value − original value) ÷ original value × 100. A positive result is an increase; a negative result is a decrease."]],"discount-calculator":[["How do I calculate a sale price after a discount?","Multiply the original price by the discount percentage divided by 100, then subtract that discount amount from the original price."],["Can I find the discount amount as well as the final price?","Yes. The result shows the amount saved and the price after the discount, based on the values entered."],["Does the calculator work with decimal prices or percentages?","Yes. You can enter decimal values where needed; use a non-negative original price and a discount between 0% and 100%."]],"tip-calculator":[["How is the tip amount calculated?","The tip is the bill amount multiplied by the tip percentage divided by 100. The total is the bill plus the tip."],["Can I split the bill between several people?","Yes. Enter the number of people to divide the combined bill and tip into equal shares."],["Can I use the calculator without adding a tip?","Yes. Enter 0% as the tip percentage to calculate the bill total without an additional tip."]],"time-calculator":[["Can I add hours, minutes and seconds?","Yes. Enter the time values and choose the add operation to combine the durations."],["Can I subtract one duration from another?","Yes. Choose subtract and enter the two durations. The result is shown as a time duration."],["Does the calculator support durations longer than 24 hours?","Durations can exceed one day; the result is a duration rather than a clock time, so hours can continue past 24."]],"bmi-calculator":[["What does BMI measure?","Body mass index is a screening measure calculated from weight and height. It does not directly measure body fat or diagnose a health condition."],["Can I use pounds and feet instead of kilograms and centimetres?","Use the unit options provided by the calculator and enter height and weight in the selected units."],["Is BMI suitable for everyone?","BMI has limitations and may not be appropriate for children, pregnancy, some athletes or every body type. Discuss personal interpretation with a qualified health professional."]],"days-between-dates":[["Does the day count include the start date?","The displayed difference is the elapsed number of days between the two dates. If you need to count both endpoints, add one day to the elapsed difference."],["Can I calculate days between dates in different years?","Yes. Enter the start and end dates, including their years, to calculate the calendar-day difference."],["Does the calculation account for leap years?","Yes. Calendar date arithmetic includes 29 February in leap years."]],"percentage-increase-calculator":[["What is the percentage change formula?","Subtract the original value from the new value, divide by the original value, then multiply by 100."],["How can I tell whether a value increased or decreased?","A positive percentage means the new value is higher. A negative percentage means it is lower; zero means there was no change."],["What if the original value is zero?","Percentage change from a zero starting value is undefined because division by zero is not possible."]],"word-counter":[["What counts as a word?","Words are generally counted as groups of text separated by whitespace. Hyphenated terms and contractions may be treated according to the counter’s tokenisation rules."],["Does the word counter count characters too?","Yes. It reports character totals, including or excluding spaces where that option is available."],["Is my text uploaded?","The counter processes the text in your browser. Do not enter confidential information into any online tool unless you are comfortable with its privacy terms."]],"text-reverser":[["What does the text reverser do?","It reverses the order of the characters in the text you enter, producing the text in the opposite sequence."],["Does it preserve spaces and punctuation?","Yes. Spaces, punctuation and other characters are reversed along with the rest of the text."],["Can I reverse a sentence or multiple lines?","Yes. Paste a sentence or multi-line text into the input area and run the reverse action."]],"remove-extra-spaces":[["What spaces does this tool remove?","It is designed to clean repeated whitespace, such as multiple spaces between words. Review the output if line breaks or tabs are important to your text."],["Will it remove all spaces between words?","A space-cleaning operation should keep the separation between words while removing unnecessary repeated whitespace."],["Can I clean a large block of text?","Yes. Paste your text into the input area; for very large documents, work in manageable sections and review the result before using it."]],"duplicate-text-remover":[["How are duplicate lines identified?","The tool compares lines of text and keeps one occurrence of each matching line. The case-sensitivity option changes whether uppercase and lowercase variants are treated as the same."],["Does the order of unique lines stay the same?","The intended output keeps the first occurrence of each line in its original order."],["Can blank lines be removed too?","Blank-line handling depends on the input and the tool’s current settings. Review the result area before copying the cleaned text."]],"word-character-counter":[["What is the difference between words and characters?","Words are text units separated by whitespace, while characters count individual letters, digits, punctuation and spaces depending on the selected setting."],["Why do character counts change when spaces are excluded?","Spaces are characters too. Turning off the include-spaces option removes whitespace from the character total."],["Can I use it to check a writing limit?","Yes. Compare the displayed word and character totals with the limit for your assignment, post or form. Different platforms may count text slightly differently."]],"case-converter":[["Which text cases can I convert to?","Common options include uppercase, lowercase, title case and programming-friendly formats where available."],["Does converting case change the meaning of my text?","It changes letter capitalisation, not the underlying words. Review names, acronyms and language-specific characters after conversion."],["Can I convert a whole paragraph at once?","Yes. Paste the paragraph into the text area and choose the desired case format."]],"volume-converter":[["Which volume units can I convert?","The converter includes common metric and customary units. Select the source and target units shown in the tool."],["Are US and imperial gallons the same?","No. US liquid gallons and imperial gallons have different volumes, so choose the correct unit for your measurement."],["How accurate are the conversion results?","Results are calculated using standard unit conversion factors and displayed with a practical level of precision."]],"loan-emi-calculator":[["What does EMI mean?","EMI means equated monthly instalment: a regular payment toward a loan that includes principal and interest."],["Does the EMI include fees or insurance?","The estimate is based on the principal, interest rate and loan term entered. Extra fees, insurance and variable-rate changes may not be included."],["Why does a longer loan term usually reduce the monthly EMI?","The principal is spread across more monthly payments. However, a longer term can increase the total interest paid."]],"gst-calculator":[["How do I add GST to a price?","Multiply the pre-tax price by the GST rate divided by 100 to find the tax, then add the tax to the original price."],["How do I remove GST from a tax-inclusive price?","Divide the inclusive price by 1 plus the GST rate expressed as a decimal to find the pre-tax amount."],["Can I choose the GST rate?","Enter the rate applicable to your transaction. Tax rules and rates vary by country and product, so verify the correct rate for your situation."]],"password-generator":[["How should I use a generated password?","Copy it into a trusted password manager and use a unique password for each account. Never share it with anyone."],["Is a longer password generally stronger?","A longer, randomly generated password is generally harder to guess. Use the length and character options supported by the generator."],["Are generated passwords stored?","This page is designed to generate passwords in your browser. Avoid saving passwords in shared devices or untrusted notes."]],"qr-code-generator":[["What can I put into a QR code?","You can encode text or a website link supported by the generator. Check the content carefully before creating the code."],["Will the QR code expire?","A QR code created from static text or a URL does not normally expire. The destination website can still change or become unavailable."],["Can I download and print the QR code?","Use the download option provided by the tool, then test-scan the saved image before printing or sharing it."]],"json-formatter":[["What does a JSON formatter do?","It parses JSON and displays it with consistent indentation to make nested objects and arrays easier to read."],["Why does my JSON show an error?","JSON requires double-quoted property names and strings, valid commas, and matching brackets. The error message can help locate invalid syntax."],["What is the difference between formatting and minifying?","Formatting adds whitespace and indentation for readability. Minifying removes unnecessary whitespace to reduce the text size."]],"image-compressor":[["Will compressing an image reduce its quality?","It can. The amount of visible change depends on the format, compression setting and source image. Compare the preview before downloading."],["Which image formats can I use?","Supported formats depend on the browser and tool interface. Check the file picker and output details for the available formats."],["Are my images uploaded?","The compressor is intended to process images in your browser. Check the page’s current privacy notice and avoid using sensitive images on shared devices."]],"youtube-thumbnail-downloader":[["How do I find a YouTube thumbnail?","Paste a valid YouTube video URL or video ID into the tool. It uses the video identifier to display available thumbnail images."],["Can every video provide the highest-resolution thumbnail?","No. Some videos do not have every thumbnail size available, so the highest-resolution option may be missing."],["Can I use a downloaded thumbnail anywhere?","Only use thumbnails when you have the rights or permission needed. Respect the creator’s copyright and platform terms."]],"pdf-compressor":[["How does PDF compression work?","Compression can reduce embedded image and document data, depending on the PDF contents and the available compression settings."],["Will the compressed PDF always be smaller?","Not necessarily. Already-optimised or mostly text-based PDFs may see little reduction, and some files may not compress further."],["Are my PDF files uploaded?","The tool is intended to process files in your browser. For sensitive documents, confirm the page’s privacy behaviour and use a trusted device."]]};
  function addToolFaq(current) {
    if (!current || !TOOL_FAQS[current.id]) return;
    var main = document.getElementById("main-content");
    if (!main) return;
    var hasFaq = main.querySelector(".faq, .seo-faq, .ft-faq-list, .ft-faq-section, [data-faq]");
    if (!hasFaq) {
      var headings = main.querySelectorAll("h2,h3");
      for (var i = 0; i < headings.length; i++) {
        if (/frequently asked questions|common questions|^faqs?$|^questions$/i.test((headings[i].textContent || "").trim())) { hasFaq = headings[i]; break; }
      }
    }
    if (hasFaq) return;
    var section = el("section", "ft-faq-section");
    section.setAttribute("aria-labelledby", "ft-faq-title");
    var heading = el("h2", "", "Frequently Asked Questions");
    heading.id = "ft-faq-title";
    section.appendChild(heading);
    section.appendChild(el("p", "ft-faq-intro", "Helpful answers about " + current.name + "."));
    var list = el("div", "ft-faq-list");
    list.setAttribute("id", "ft-faq-list");
    TOOL_FAQS[current.id].forEach(function (item) {
      var details = el("details", "ft-faq-item");
      var summary = el("summary", "", item[0]);
      var answer = el("p", "", item[1]);
      details.appendChild(summary); details.appendChild(answer); list.appendChild(details);
    });
    section.appendChild(list);
    var related = document.getElementById("related-tools");
    var relatedSection = related && related.closest("section");
    if (relatedSection && relatedSection.parentNode) relatedSection.parentNode.insertBefore(section, relatedSection);
    else main.appendChild(section);
    var existing = document.querySelectorAll('script[type="application/ld+json"]');
    var hasFaqSchema = false;
    for (var j = 0; j < existing.length; j++) if (/"FAQPage"/.test(existing[j].textContent || "")) hasFaqSchema = true;
    if (!hasFaqSchema) {
      var schema = { "@context":"https://schema.org", "@type":"FAQPage", "mainEntity":TOOL_FAQS[current.id].map(function(item) {
        return { "@type":"Question", "name":item[0], "acceptedAnswer":{"@type":"Answer","text":item[1]} };
      })};
      var script = document.createElement("script");
      script.type = "application/ld+json"; script.textContent = JSON.stringify(schema); document.head.appendChild(script);
    }
  }
  function addPolishStyles() {
    if (document.querySelector('link[data-ft-polish="true"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet"; link.href = "/tool-polish.css?v=20261212b";
    link.setAttribute("data-ft-polish", "true"); document.head.appendChild(link);
  }

  /* ---------- start ---------- */

  function init() {
    addPolishStyles();
    var tools = usableTools(window.FIXERTOOLS);

    /* ---------- Related-links rendering (conditional) ---------- */
    var box = document.getElementById("related-tools");
    if (box && box.getAttribute("data-ft-rendered") !== "true" && tools.length) {
      var current = findCurrent(tools);

      /* If static related links already exist in the HTML, skip JS injection
         of related links only. Breadcrumb JSON-LD is still added below. */
      if (!box.querySelector("a[href]")) {
        var limit = parseInt(box.getAttribute("data-limit"), 10);
        if (!(limit >= 1)) limit = DEFAULT_LIMIT;
        if (limit > MAX_LIMIT) limit = MAX_LIMIT;

        var list = pickRelated(current, tools, limit);
        if (list.length) {
          render(box, list);
        }
      }
    }

    /* ---------- BreadcrumbList structured data (runs independently) ---------- */
    if (tools.length) {
      var current = findCurrent(tools);
      addBreadcrumbData(current);
      addToolFaq(current);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* Load one Adsterra Popunder on each tool page. Homepage and static pages do not load tools.js. */
(function(){
  if (window.__fixerToolsPopunderLoader) return;
  window.__fixerToolsPopunderLoader = true;
  var script = document.createElement("script");
  script.setAttribute("data-cfasync", "false");
  script.src = "https://abscloud.org/1/a580bd7e895a0c8e831f2c818015f199";
  document.head.appendChild(script);
})();

/* Load the shared Adsterra Native Banner on this non-legal page. */
(function(){
  if (window.__fixerToolsNativeBannerLoader) return;
  window.__fixerToolsNativeBannerLoader = true;
  var load = function(){
    if (document.querySelector(".ft-native-ad")) return;
    var script = document.createElement("script");
    script.src = "/assets/js/native-banner.js?v=20261219native2";
    script.async = true;
    document.head.appendChild(script);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load, {once:true});
  else load();
})();

/* Load Adsterra Social Bar at the end of the page body. */
(function(){
  if (window.__fixerToolsSocialBarLoader) return;
  window.__fixerToolsSocialBarLoader = true;
  var load = function(){
    if (document.querySelector('script[src="https://bauval.org/14/aab1a3cf789fd215a772fd0605ecce65"]')) return;
    var script = document.createElement("script");
    script.setAttribute("data-cfasync", "false");
    script.src = "https://bauval.org/14/aab1a3cf789fd215a772fd0605ecce65";
    document.body.appendChild(script);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load, {once:true});
  else load();
})();
