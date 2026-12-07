/* ============================================================================
   projects-data.js — the only file you edit to add a project.
   ----------------------------------------------------------------------------
   HOW TO ADD A PROJECT (under a minute)
   1. Copy one object in the PROJECTS array below.
   2. Give it a unique `id`, pick a `category`, fill the two languages.
   3. Save. Reload the page. That is it. No build step, no bundler.

   FIELDS
     id          unique short slug, also used in the URL hash (#project-id)
     category    'desktop' | 'backend' | 'automation' | 'frontend'
                 (filter tabs are generated from the categories in use)
     featured    optional; true marks a flagship project with a gold badge
     title       { en, ar } project name
     summary     { en, ar } one or two sentences: what the system does
     bullets     [{ en, ar }] what the system includes, one line each.
                 Leave [] to hide the block.
     stack       array of short tech names, shown as mono pills.
                 Leave [] to hide the stack row (use this while a stack
                 is unconfirmed rather than guessing).
     images      array of relative image paths. First is the large preview,
                 the rest become thumbnails. [] shows a neutral plate instead.
     links       { demo, source } full URLs or null. Null links are hidden.
                 Only link repos he owns, and never links to his uploads.

   Content rule: this page says only what he says. No invented metrics,
   clients, employers, dates or architecture.
   ========================================================================= */

