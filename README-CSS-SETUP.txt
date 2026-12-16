FixerTools — CSS architecture
============================

MASTER TOOL STYLESHEET
- Every tool page loads only /tool-standard.css.
- tool-standard.css now contains the original CSS in this cascade order:
  1. tool-layouts.css
  2. style.css (shared theme and site components used by tools)
  3. the original tool-standard.css rules
  4. bmi-tool-template.css
  5. assets/css/invoice-generator-fixes.css
- The original rules were retained in order to preserve existing layouts and tool-specific components.
- The homepage and legal/information pages keep their existing stylesheet references; this migration is limited to tool pages.
- The old source CSS files are retained in the repository as rollback/reference copies. Do not add them as extra stylesheet links to tool pages.

ADDING A NEW TOOL
1. Use the existing shared tool-page HTML structure and the same class names/components as the standard tool pages.
2. Add only this stylesheet to the tool page:
   <link rel="stylesheet" href="/tool-standard.css?v=YOUR_VERSION">
3. Set a unique body data-page value, e.g. <body data-page="new-tool-slug">.
4. Put shared presentation rules in tool-standard.css. If a page-specific rule is essential, scope it:
   body[data-page="new-tool-slug"] .component { ... }
5. Keep functionality in the tool's JavaScript. Do not create another CSS file for ordinary layout, typography, spacing, cards, fields, buttons, results, FAQs, or responsive behaviour.
6. Add a new stylesheet only if a genuinely isolated external component requires it and approval is given.

GLOBAL SITE STYLES
- style.css remains the source stylesheet for homepage and non-tool pages that already use it.
- Tool pages receive the required shared site/theme rules through tool-standard.css, so they must not also load style.css separately.
- Keep homepage and legal page styling outside tool-standard.css.

PRESERVATION RULES
- Do not change tool functionality, IDs, scripts, page copy, metadata, canonical URLs, internal links, sitemap, or tool inventory as part of CSS-only work.
- Do not delete the retained source CSS files until a separate review confirms no remaining references and rollback is no longer needed.
