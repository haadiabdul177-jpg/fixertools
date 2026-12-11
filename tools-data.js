/*!
 * FixerTools — central tools database
 * ---------------------------------------------------------------------
 * This is the ONE file you edit when you add, rename, hide or re-categorise
 * a tool. The homepage (index.html) and the "Explore More Tools" section on
 * every tool page (tools.js) are generated from it.
 *
 * Field guide
 *   id            unique, lowercase, hyphenated. Normally equals the page filename.
 *   name          the visible tool name.
 *   url           the public path, root-relative and WITHOUT ".html" (clean URL).
 *   category      one of the category names listed in FIXERTOOLS.categories.
 *   description   one short sentence shown on cards and in search results.
 *   keywords      extra words people may search for (homepage search uses them).
 *   icon          the glyph/emoji shown on the card.
 *   relatedTools  ids of tools to recommend first.
 *   status        "active" = live. Anything else is ignored everywhere.
 */
window.FIXERTOOLS = {
  categories: [
    { name: "Calculators",     description: "Quick answers for numbers, dates, finance and daily calculations." },
    { name: "Text Tools",      description: "Count, format, clean and transform text in seconds." },
    { name: "Converters",      description: "Convert common units and data formats with ease." },
    { name: "Developer Tools", description: "Helpful utilities for formatting, encoding and generating data." },
    { name: "Image Tools",     description: "Resize and compress images for everyday use." },
    { name: "Other Tools",     description: "More useful tools that do not fit another category." }
  ],

  tools: [
    /* ---------------- Calculators ---------------- */
    {
      id: "age-calculator",
      name: "Age Calculator",
      url: "/age-calculator",
      category: "Calculators",
      description: "Calculate your exact age in years, months and days.",
      keywords: ["age", "birthday", "date of birth", "dob", "zodiac", "birthstone", "years months days"],
      icon: "🎂",
      relatedTools: ["bmi-calculator", "percentage-calculator", "loan-emi-calculator"],
      status: "active"
    },
    {
      id: "age-difference-calculator",
      name: "Age Difference Calculator",
      url: "/age-difference-calculator",
      category: "Calculators",
      description: "Calculate the age difference between two people or dates.",
      keywords: ["age", "difference", "calculator", "years", "months", "days", "birthdays"],
      icon: "📅",
      relatedTools: ["age-calculator", "bmi-calculator", "time-calculator"],
      status: "active"
    },
    {
      id: "percentage-calculator",
      name: "Percentage Calculator",
      url: "/percentage-calculator",
      category: "Calculators",
      description: "Calculate percentages and percentage changes.",
      keywords: ["percent", "percentage", "increase", "decrease", "discount", "ratio", "change"],
      icon: "％",
      relatedTools: ["gst-calculator", "loan-emi-calculator", "bmi-calculator", "age-calculator", "word-counter"],
      status: "active"
    },
    {
      id: "discount-calculator",
      name: "Discount Calculator",
      url: "/discount-calculator",
      category: "Calculators",
      description: "Calculate discount percentages and final prices.",
      keywords: ["discount", "price", "sale", "percent-off", "savings", "deal"],
      icon: "🏷️",
      relatedTools: ["percentage-calculator", "loan-emi-calculator"],
      status: "active"
    },
    {
      id: "tip-calculator",
      name: "Tip Calculator",
      url: "/tip-calculator",
      category: "Calculators",
      description: "Calculate tip amount and total bill with splitting.",
      keywords: ["tip", "gratuity", "bill", "total", "splitting", "service"],
      icon: "💡",
      relatedTools: ["percentage-calculator", "loan-emi-calculator", "bmi-calculator"],
      status: "active"
    },
    {
      id: "time-calculator",
      name: "Time Calculator",
      url: "/time-calculator",
      category: "Calculators",
      description: "Add or subtract time hours, minutes, seconds.",
      keywords: ["time", "hours", "minutes", "seconds", "add", "subtract", "duration"],
      icon: "⏱️",
      relatedTools: ["age-calculator", "bmi-calculator", "days-between-dates"],
      status: "active"
    },
    {
      id: "bmi-calculator",
      name: "BMI Calculator",
      url: "/bmi-calculator",
      category: "Calculators",
      description: "Calculate body mass index using height and weight.",
      keywords: ["bmi", "body mass index", "weight", "height", "health", "metric", "imperial"],
      icon: "⚖️",
      relatedTools: ["age-calculator", "percentage-calculator", "loan-emi-calculator"],
      status: "active"
    },
    {
      id: "days-between-dates",
      name: "Days Between Dates Calculator",
      url: "/days-between-dates",
      category: "Calculators",
      description: "Calculate the number of days between two dates.",
      keywords: ["days", "date", "difference", "calculator", "start", "end", "duration"],
      icon: "📅",
      relatedTools: ["age-calculator", "time-calculator", "bmi-calculator"],
      status: "active"
    },
    {
      id: "percentage-increase-calculator",
      name: "Percentage Increase/Decrease Calculator",
      url: "/percentage-increase-calculator",
      category: "Calculators",
      description: "Calculate percentage increase or decrease between two values.",
      keywords: ["percentage", "increase", "decrease", "change", "difference", "growth", "decimal"],
      icon: "📈",
      relatedTools: ["percentage-calculator", "loan-emi-calculator", "bmi-calculator"],
      status: "active"
    },

    {
      id: "loan-emi-calculator",
      name: "Loan EMI Calculator",
      url: "/loan-emi-calculator",
      category: "Calculators",
      description: "Estimate monthly loan payments, total interest and repayment cost.",
      keywords: ["loan", "emi", "monthly payment", "interest", "principal", "repayment", "finance"],
      icon: "💳",
      relatedTools: ["percentage-calculator", "gst-calculator", "discount-calculator", "age-calculator"],
      status: "active"
    },
    {
      id: "gst-calculator",
      name: "GST Calculator",
      url: "/gst-calculator",
      category: "Calculators",
      description: "Calculate GST amounts and prices with or without tax.",
      keywords: ["gst", "tax", "sales tax", "inclusive", "exclusive", "add gst", "remove gst"],
      icon: "🧾",
      relatedTools: ["percentage-calculator", "loan-emi-calculator", "discount-calculator"],
      status: "active"
    },
    /* ---------------- Text Tools ---------------- */
    {
      id: "word-counter",
      name: "Word Counter",
      url: "/word-counter",
      category: "Text Tools",
      description: "Count words, characters and spaces in your text.",
      keywords: ["word", "count", "characters", "sentences", "paragraphs", "reading time", "speaking time"],
      icon: "🔢",
      relatedTools: ["case-converter", "password-generator", "json-formatter", "percentage-calculator", "qr-code-generator"],
      status: "active"
    },
    {
      id: "text-reverser",
      name: "Text Reverser",
      url: "/text-reverser",
      category: "Text Tools",
      description: "Reverse any text string instantly.",
      keywords: ["text", "reverse", "string", "backwards", "mirror", "characters"],
      icon: "↩️",
      relatedTools: ["word-counter", "case-converter", "password-generator", "json-formatter"],
      status: "active"
    },
    {
      id: "remove-extra-spaces",
      name: "Remove Extra Spaces",
      url: "/remove-extra-spaces",
      category: "Text Tools",
      description: "Remove duplicate spaces and clean up text formatting.",
      keywords: ["spaces", "whitespace", "clean", "format", "text", "formatting"],
      icon: "🧹",
      relatedTools: ["word-counter", "case-converter", "text-reverser", "json-formatter"],
      status: "active"
    },
    {
      id: "duplicate-text-remover",
      name: "Duplicate Text Remover",
      url: "/duplicate-text-remover",
      category: "Text Tools",
      description: "Remove duplicate lines and keep unique text only.",
      keywords: ["duplicate", "remove", "unique", "lines", "text", "cleaning"],
      icon: "🗑️",
      relatedTools: ["word-counter", "case-converter", "text-reverser", "remove-extra-spaces"],
      status: "active"
    },
    {
      id: "word-character-counter",
      name: "Word & Character Counter",
      url: "/word-character-counter",
      category: "Text Tools",
      description: "Count words and characters with advanced analytics.",
      keywords: ["word", "character", "count", "analytics", "text", "metrics"],
      icon: "📊",
      relatedTools: ["word-counter", "case-converter", "text-reverser", "remove-extra-spaces"],
      status: "active"
    },

    {
      id: "case-converter",
      name: "Case Converter",
      url: "/case-converter",
      category: "Text Tools",
      description: "Convert text to uppercase, lowercase, title case and more.",
      keywords: ["case", "uppercase", "lowercase", "title case", "camel case", "text converter"],
      icon: "Aa",
      relatedTools: ["word-counter", "text-reverser", "remove-extra-spaces", "json-formatter"],
      status: "active"
    },
    /* ---------------- Converters ---------------- */
    {
      id: "volume-converter",
      name: "Volume Converter",
      url: "/volume-converter",
      category: "Converters",
      description: "Convert liters, milliliters, gallons, cups and other volume units.",
      keywords: ["volume", "liter", "litre", "milliliter", "gallon", "cup", "conversion"],
      icon: "🧪",
      relatedTools: ["image-compressor", "percentage-calculator", "loan-emi-calculator"],
      status: "active"
    },

    /* ---------------- Developer Tools ---------------- */
    {
      id: "password-generator",
      name: "Password Generator",
      url: "/password-generator",
      category: "Developer Tools",
      description: "Create a strong random password for your accounts.",
      keywords: ["password", "random", "secure", "generator", "security", "passphrase", "strong"],
      icon: "🔐",
      relatedTools: ["qr-code-generator", "case-converter", "word-counter", "json-formatter", "percentage-calculator"],
      status: "active"
    },
    {
      id: "qr-code-generator",
      name: "QR Code Generator",
      url: "/qr-code-generator",
      category: "Developer Tools",
      description: "Create a QR code from text or a website link.",
      keywords: ["qr", "qr code", "barcode", "link", "wifi", "generator", "scan"],
      icon: "▦",
      relatedTools: ["password-generator", "json-formatter", "word-counter", "age-calculator", "image-compressor"],
      status: "active"
    },
    {
      id: "json-formatter",
      name: "JSON Formatter",
      url: "/json-formatter",
      category: "Developer Tools",
      description: "Format and tidy JSON data for easier reading.",
      keywords: ["json", "format", "beautify", "minify", "validate", "validator", "pretty print", "sort keys"],
      icon: "{ }",
      relatedTools: ["qr-code-generator", "case-converter", "password-generator", "word-counter", "image-compressor"],
      status: "active"
    },

    /* ---------------- Image Tools ---------------- */
    {
      id: "image-compressor",
      name: "Image Compressor",
      url: "/image-compressor",
      category: "Image Tools",
      description: "Reduce image file size for easier sharing and upload.",
      keywords: ["image", "photo", "compress", "reduce size", "jpeg", "jpg", "webp", "png", "resize"],
      icon: "🗜️",
      relatedTools: ["youtube-thumbnail-downloader", "volume-converter", "qr-code-generator", "json-formatter", "password-generator", "word-counter", "case-converter", "age-calculator", "pdf-compressor"],
      status: "active"
    },
    {
      id: "youtube-thumbnail-downloader",
      name: "YouTube Thumbnail Downloader",
      url: "/youtube-thumbnail-downloader",
      category: "Image Tools",
      description: "Download YouTube thumbnails in HD quality for free.",
      keywords: ["youtube", "thumbnail", "download", "video", "image", "hd", "maxres", "yt thumbnail"],
      icon: "🖼️",
      relatedTools: ["image-compressor", "qr-code-generator", "password-generator", "json-formatter", "word-counter"],
      status: "active"
    },
    {
      id: "pdf-compressor",
      name: "PDF Compressor",
      url: "/pdf-compressor",
      category: "Other Tools",
      description: "Compress PDF files in the browser without uploading them.",
      keywords: ["pdf", "compress", "reduce size", "pdf compressor", "smaller pdf", "pdf file size"],
      icon: "📄",
      relatedTools: ["image-compressor", "json-formatter", "qr-code-generator", "word-counter", "case-converter"],
      status: "active"
    }
  ]
};