/* --------------------------------------------------------- UI strings ---- */
/* Every visible string in the interface. Add a key, use it with data-i18n. */
const UI = {
  en: {
    'a11y.skip': 'Skip to content',
    'a11y.home': 'Mohanad Saad — home',
    'a11y.primaryNav': 'Primary navigation',
    'a11y.lang': 'Switch language',
    'a11y.menu': 'Open menu',
    'a11y.close': 'Close project details',
    'a11y.closeQcm': 'Close contact',

    'nav.work': 'Work',
    'nav.capabilities': 'Capabilities',
    'nav.contact': 'Contact',

    'hero.status': 'Available for remote work and custom systems',
    'hero.role': 'Software Engineer | Business Systems & Automated Pipelines Developer',
    'hero.name': 'Mohanad Saad',
    'hero.headline': 'I build complete systems: desktop applications, business and accounting software, and processing pipelines that run end to end.',
    'hero.sub': 'Hands-on work building stable software products in real operating environments, from ERP and real-estate development systems to automated production studios and API gateways.',
    'hero.cta1': 'Explore Selected Work',
    'hero.cta2': 'Initiate Contact',
    'hero.f1k': 'Focus',
    'hero.f1v': 'Desktop applications, business and accounting software, processing pipelines',
    'hero.f2k': 'Stack',
    'hero.f2v': 'Python 3.11 • FastAPI • PySide6 • FFmpeg • SQLite • Access / VBA',
    'hero.f3k': 'Based',
    'hero.f3v': 'Egypt · working remotely',
    'hero.f4k': 'Languages',
    'hero.f4v': 'Arabic (native) · English (very good)',

    'work.kicker': 'Production systems',
    'work.title': 'Systems and projects in production',
    'work.sub': 'Production systems built and running in real operating environments, three of them flagship. Each entry states what the system does and the complete technology stack it is built on.',
    'work.filterLabel': 'Filter projects',
    'work.search': 'Search projects…',
    'work.empty': 'No project matches that search.',

    'filter.all': 'All',
    'filter.desktop': 'Desktop & Business Systems',
    'filter.backend': 'Backend Services & APIs',
    'filter.automation': 'Pipelines & Automation',
    'filter.frontend': 'Front-end & Code Management',

    'card.case': 'System Details',
    'card.demo': 'Live Demo',
    'card.source': 'Source Code',
    'card.flag': 'Flagship',
    'card.status': 'Production',

    'metrics.aria': 'Impact metrics',
    'metrics.1k': 'Integrated Systems',
    'metrics.1v': 'Running in real operating environments',
    'metrics.2k': 'End-to-End Automation',
    'metrics.2v': 'Processing pipelines that run start to finish',
    'metrics.3k': 'Uptime',
    'metrics.3v': 'Instant automatic failover between providers, zero downtime',
    'metrics.4n': 'Dual',
    'metrics.4k': 'Dual Specialization',
    'metrics.4v': 'Desktop applications + background services & media processing',

    'caps.kicker': 'Capabilities',
    'caps.title': 'Engineering capabilities and technologies',
    'caps.c1t': 'Desktop applications and business systems',
    'caps.c2t': 'Backend services and APIs',
    'caps.c2s': 'FastAPI · AsyncIO · RESTful APIs · JSON / Data Parsing',
    'caps.c3t': 'Processing pipelines and automation',
    'caps.c3s': 'FFmpeg · programmatic audio and image processing · Windows automation · Telegram APIs',
    'caps.c4t': 'Front-end development and code management',

    'contact.kicker': 'Contact',
    'contact.title': 'Get in touch',
    'contact.sub': 'For work enquiries or collaboration, reach out via phone, WhatsApp, email, GitHub, or LinkedIn.',
    'contact.label': 'Email',
    'contact.copyHint': 'Click to copy',
    'contact.email': 'Email',

    'foot.rights': '© 2026 Mohanad Saad',
    'foot.loc': 'Egypt · working remotely',

    'modal.overview': 'Overview',
    'modal.challenge': 'The Challenge',
    'modal.flow': 'Architecture Flow — How It Works',
    'modal.scope': 'Key Features',
    'modal.stack': 'Stack & Subsystems',
    'modal.video': 'Video',
    'modal.noShot': 'System Architecture Preview',

    'qcm.title': 'Direct Contact',
    'qcm.sub': 'Reach me right away — a call, a WhatsApp message, or an email.',
    'qcm.phone': 'Phone / WhatsApp',
    'qcm.email': 'Email',
    'qcm.call': 'Call Now',
    'qcm.wa': 'WhatsApp',
    'qcm.copyNum': 'Copy Number',
    'qcm.send': 'Send a Message',
    'qcm.copyMail': 'Copy Email',
    'qcm.go': 'Open the direct contact section',

    'contact.call': 'Call Now',
    'contact.wa': 'WhatsApp',
    'foot.cta': 'Contact Me',

    'toast.copied': 'Email copied ✓',
    'toast.phone': 'Number copied ✓',
    'toast.failed': 'Could not copy — please copy manually'
  },

  ar: {
    'a11y.skip': 'تخطَّ إلى المحتوى',
    'a11y.home': 'مهند سعد — الصفحة الرئيسية',
    'a11y.primaryNav': 'القائمة الرئيسية',
    'a11y.lang': 'تغيير اللغة',
    'a11y.menu': 'فتح القائمة',
    'a11y.close': 'إغلاق تفاصيل المشروع',
    'a11y.closeQcm': 'إغلاق التواصل',

    'nav.work': 'الأنظمة',
    'nav.capabilities': 'القدرات',
    'nav.contact': 'تواصل',

    'hero.status': 'متاح للعمل عن بُعد ولأنظمة مخصّصة',
    'hero.role': 'مهندس برمجيات | مطور أنظمة الأعمال وخطوط المعالجة الآلية',
    'hero.name': 'مهند سعد',
    'hero.headline': 'متخصص في بناء الأنظمة المتكاملة: تطبيقات سطح المكتب، وبرمجيات إدارة الأعمال والمحاسبة، وخطوط المعالجة والأتمتة التي تعمل من البداية إلى النهاية.',
    'hero.sub': 'أمتلك خبرة عملية في تطوير منتجات برمجية مستقرة في بيئات عمل حقيقية، بدءاً من أنظمة تخطيط موارد المؤسسات (ERP) وإدارة التطوير العقاري، وصولاً إلى استوديوهات الإنتاج الآلي وبوابات إدارة وتوجيه واجهات البرمجة (APIs).',
    'hero.cta1': 'استعرض الأنظمة',
    'hero.cta2': 'تواصل معي',
    'hero.f1k': 'التخصص',
    'hero.f1v': 'تطبيقات سطح المكتب، وبرمجيات الأعمال والمحاسبة، وخطوط المعالجة والأتمتة',
    'hero.f2k': 'التقنيات',
    'hero.f2v': 'Python 3.11 • FastAPI • PySide6 • FFmpeg • SQLite • Access / VBA',
    'hero.f3k': 'المقر',
    'hero.f3v': 'مصر · العمل عن بُعد',
    'hero.f4k': 'اللغات',
    'hero.f4v': 'العربية: اللغة الأم · الإنجليزية: جيد جداً',

    'work.kicker': 'أنظمة إنتاجية',
    'work.title': 'الأنظمة والمشاريع الإنتاجية',
    'work.sub': 'أنظمة إنتاجية مبنية وقيد التشغيل الفعلي في بيئات عمل حقيقية، ثلاثة منها رئيسية. يعرض كل إدخال وظيفة النظام وكامل التقنيات والأنظمة التي بُني بها.',
    'work.filterLabel': 'تصفية المشاريع',
    'work.search': 'ابحث في المشاريع…',
    'work.empty': 'لا يوجد مشروع مطابق لهذا البحث.',

    'filter.all': 'الكل',
    'filter.desktop': 'تطبيقات سطح المكتب وأنظمة الأعمال',
    'filter.backend': 'الخدمات الخلفية وواجهات البرمجة',
    'filter.automation': 'خطوط المعالجة والأتمتة',
    'filter.frontend': 'تطوير الواجهات وإدارة الكود',

    'card.case': 'تفاصيل النظام',
    'card.demo': 'عرض حي',
    'card.source': 'الكود المصدري',
    'card.flag': 'مشروع رئيسي',
    'card.status': 'قيد التشغيل الفعلي',

    'metrics.aria': 'مؤشرات الأداء والأنظمة',
    'metrics.1k': 'أنظمة متكاملة',
    'metrics.1v': 'قيد التشغيل الفعلي في بيئات عمل حقيقية',
    'metrics.2k': 'أتمتة شاملة',
    'metrics.2v': 'خطوط معالجة تعمل من البداية إلى النهاية',
    'metrics.3k': 'استمرارية عمل',
    'metrics.3v': 'تبديل تلقائي فوري بين المزودين دون توقف',
    'metrics.4n': 'مزدوج',
    'metrics.4k': 'تخصص مزدوج',
    'metrics.4v': 'تطبيقات سطح المكتب + خدمات خلفية ومعالجة وسائط',

    'caps.kicker': 'القدرات',
    'caps.title': 'القدرات الهندسية والتقنيات',
    'caps.c1t': 'تطبيقات سطح المكتب وأنظمة الأعمال',
    'caps.c2t': 'الخدمات الخلفية وواجهات البرمجة',
    'caps.c2s': 'FastAPI · AsyncIO · RESTful APIs · تحليل بيانات JSON',
    'caps.c3t': 'خطوط المعالجة والأتمتة',
    'caps.c3s': 'FFmpeg · معالجة الصوت والصور برمجياً · أتمتة ويندوز · واجهات Telegram',
    'caps.c4t': 'تطوير الواجهات وإدارة الكود',

    'contact.kicker': 'تواصل',
    'contact.title': 'للتواصل',
    'contact.sub': 'للاستفسار عن العمل أو التعاون، تواصل معي عبر الهاتف أو واتساب أو البريد الإلكتروني أو حسابات GitHub وLinkedIn.',
    'contact.label': 'البريد الإلكتروني',
    'contact.copyHint': 'اضغط للنسخ',
    'contact.email': 'البريد الإلكتروني',

    'foot.rights': '© 2026 مهند سعد',
    'foot.loc': 'مصر · العمل عن بُعد',

    'modal.overview': 'نظرة عامة',
    'modal.challenge': 'التحدي والمشكلة',
    'modal.flow': 'آلية العمل والمعمارية',
    'modal.scope': 'أبرز المميزات',
    'modal.stack': 'التقنيات والأنظمة المستخدمة',
    'modal.video': 'فيديو',
    'modal.noShot': 'معاينة البنية المعمارية للنظام',

    'qcm.title': 'تواصل مباشر',
    'qcm.sub': 'تواصل معي فوراً — اتصال هاتفي، رسالة واتساب، أو بريد إلكتروني.',
    'qcm.phone': 'الهاتف والواتساب',
    'qcm.email': 'البريد الإلكتروني',
    'qcm.call': 'اتصال مباشر',
    'qcm.wa': 'واتساب',
    'qcm.copyNum': 'نسخ الرقم',
    'qcm.send': 'إرسال رسالة',
    'qcm.copyMail': 'نسخ البريد الإلكتروني',
    'qcm.go': 'الانتقال إلى قسم التواصل المباشر',

    'contact.call': 'اتصال مباشر',
    'contact.wa': 'واتساب',
    'foot.cta': 'تواصل معي',

    'toast.copied': 'تم نسخ البريد الإلكتروني ✓',
    'toast.phone': 'تم نسخ الرقم ✓',
    'toast.failed': 'تعذّر النسخ — يُرجى النسخ يدويًا'
  }
};

