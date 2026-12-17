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
    { name: "Image Tools",     description: "Compress, crop, convert and inspect images with browser-based utilities." },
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
    {id:"image-cropper",name:"Image Cropper",url:"/image-cropper",category:"Image Tools",description:"Crop images to exact pixel dimensions.",keywords:["image cropper","crop photo","picture crop"],icon:"✂️",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-color-picker",name:"Image Color Picker",url:"/image-color-picker",category:"Image Tools",description:"Pick HEX and RGB colors from an image.",keywords:["image color picker","pick color","HEX","RGB"],icon:"🎨",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-rotator",name:"Image Rotator",url:"/image-rotator",category:"Image Tools",description:"Rotate images left or right in your browser.",keywords:["rotate image","rotate photo","90 degree rotate"],icon:"🔄",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-flipper",name:"Image Flipper",url:"/image-flipper",category:"Image Tools",description:"Mirror images horizontally or vertically.",keywords:["flip image","mirror image","horizontal flip","vertical flip"],icon:"↔️",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-filters",name:"Image Filters",url:"/image-filters",category:"Image Tools",description:"Adjust brightness, contrast, saturation and grayscale.",keywords:["image filters","brightness","contrast","saturation","grayscale"],icon:"🪄",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-to-base64",name:"Image to Base64",url:"/image-to-base64",category:"Image Tools",description:"Convert image files into Base64 text or data URLs.",keywords:["image to base64","base64 encoder","data URL"],icon:"🔡",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-metadata-viewer",name:"Image Metadata Viewer",url:"/image-metadata-viewer",category:"Image Tools",description:"View image format, dimensions and file size.",keywords:["image metadata viewer","image dimensions","photo details"],icon:"ℹ️",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-palette-extractor",name:"Image Palette Extractor",url:"/image-palette-extractor",category:"Image Tools",description:"Extract representative HEX colors from an image.",keywords:["image color palette","extract colors","dominant colors"],icon:"🌈",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
    {id:"image-format-converter",name:"Image Format Converter",url:"/image-format-converter",category:"Image Tools",description:"Convert images between JPG, PNG and WebP.",keywords:["image converter","jpg to png","png to jpg","webp converter"],icon:"🔁",relatedTools:["image-compressor","exact-kb-image-resizer","youtube-thumbnail-downloader"],status:"active"},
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
    {id:"image-to-pdf",name:"Image to PDF",url:"/image-to-pdf",category:"Converters",description:"Combine JPG, PNG and other images into a downloadable PDF.",keywords:["image to pdf","jpg to pdf","png to pdf","photo to pdf","pictures to pdf"],icon:"🖼️",relatedTools:["pdf-compressor","image-compressor","exact-kb-image-resizer","invoice-generator"],status:"active"},

    /* ---------------- New browser tools ---------------- */
    { id: "online-stopwatch", name: "Online Stopwatch", url: "/online-stopwatch", category: "Calculators", description: "Use a free online stopwatch with start, pause, reset and lap time tracking.", keywords: ["stopwatch","online stopwatch","lap timer"], icon: "⏱️", relatedTools: ["time-calculator","pomodoro-timer"], status: "active" },
    { id: "pomodoro-timer", name: "Pomodoro Timer", url: "/pomodoro-timer", category: "Calculators", description: "Focus with a customizable Pomodoro timer for work sessions and breaks.", keywords: ["pomodoro","focus timer","study timer","work break timer"], icon: "🍅", relatedTools: ["online-stopwatch","time-calculator"], status: "active" },
    { id: "random-number-generator", name: "Random Number Generator", url: "/random-number-generator", category: "Developer Tools", description: "Generate random numbers within a custom range, including multiple unique results.", keywords: ["random number generator","random integer","number picker"], icon: "🎲", relatedTools: ["uuid-generator","password-generator"], status: "active" },
    { id: "fancy-text-generator", name: "Fancy Text Generator", url: "/fancy-text-generator", category: "Text Tools", description: "Turn plain text into stylish Unicode text for social profiles, captions and messages.", keywords: ["fancy text generator","cool fonts","stylish text","unicode text"], icon: "𝓐", relatedTools: ["case-converter","text-reverser"], status: "active" },
    { id: "lorem-ipsum-generator", name: "Lorem Ipsum Generator", url: "/lorem-ipsum-generator", category: "Text Tools", description: "Generate placeholder Lorem Ipsum text by paragraph and sentence count.", keywords: ["lorem ipsum generator","dummy text","placeholder text"], icon: "¶", relatedTools: ["word-counter","fancy-text-generator"], status: "active" },
    { id: "url-encoder-decoder", name: "URL Encoder / Decoder", url: "/url-encoder-decoder", category: "Developer Tools", description: "Encode or decode URL text safely with a simple browser-based utility.", keywords: ["url encoder","url decoder","percent encoding"], icon: "🔗", relatedTools: ["base64-encoder-decoder","json-formatter"], status: "active" },
    { id: "base64-encoder-decoder", name: "Base64 Text Encoder / Decoder", url: "/base64-encoder-decoder", category: "Developer Tools", description: "Encode plain text to Base64 or decode Base64 into readable Unicode text.", keywords: ["base64 encoder","base64 decoder","text to base64"], icon: "64", relatedTools: ["url-encoder-decoder","json-formatter"], status: "active" },
    { id: "uuid-generator", name: "UUID Generator", url: "/uuid-generator", category: "Developer Tools", description: "Generate random UUID version 4 identifiers, one at a time or in bulk.", keywords: ["uuid generator","guid generator","uuid v4","bulk uuid"], icon: "🆔", relatedTools: ["random-number-generator","password-generator"], status: "active" },
    { id: "svg-to-png-converter", name: "SVG to PNG Converter", url: "/svg-to-png-converter", category: "Image Tools", description: "Convert SVG vector images into downloadable PNG files with custom dimensions.", keywords: ["svg to png","convert svg to png","vector to png"], icon: "🖼️", relatedTools: ["image-format-converter","image-resizer"], status: "active" },
    { id: "image-resizer", name: "Image Resizer", url: "/image-resizer", category: "Image Tools", description: "Resize JPG, PNG and WebP images to custom pixel dimensions in your browser.", keywords: ["image resizer","resize image","photo resizer","image dimensions"], icon: "↔️", relatedTools: ["image-compressor","exact-kb-image-resizer"], status: "active" }
  ]
};