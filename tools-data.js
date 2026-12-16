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
      relatedTools: ["age-difference-calculator", "days-between-dates", "time-calculator"],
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
      relatedTools: ["age-calculator", "days-between-dates", "time-calculator"],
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
      relatedTools: ["percentage-increase-calculator", "discount-calculator", "tip-calculator"],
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
      relatedTools: ["percentage-calculator", "percentage-increase-calculator", "tip-calculator", "gst-calculator"],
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
      relatedTools: ["percentage-calculator", "discount-calculator"],
      status: "active"
    },
    {
      id: "time-calculator",
      name: "Time Duration Converter",
      url: "/time-calculator",
      category: "Calculators",
      description: "Convert a duration between hours, minutes and seconds.",
      keywords: ["time", "duration", "hours", "minutes", "seconds", "convert"],
      icon: "⏱️",
      relatedTools: ["days-between-dates", "age-calculator", "age-difference-calculator"],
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
      relatedTools: ["age-calculator", "percentage-calculator"],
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
      relatedTools: ["age-calculator", "age-difference-calculator", "time-calculator"],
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
      relatedTools: ["percentage-calculator", "discount-calculator", "loan-emi-calculator"],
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
      relatedTools: ["percentage-calculator", "discount-calculator", "gst-calculator"],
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
      relatedTools: ["percentage-calculator", "discount-calculator", "loan-emi-calculator"],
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
      relatedTools: ["word-character-counter", "case-converter", "remove-extra-spaces", "duplicate-text-remover"],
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
      relatedTools: ["case-converter", "remove-extra-spaces", "duplicate-text-remover", "word-counter"],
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
      relatedTools: ["duplicate-text-remover", "word-counter", "case-converter", "text-reverser"],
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
      relatedTools: ["remove-extra-spaces", "word-counter", "text-reverser", "case-converter"],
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
      relatedTools: ["word-counter", "case-converter", "remove-extra-spaces", "duplicate-text-remover"],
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
      relatedTools: ["word-counter", "text-reverser", "remove-extra-spaces", "duplicate-text-remover"],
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
      relatedTools: [],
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
      relatedTools: [],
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
      relatedTools: [],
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
      relatedTools: [],
      status: "active"
    },

    /* ---------------- Image Tools ---------------- */{
      id: "image-compressor",
      name: "Image Compressor",
      url: "/image-compressor",
      category: "Image Tools",
      description: "Reduce image file size for easier sharing and upload.",
      keywords: ["image", "photo", "compress", "reduce size", "jpeg", "jpg", "webp", "png", "resize"],
      icon: "🗜️",
      relatedTools: ["exact-kb-image-resizer", "youtube-thumbnail-downloader"],
      status: "active"
    },
    {
      id: "exact-kb-image-resizer",
      name: "Exact KB Image Resizer",
      url: "/exact-kb-image-resizer",
      category: "Image Tools",
      description: "Compress photos to 20 KB, 50 KB, 100 KB or a custom file size.",
      keywords: ["exact kb image resizer", "compress image to 20kb", "compress image to 25kb", "compress image to 50kb", "compress image to 100kb", "jpg compressor to specific size", "reduce photo size in kb", "custom image size", "passport photo 50kb", "online application photo"],
      icon: "📏",
      relatedTools: ["image-compressor", "youtube-thumbnail-downloader"],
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
      relatedTools: ["image-compressor"],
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
      relatedTools: ["image-compressor"],
      status: "active"
    },

    {id:"typing-speed-test",name:"Typing Speed Test",url:"/typing-speed-test",category:"Text Tools",description:"Measure typing speed, accuracy and mistakes in a timed test.",keywords:["typing speed test","wpm test","words per minute","typing accuracy","typing practice"],icon:"⌨️",relatedTools:["word-counter","word-character-counter","case-converter","invoice-generator"],status:"active"},
    {id:"invoice-generator",name:"Invoice Generator",url:"/invoice-generator",category:"Other Tools",description:"Create an editable business invoice and download it as a PDF.",keywords:["invoice generator","free invoice template","create invoice","invoice pdf","billing"],icon:"🧾",relatedTools:["pdf-compressor","image-to-pdf","gst-calculator","barcode-generator"],status:"active"},
    {id:"barcode-generator",name:"Barcode Generator",url:"/barcode-generator",category:"Developer Tools",description:"Generate Code 128, EAN-13, UPC-A and other barcode formats.",keywords:["barcode generator","barcode maker","code 128","ean 13","upc barcode","code 39"],icon:"▥",relatedTools:["qr-code-generator","image-compressor","invoice-generator"],status:"active"},
    {id:"image-to-pdf",name:"Image to PDF",url:"/image-to-pdf",category:"Converters",description:"Combine JPG, PNG and other images into a downloadable PDF.",keywords:["image to pdf","jpg to pdf","png to pdf","photo to pdf","pictures to pdf"],icon:"🖼️",relatedTools:["pdf-compressor","image-compressor","exact-kb-image-resizer","invoice-generator"],status:"active"}
  ]
};