/* ---------------------------------------------------------- the projects ---- */
/* Fallback dataset when opened over file://; HTTP loads ./data/projects.json */
const PROJECTS = [
  {
    "id": "elsaad-erp",
    "order": 1,
    "visible": true,
    "category": "desktop",
    "featured": true,
    "title": {
      "en": "Elsaad ERP — Real Estate Development & Accounting",
      "ar": "نظام السعد لإدارة التطوير العقاري والحسابات (Elsaad ERP)"
    },
    "summary": {
      "en": "An integrated desktop system for managing client contracts, smart instalment scheduling, treasury and bank movement, and printable receipts and payment vouchers.",
      "ar": "تطوير نظام سطح مكتب متكامل لإدارة عقود العملاء، وجدولة الأقساط الذكية، وحركة الخزينة والبنوك، وسندات القبض والصرف القابلة للطباعة."
    },
    "bullets": [
      {
        "en": "Purchasing, stores, employee custody, partner accounts and profit distribution, with detailed and aggregate financial reports.",
        "ar": "بناء وحدات المشتريات، والمخازن، وعهد الموظفين، وحسابات الشركاء وتوزيعات الأرباح مع تقارير مالية تفصيلية وإجمالية عالية الدقة."
      },
      {
        "en": "Bulk Excel and CSV data import/export with printable PDF and A4 financial statement layouts.",
        "ar": "استيراد وتصدير البيانات عبر ملفات Excel وCSV مع قوالب طباعة احترافية للتقارير والسندات بصيغة PDF."
      }
    ],
    "challenge": {
      "en": "Client contracts, instalment schedules, treasury and bank movements were managed across scattered spreadsheets and paper records — slow reporting, missed instalments and financial gaps.",
      "ar": "كانت عقود العملاء ومواعيد الأقساط وحركة الخزينة والبنوك تُدار عبر جداول متفرقة وسجلات ورقية — بطء في التقارير، وتضييع مواعيد الأقساط، وفجوات مالية."
    },
    "flow": [
      {
        "en": "Client contracts and project data are entered into the desktop system",
        "ar": "إدخال بيانات عقود العملاء والمشاريع في النظام"
      },
      {
        "en": "Instalments are scheduled automatically according to each payment plan",
        "ar": "جدولة الأقساط تلقائياً حسب خطة الدفع الخاصة بكل عميل"
      },
      {
        "en": "Daily treasury and bank movements are recorded, issuing printable receipts and payment vouchers",
        "ar": "تسجيل حركة الخزينة والبنوك اليومية وإصدار سندات القبض والصرف القابلة للطباعة"
      },
      {
        "en": "Purchasing, stores, employee custody and partner accounts feed detailed and aggregate financial reports",
        "ar": "وحدات المشتريات والمخازن وعهد الموظفين وحسابات الشركاء تغذي التقارير المالية التفصيلية والإجمالية"
      }
    ],
    "stack": [
      "Electron",
      "TypeScript",
      "Vite",
      "Node.js (node:sqlite)",
      "SQLite",
      "XLSX / CSV",
      "PDF / Print Reports",
      "esbuild"
    ],
    "media": [
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/34.png",
        "cover": true
      },
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/38.png",
        "cover": false
      },
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/36.png",
        "cover": false
      },
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/Screenshot-2026-10-31-233941.png",
        "cover": false
      },
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/76.png",
        "cover": false
      },
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/45.png",
        "cover": false
      },
      {
        "type": "image",
        "src": "./assets/media/elsaad-erp/46.png",
        "cover": false
      }
    ],
    "links": {
      "demo": null,
      "source": null
    }
  },
  {
    "id": "accounting-suite",
    "order": 2,
    "visible": true,
    "category": "desktop",
    "featured": true,
    "title": {
      "en": "Financial and Accounting System — Al Mandara for Investment and Real Estate Development",
      "ar": "المنظومة المالية والمحاسبية — شركة المندرة للاستثمار والتطوير العقاري"
    },
    "summary": {
      "en": "An interconnected financial system: the general ledger, the financial custody register, and inbound and outbound movement with automatic numbering and full accounting audit.",
      "ar": "تطوير وصيانة منظومة مالية مترابطة تشمل السجل الرئيسي للحسابات، وسجل العهد المالية، وحركة الصادر والوارد بترقيم آلي وتدقيق محاسبي كامل."
    },
    "bullets": [
      {
        "en": "An interactive HTML financial reporting dashboard backed by Python Flask and SQLite/SQL databases with instant search, date filtering, inter-account transfers and A4 printing.",
        "ar": "بناء لوحة تقارير مالية تفاعلية بصيغة HTML مرتبطة بخادم Python Flask وقواعد بيانات SQLite وSQL للبحث الفوري، والفلترة الزمنية، والتحويل بين الحسابات، والطباعة الاحترافية A4."
      },
      {
        "en": "Automated Microsoft Access and Excel VBA workbooks with partner ledger auditing and Excel export via OpenPyXL.",
        "ar": "أتمتة دفاتر Microsoft Access وExcel VBA لتدقيق حسابات الشركاء وتصدير التقارير المنسقة عبر OpenPyXL."
      }
    ],
    "challenge": {
      "en": "The company's financial records were split across separate tools, so transfers between accounts, reconciliation and accounting audit were slow, manual and error-prone.",
      "ar": "كانت السجلات المالية للشركة موزعة على أدوات متفرقة، ما يجعل التحويل بين الحسابات والمطابقة والتدقيق المحاسبي أموراً بطيئة ومتعبة ومعرضة للأخطاء."
    },
    "flow": [
      {
        "en": "Transactions are recorded in the general ledger and the financial custody register",
        "ar": "تسجيل العمليات في السجل الرئيسي للحسابات وسجل العهد المالية"
      },
      {
        "en": "Inbound and outbound movement is numbered automatically, leaving a full accounting audit trail",
        "ar": "ترقيم آلي لحركة الصادر والوارد مع حفظ أثر تدقيقي محاسبي كامل"
      },
      {
        "en": "The interactive HTML dashboard reads SQLite/SQL databases for instant search, date filtering and transfers between accounts",
        "ar": "لوحة التقارير التفاعلية تقرأ من قواعد بيانات SQLite وSQL للبحث الفوري والفلترة الزمنية والتحويل بين الحسابات"
      },
      {
        "en": "Reports are output through professional A4 printing and structured Excel workbooks",
        "ar": "إخراج التقارير عبر محرك الطباعة الاحترافية A4 وملفات Excel المنظمة"
      }
    ],
    "stack": [
      "Python",
      "Flask",
      "SQLite",
      "Excel VBA",
      "Microsoft Access",
      "SQL",
      "OpenPyXL",
      "HTML5 / CSS3 / JS",
      "A4 Print Engine"
    ],
    "media": [],
    "links": {
      "demo": null,
      "source": null
    }
  },
  {
    "id": "historyreels",
    "order": 3,
    "visible": true,
    "category": "automation",
    "featured": true,
    "title": {
      "en": "HistoryReels Studio — Automated Video Production & Publishing",
      "ar": "استوديو إنتاج ونشر الفيديو الآلي (HistoryReels Studio)"
    },
    "summary": {
      "en": "An integrated pipeline that turns text into vertical videos ready to publish on YouTube: language review and diacritics, number formatting, audio engineering, scene sync and camera moves.",
      "ar": "هندسة خط إنتاج متكامل يحوّل النصوص إلى مقاطع فيديو رأسية جاهزة للنشر على يوتيوب، مروراً بالتدقيق اللغوي والتشكيل وتفقيط الأرقام، والهندسة الصوتية، ومزامنة المشاهد وحركات الكاميرا."
    },
    "bullets": [
      {
        "en": "A fast-boot local FastAPI web control panel with full remote operation and monitoring over Telegram Bot API.",
        "ar": "بناء لوحة تحكم ويب محلية سريعة الإقلاع عبر FastAPI مع دعم التشغيل والتحكم الكامل عن بُعد عبر Telegram Bot API."
      },
      {
        "en": "Automated visual asset sourcing from Wikimedia & Openverse APIs with Arabic diacritics via Mishkal and audio mastering via FFmpeg.",
        "ar": "جلب الوسائط المرخصة تلقائياً عبر واجهات Wikimedia وOpenverse مع التشكيل العربي عبر Mishkal ومعالجة الصوت والفيديو عبر FFmpeg وMoviePy."
      }
    ],
    "challenge": {
      "en": "Producing batches of vertical videos manually — editing, narration, captions and sync — is slow and inconsistent, which blocks large-scale publishing on YouTube.",
      "ar": "إنتاج دفعات من الفيديو الرأسي يدوياً — المونتاج والتعليق الصوتي والتدقيق والمزامنة — عمل بطيء وغير ثابت، مما يعيق النشر واسع النطاق على يوتيوب."
    },
    "flow": [
      {
        "en": "Text is input, then reviewed for Arabic diacritics (Mishkal) and number formatting",
        "ar": "إدخال النص ثم تدقيقه لغوياً وإضافة التشكيل (Mishkal) وتفقيط الأرقام"
      },
      {
        "en": "Audio engineering generates narration via Edge-TTS and masters levels; visual media are fetched from Wikimedia & Openverse APIs",
        "ar": "الهندسة الصوتية تولّد التعليق الصوتي عبر Edge-TTS وتضبط المستويات، مع جلب الوسائط من Wikimedia وOpenverse"
      },
      {
        "en": "FFmpeg, MoviePy and OpenCV render the vertical video with synced scenes and camera moves",
        "ar": "إخراج الفيديو الرأسي عبر FFmpeg وMoviePy وOpenCV مع مزامنة المشاهد وحركات الكاميرا"
      },
      {
        "en": "The local FastAPI panel — or Telegram — publishes directly via YouTube Data API",
        "ar": "لوحة التحكم المحلية أو تيليجرام تدير الإنتاج وترفع المقاطع مباشرة عبر YouTube Data API"
      }
    ],
    "stack": [
      "Python 3.11",
      "FastAPI",
      "Uvicorn",
      "FFmpeg",
      "MoviePy",
      "OpenCV",
      "Edge-TTS",
      "Mishkal",
      "Wikimedia & Openverse APIs",
      "YouTube Data API",
      "Telegram Bot API",
      "SQLite",
      "HTML / CSS / JS"
    ],
    "media": [
      {
        "type": "image",
        "src": "./assets/reels-console.png",
        "cover": true
      },
      {
        "type": "image",
        "src": "./assets/reels-control.png",
        "cover": false
      },
      {
        "type": "image",
        "src": "./assets/reels-gallery.png",
        "cover": false
      }
    ],
    "links": {
      "demo": null,
      "source": null
    }
  },
  {
    "id": "stylemix",
    "order": 4,
    "visible": true,
    "category": "automation",
    "featured": false,
    "title": {
      "en": "StyleMixEditor — Modular Programmatic Video Editor",
      "ar": "محرر الفيديو البرمجي المستقل (StyleMixEditor)"
    },
    "summary": {
      "en": "A modular programmatic editing tool that analyses clip rhythm, BPM and LUFS audio levels, assembles shots, images and audio tracks automatically, and renders at 1080×1920.",
      "ar": "تطوير أداة مونتاج برمجية معيارية لتحليل إيقاع المقاطع ومستويات الصوت، وتجميع اللقطات والصور والمسارات الصوتية تلقائياً وإخراجها بجودة عالية (1080×1920)."
    },
    "bullets": [
      {
        "en": "Runs as a standalone CLI/API module or embedded inside larger production pipelines.",
        "ar": "قابلة للعمل كأداة مستقلة عبر CLI/API أو كوحدة برمجية مدمجة داخل الأنظمة الأخرى."
      }
    ],
    "challenge": {
      "en": "Assembling clips to a consistent rhythm and exporting vertical 1080×1920 output takes repetitive manual editing work for every new batch of material.",
      "ar": "تجميع المقاطع بإيقاع متسق وإخراج الفيديو الرأسي بدقة 1080×1920 يتطلب عمل مونتاج يدوي متكرر مع كل دفعة جديدة من المواد."
    },
    "flow": [
      {
        "en": "Reference edits, raw clips, images and audio tracks are loaded into the analyzer",
        "ar": "تحميل مقاطع المرجع واللقطات والصور والمسارات الصوتية إلى وحدة التحليل"
      },
      {
        "en": "FFprobe and NumPy profiling extracts shot durations, BPM and LUFS loudness targets",
        "ar": "تحليل الإيقاع عبر FFprobe وNumPy لاستخراج مدة اللقطات وسرعة الإيقاع ومستوى الصوت"
      },
      {
        "en": "The assembler stitches shots, transitions and audio tracks automatically via FFmpeg at 1080×1920",
        "ar": "وحدة التجميع تدمج اللقطات والمسارات الصوتية وتُخرج الفيديو النهائي بدقة 1080×1920 عبر FFmpeg"
      },
      {
        "en": "Exposes a modular Python CLI/API usable standalone or embedded in external systems",
        "ar": "توفر واجهة CLI/API معيارية للعمل بشكل مستقل أو مدمج داخل أنظمة الإنتاج الأخرى"
      }
    ],
    "stack": [
      "Python 3.11",
      "FFmpeg / FFprobe",
      "NumPy",
      "Audio/Video Processing",
      "Modular CLI / API"
    ],
    "media": [],
    "links": {
      "demo": null,
      "source": null
    }
  },
  {
    "id": "api-gateway",
    "order": 5,
    "visible": true,
    "category": "backend",
    "featured": false,
    "title": {
      "en": "Unified API Gateway",
      "ar": "بوابة التوجيه الموحدة للخدمات البرمجية (Unified API Gateway)"
    },
    "summary": {
      "en": "A local server that pools the keys of several cloud service providers behind a single endpoint, ordering by speed and switching instantly on failure so the service keeps running.",
      "ar": "بناء خادم محلي يجمع مفاتيح عدة مزودي خدمات سحابية في نقطة اتصال واحدة، مع ترتيب ذكي حسب السرعة والتبديل التلقائي الفوري عند الأعطال لضمان استمرارية الخدمة."
    },
    "bullets": [
      {
        "en": "Single local RESTful endpoint with SSE streaming, httpx async client pooling and SQLite quota/usage tracking.",
        "ar": "نقطة اتصال محلية موحدة تدعم البث المباشر SSE وتجميع الطلبات غير المتزامنة عبر httpx وتتبع الاستهلاك في SQLite."
      },
      {
        "en": "Instant automatic failover across backup providers on 429/5xx/timeouts to maintain 99.9% uptime.",
        "ar": "تبديل تلقائي فوري بين المزودين عند أخطاء الضغط أو الانقطاع لضمان استمرارية العمل بنسبة 99.9% دون توقف."
      }
    ],
    "challenge": {
      "en": "Relying on a single cloud service provider means that one outage or slow response breaks every process that depends on it.",
      "ar": "الاعتماد على مزود خدمات سحابية واحد يعني أن أي عطل أو استجابة بطيئة من جانبه تُسقط كل العمليات المعتمدة عليه."
    },
    "flow": [
      {
        "en": "Keys from several cloud service providers are pooled behind a single local FastAPI endpoint",
        "ar": "تُجمع مفاتيح عدة مزودي خدمات سحابية خلف نقطة اتصال محلية واحدة على FastAPI"
      },
      {
        "en": "Providers are ranked by live latency and quota health on every request",
        "ar": "ترتيب المزودين حسب سرعة الاستجابة الفعلية وحالة الحصة في كل طلب"
      },
      {
        "en": "On failure or rate limit, the Auto-Failover Router switches instantly to the next healthy provider",
        "ar": "عند العطل أو نفاد الحصة، يقوم موجّه التبديل التلقائي بالتحويل الفوري إلى المزود البديل"
      },
      {
        "en": "Requests keep flowing via REST and SSE streams without interrupting dependent services",
        "ar": "تستمر الطلبات عبر REST وبث SSE دون انقطاع للأنظمة والخدمات المعتمدة"
      }
    ],
    "stack": [
      "Python 3.11",
      "FastAPI",
      "Uvicorn",
      "AsyncIO",
      "httpx",
      "SQLite",
      "RESTful APIs",
      "SSE Streaming",
      "Auto-Failover Router",
      "HTML / CSS / JS"
    ],
    "media": [
      {
        "type": "image",
        "src": "./assets/mowjih-overview.png",
        "cover": true
      }
    ],
    "links": {
      "demo": null,
      "source": null
    }
  },
  {
    "id": "masterpc",
    "order": 6,
    "visible": true,
    "category": "automation",
    "featured": false,
    "title": {
      "en": "MasterPC_Agent — Desktop Automation & Remote Maintenance",
      "ar": "نظام أتمتة بيئة العمل والصيانة عن بُعد (MasterPC_Agent)"
    },
    "summary": {
      "en": "An automation agent for Windows that runs silently in the background via VBScript: managing coding tasks, running automated Pytest checks, and keeping backups.",
      "ar": "تطوير وكيل أتمتة لنظام Windows يعمل بصمت في الخلفية عبر VBScript لإدارة المهام البرمجية، وتشغيل الاختبارات تلقائياً، وحفظ النسخ الاحتياطية."
    },
    "bullets": [
      {
        "en": "Remote control and live system monitoring panel over Telegram and Telethon with persistent SQLite job queues.",
        "ar": "لوحة تحكم ومراقبة لحظية عبر Telegram وTelethon مع قائمة مهام دائمة في قاعدة بيانات SQLite."
      }
    ],
    "challenge": {
      "en": "Watching over a desktop coding machine — tasks, tests, backups — requires someone physically present or manual checks at fixed times.",
      "ar": "الإشراف على جهاز العمل البرمجي — المهام والاختبارات والنسخ الاحتياطي — يتطلب وجود شخص فعلياً أو فحوصات يدوية في مواعيد محددة."
    },
    "flow": [
      {
        "en": "The agent launches silently in the Windows background via VBScript with single-instance locking",
        "ar": "ينطلق الوكيل بصمت في الخلفية على Windows عبر VBScript مع قفل لمنع تكرار التشغيل"
      },
      {
        "en": "Desktop workflows and coding tasks are executed via PyAutoGUI/pywinauto and verified with Pytest",
        "ar": "تنفيذ مهام سطح المكتب والأتمتة عبر PyAutoGUI وpywinauto وتشغيل اختبارات Pytest تلقائياً"
      },
      {
        "en": "Task states and rotating backups are persisted reliably in SQLite",
        "ar": "حفظ حالة المهام والنسخ الاحتياطية الدورية بأمان في قاعدة بيانات SQLite"
      },
      {
        "en": "The Telegram & Telethon panel provides remote control and live monitoring from anywhere",
        "ar": "لوحة Telegram وTelethon تمنح التحكم والمراقبة اللحظية عن بُعد من أي مكان"
      }
    ],
    "stack": [
      "Python 3.11",
      "Windows Automation",
      "PyAutoGUI / pywinauto",
      "Telethon",
      "Telegram Bot API",
      "SQLite",
      "VBScript",
      "Automated Testing (Pytest)"
    ],
    "media": [],
    "links": {
      "demo": null,
      "source": null
    }
  },
  {
    "id": "transport-manager",
    "order": 7,
    "visible": true,
    "category": "desktop",
    "featured": false,
    "title": {
      "en": "Transport Manager — Fleet, Loading Orders & Driver Accounting",
      "ar": "نظام إدارة النقل وحسابات السائقين (Transport Manager)"
    },
    "summary": {
      "en": "A packaged Windows desktop application with an RTL Arabic interface for managing fleet vehicles, drivers, loading orders, driver custody settlement, receipts/payments and operational reports.",
      "ar": "تطبيق سطح مكتب متكامل لنظام Windows بواجهة عربية RTL لإدارة أسطول النقل، والسائقين، وأوامر التحميل، وعهد السائقين وتسويتها، وسندات القبض والصرف، والتقارير التشغيلية."
    },
    "bullets": [
      {
        "en": "Sandboxed Electron IPC architecture with SQLite migrations, ExcelJS report export and built-in backup/restore.",
        "ar": "معمارية Electron معزولة عبر IPC مع ترحيل قواعد بيانات SQLite وتصدير التقارير عبر ExcelJS ونظام نسخ احتياطي واستعادة."
      }
    ],
    "challenge": {
      "en": "Managing loading orders, driver wages, trip custody advances and vehicle expenses across paper logs makes end-of-period settlement and audit slow and error-prone.",
      "ar": "إدارة أوامر التحميل وأجور السائقين وعهد الرحلات ومصروفات السيارات عبر دفاتر ورقية تجعل التسوية والمطابقة المالية بطيئة وعرضة للأخطاء."
    },
    "flow": [
      {
        "en": "Master records for clients, drivers, vehicles, destinations and routes are stored in SQLite",
        "ar": "حفظ البيانات الأساسية للعملاء والسائقين والسيارات والأماكن وخطوط السير في SQLite"
      },
      {
        "en": "Loading orders track shipments, driver wages and trip custody advances with settlement workflows",
        "ar": "متابعة أوامر التحميل وأجور السائقين وعهد الرحلات ومصروفاتها حتى التسوية الكاملة"
      },
      {
        "en": "Receipts, payments and financial account statements stay synchronized via typed IPC services",
        "ar": "تزامن سندات القبض والصرف وكشوف الحسابات المالية عبر خدمات IPC منظمة"
      },
      {
        "en": "Operational reports export cleanly to ExcelJS workbooks with full database backup & restore",
        "ar": "تصدير التقارير التشغيلية عبر ExcelJS مع ميزة النسخ الاحتياطي والاستعادة الشاملة"
      }
    ],
    "stack": [
      "Electron",
      "TypeScript",
      "Vite",
      "SQLite",
      "ExcelJS",
      "IPC Architecture",
      "RTL Arabic UI"
    ],
    "media": [],
    "links": {
      "demo": null,
      "source": null
    }
  }
];
