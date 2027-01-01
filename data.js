/* =========================================================
   EDIT YOUR CONTENT HERE — no need to touch index.html or script.js
   Every text is { en: "...", ar: "..." }.
   Anything marked  (EDIT)  is a placeholder you still need to fill in.
   Source of truth: your resume PDF (Moataz Younes).
   ========================================================= */

const DATA = {
  /* ---------- Personal info ---------- */
  person: {
    name:     { en: "Moataz Younes", ar: "معتز يونس" },
    title:    { en: "Technical Office Engineer | Roads & Infrastructure",
                ar: "مهندس مكتب فني | طرق وبنية تحتية" },
    location: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    email:    "moatazjon@gmail.com",
    phone:    "+20 101 001 2564",
    phone2:   "+20 111 555 6496",
    whatsapp: "201010012564",                                   // digits only, with country code (uses your primary number)
    linkedin: "https://www.linkedin.com/in/moatazyoun/",
    github:   "https://github.com/moatazyoun",
    facebook: "https://www.facebook.com/MOATAZJON",
    cv: { en: "assets/cv/Moataz-Younes-CV.pdf", ar: "" }  // add an Arabic CV later: "assets/cv/....pdf"
  },

  /* ---------- Hero stats ---------- */
  stats: [
    { value: "4+",  label: { en: "Years of experience",       ar: "سنوات خبرة" } },
    { value: "50+", label: { en: "km of paved corridor",      ar: "كم طرق مرصوفة" } },
    { value: "3",   label: { en: "Software products",         ar: "منتجات برمجية" } }
  ],

  /* ---------- About (from your resume summary) ---------- */
  about: {
    paragraphs: [
      { en: "Technical Office Engineer with solid experience in road and infrastructure projects, including urban highways, industrial roads, road maintenance works and public parking facilities.",
        ar: "مهندس مكتب فني بخبرة قوية في مشروعات الطرق والبنية التحتية، تشمل الطرق الحضرية السريعة والطرق الصناعية وأعمال صيانة الطرق ومواقف السيارات العامة." },
      { en: "Strong background in quantity take-offs, BOQ preparation, shop-drawing review, cost estimation and technical coordination with consultants and governmental authorities — supporting large-scale projects in compliance with approved drawings, specifications and applicable codes.",
        ar: "خلفية قوية في حصر الكميات وإعداد جداول الكميات (BOQ) ومراجعة الشوب دروينج وتقدير التكاليف والتنسيق الفني مع الاستشاريين والجهات الحكومية، لدعم المشروعات الكبرى بما يتوافق مع المخططات المعتمدة والمواصفات والأكواد." },
      { en: "I also build software: PharmaDex, an Egyptian medicines and pharmacy app; ERPDEX, a construction ERP for contracting companies; and CADex, a CAD tool in development — because I know first-hand which tools the job actually needs.",
        ar: "وبصمم وببني برمجيات كمان: PharmaDex تطبيق أدوية وصيدليات مصري، وERPDEX نظام ERP لشركات المقاولات، وCADex أداة رسم هندسي قيد التطوير — لأني عارف بنفسي إيه الأدوات اللي الشغل محتاجها فعلًا." }
    ],
    facts: [
      { icon: "pin",    k: { en: "Based in",  ar: "المقر" },      v: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" } },
      { icon: "gov",    k: { en: "Current",   ar: "حاليًا" },     v: { en: "Fawzy Al-Refaey General Contracting & Roads Construction", ar: "فوزي الرفاعي للمقاولات العامة وإنشاء الطرق" } },
      { icon: "cap",    k: { en: "Education", ar: "التعليم" },    v: { en: "B.Sc. Civil Engineering — Alexandria University", ar: "بكالوريوس هندسة مدنية — جامعة الإسكندرية" } },
      { icon: "globe",  k: { en: "Languages", ar: "اللغات" },     v: { en: "Arabic (native), English (professional)", ar: "العربية (لغة أم)، الإنجليزية (احترافي)" } },
      { icon: "shield", k: { en: "Military service", ar: "الخدمة العسكرية" }, v: { en: "Completed", ar: "أُنهيت" } },
      { icon: "arrow",  k: { en: "Open to",   ar: "متاح لـ" },    v: { en: "Opportunities in the Gulf region and Egypt", ar: "فرص في منطقة الخليج ومصر" } }
    ]
  },

  /* ---------- Experience timeline (from your resume) ---------- */
  experience: [
    {
      period: { en: "02/2023 — Present", ar: "02/2023 — الآن" },
      role:   { en: "Technical Office Engineer", ar: "مهندس مكتب فني" },
      org:    { en: "Fawzy Al-Refaey General Contracting & Roads Construction · Egypt", ar: "فوزي الرفاعي للمقاولات العامة وإنشاء الطرق · مصر" },
      points: [
        { en: "Technical Office Engineer on multiple road and infrastructure projects executed by the same contractor at different locations across Egypt, under various governmental authorities.", ar: "مهندس مكتب فني في عدة مشروعات طرق وبنية تحتية نفذها نفس المقاول في مواقع مختلفة بمصر تحت إشراف جهات حكومية متعددة." },
        { en: "Preparing and reviewing BOQs, detailed quantity take-offs and cost estimates.", ar: "إعداد ومراجعة جداول الكميات (BOQ) وحصر الكميات التفصيلي وتقديرات التكاليف." },
        { en: "Reviewing shop drawings, road cross-sections, profiles and pavement structures, plus technical specifications and method statements.", ar: "مراجعة الشوب دروينج والقطاعات العرضية والقطاعات الطولية وطبقات الرصف، والمواصفات الفنية وطرق التنفيذ (Method Statements)." },
        { en: "Preparing as-built drawings, final quantity statements, technical reports, progress documentation and official correspondence.", ar: "إعداد رسومات As-Built والكميات النهائية والتقارير الفنية ومستندات التقدم والمراسلات الرسمية." },
        { en: "Technical coordination with consultants and governmental authorities, ensuring compliance with approved drawings, specifications and Egyptian codes.", ar: "التنسيق الفني مع الاستشاريين والجهات الحكومية، مع ضمان الالتزام بالمخططات المعتمدة والمواصفات والكود المصري." }
      ]
    },
    {
      period: { en: "10/2021 — 12/2022", ar: "10/2021 — 12/2022" },
      role:   { en: "Technical Office Engineer (Military Service)", ar: "مهندس مكتب فني (الخدمة العسكرية)" },
      org:    { en: "Engineering Authority of the Egyptian Armed Forces · Egypt", ar: "الهيئة الهندسية للقوات المسلحة · مصر" },
      points: [
        { en: "Technical office duties on national infrastructure projects.", ar: "مهام المكتب الفني في مشروعات البنية التحتية القومية." },
        { en: "Prepared quantity take-offs, BOQs and detailed technical reports.", ar: "إعداد حصر الكميات وجداول الكميات والتقارير الفنية التفصيلية." },
        { en: "Supported design and execution stages using AutoCAD, Civil 3D and Excel, under strict technical standards and high-pressure conditions.", ar: "دعم مراحل التصميم والتنفيذ باستخدام AutoCAD وCivil 3D وExcel، وفق معايير فنية صارمة وتحت ضغط عمل عالٍ." }
      ]
    },
    {
      period: { en: "Education", ar: "التعليم" },
      role:   { en: "Bachelor of Civil Engineering", ar: "بكالوريوس الهندسة المدنية" },
      org:    { en: "Faculty of Engineering — Alexandria University", ar: "كلية الهندسة — جامعة الإسكندرية" },
      points: [
        { en: "Graduation project: Steel Structure Design — grade Excellent.", ar: "مشروع التخرج: تصميم منشأ معدني — بتقدير ممتاز." }
      ]
    }
  ],

  /* ---------- Skills (from your resume) ---------- */
  skills: [
    { icon: "road", title: { en: "Civil & Roads", ar: "المدني والطرق" },
      items: [
        { en: "Quantity take-off & BOQ preparation", ar: "حصر الكميات وإعداد BOQ" },
        { en: "Cost estimation & final accounts", ar: "تقدير التكاليف والمستخلصات الختامية" },
        { en: "Shop drawings review", ar: "مراجعة الشوب دروينج" },
        { en: "Roads & pavement works", ar: "أعمال الطرق والرصف" },
        { en: "As-built drawings", ar: "رسومات As-Built" },
        { en: "Technical reports & documentation", ar: "التقارير والتوثيق الفني" },
        { en: "Coordination with consultants & authorities", ar: "التنسيق مع الاستشاريين والجهات" },
        { en: "AASHTO standards", ar: "معايير AASHTO" }
      ] },
    { icon: "code", title: { en: "Software & Tools", ar: "البرمجة والأدوات" },
      items: ["AutoCAD", "Civil 3D", "Excel", "Word", "PowerPoint", "Adobe Photoshop", "Rust", "TypeScript", "React", "Node.js", "GIS / KML"] },
    { icon: "people", title: { en: "Strengths", ar: "نقاط القوة" },
      items: [
        { en: "Detail oriented", ar: "دقة في التفاصيل" },
        { en: "Technical & analytical", ar: "قدرة فنية وتحليلية" },
        { en: "Problem solving", ar: "حل المشكلات" },
        { en: "Effective communication", ar: "تواصل فعّال" },
        { en: "Adaptable to large-scale projects", ar: "التكيف مع المشروعات الكبرى" },
        { en: "Arabic (native) · English (professional)", ar: "العربية (لغة أم) · الإنجليزية (احترافي)" }
      ] }
  ],

  /* ---------- Software ----------
     Three products: PharmaDex, ERPDEX, CADex.
     mark: ["Pharma","Dex"] renders the name two-tone (second part in the product colour).
     image: "" shows a placeholder until you add a screenshot path.                    */
  software: [
    {
      id: "pharmadex", color: { d: "#4FC9A0", l: "#0B7A59" }, mark: ["Pharma", "Dex"],
      title: { en: "PharmaDex", ar: "PharmaDex" },
      tag: { en: "Pharmacy", ar: "صيدلة" },
      short: { en: "An Egyptian medicines and pharmacy app: a medicines database with dosing, interactions and prices in one place.", ar: "تطبيق أدوية وصيدليات مصري: قاعدة بيانات أدوية بالجرعات والتفاعلات والأسعار في مكان واحد." },
      status: { key: "dev", en: "In development", ar: "قيد التطوير" },
      desc: { en: "An Egyptian medicines and pharmacy app built around a structured database of the medicines available on the Egyptian market.",
              ar: "تطبيق أدوية وصيدليات مصري مبني حوالين قاعدة بيانات منظمة للأدوية المتوفرة في السوق المصري." },
      details: { en: "PharmaDex brings the Egyptian medicines market into one app: each product with its dosage forms and strengths, dosing information, drug interactions and prices, so pharmacists and patients can find a reliable answer fast instead of searching across scattered sources. The data is curated and reviewed product by product, in Arabic and English.",
                 ar: "PharmaDex بيجمع سوق الدواء المصري في تطبيق واحد: كل منتج بأشكاله الصيدلية وتركيزاته ومعلومات الجرعات والتفاعلات الدوائية والأسعار، عشان الصيدلي والمريض يلاقوا إجابة موثوقة بسرعة بدل البحث في مصادر متفرقة. البيانات بتتجمع وتتراجع منتج منتج، بالعربي والإنجليزي." },
      features: [
        { en: "Database of medicines on the Egyptian market, with dosage forms and strengths", ar: "قاعدة بيانات لأدوية السوق المصري بالأشكال الصيدلية والتركيزات" },
        { en: "Dosing information per product", ar: "معلومات الجرعات لكل منتج" },
        { en: "Drug–drug interaction checking", ar: "فحص التفاعلات بين الأدوية" },
        { en: "Medicine prices kept up to date", ar: "أسعار أدوية محدّثة" },
        { en: "Bilingual Arabic / English data", ar: "بيانات ثنائية اللغة عربي / إنجليزي" }
      ],
      meta: [
        { k: { en: "Domain", ar: "المجال" }, v: { en: "Egyptian medicines & pharmacies", ar: "الأدوية والصيدليات في مصر" } },
        { k: { en: "Data", ar: "البيانات" }, v: { en: "Medicines, dosing, interactions, prices", ar: "أدوية وجرعات وتفاعلات وأسعار" } }
      ],
      stack: ["Android", "Medicines DB", "Dosing", "Interactions"],
      image: "data:image/jpeg;base64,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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAV5FUy0AFzkUKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9k=", gallery: [], live: "", github: ""
    },
    {
      id: "erpdex", color: { d: "#E3BE4A", l: "#8A6D00" }, mark: ["ERP", "DEX"],
      title: { en: "ERPDEX", ar: "ERPDEX" },
      tag: { en: "Construction ERP", ar: "مقاولات" },
      short: { en: "A live construction ERP: accounting, payment certificates, BOQs, inventory and payroll for contracting companies.", ar: "نظام ERP مقاولات شغال فعليًا: محاسبة ومستخلصات ومقايسات ومخزون ورواتب لشركات المقاولات." },
      status: { key: "live", en: "Live", ar: "منشور وشغال" },
      desc: { en: "A construction ERP platform for contracting companies, live on the web.",
              ar: "منصة ERP لشركات المقاولات، منشورة وشغالة على الويب." },
      details: { en: "ERPDEX runs the back office of a contracting company in one web platform: accounting, client and subcontractor payment certificates (مستخلصات), bills of quantities (مقايسات), inventory and payroll. It is live at erpdex-app.vercel.app, with a React + TypeScript frontend and Neon Postgres as the database.",
                 ar: "ERPDEX بيدير شغل شركات المقاولات من منصة ويب واحدة: المحاسبة، ومستخلصات العملاء ومقاولي الباطن، والمقايسات، والمخزون، والرواتب. المنصة منشورة وشغالة على erpdex-app.vercel.app، بواجهة React وTypeScript وقاعدة بيانات Neon Postgres." },
      features: [
        { en: "Accounting for contracting companies", ar: "محاسبة لشركات المقاولات" },
        { en: "Payment certificates (مستخلصات) for clients and subcontractors", ar: "مستخلصات للعملاء ومقاولي الباطن" },
        { en: "Bills of quantities (مقايسات) and project items", ar: "مقايسات وبنود مشروعات" },
        { en: "Inventory and warehouse tracking", ar: "مخزون ومتابعة مخازن" },
        { en: "Payroll for staff and site workers", ar: "رواتب للموظفين وعمال المواقع" }
      ],
      meta: [
        { k: { en: "Frontend", ar: "الواجهة" }, v: { en: "React, TypeScript", ar: "React وTypeScript" } },
        { k: { en: "Database", ar: "قاعدة البيانات" }, v: { en: "Neon Postgres", ar: "Neon Postgres" } },
        { k: { en: "Hosting", ar: "الاستضافة" }, v: { en: "Vercel", ar: "Vercel" } }
      ],
      stack: ["React", "TypeScript", "Neon Postgres", "Vercel"],
      image: "", gallery: [], live: "https://erpdex-app.vercel.app", github: ""
    },
    {
      id: "cadex", color: { d: "#A78BFA", l: "#6B46D8" }, mark: ["CAD", "ex"],
      title: { en: "CADex", ar: "CADex" },
      tag: { en: "CAD", ar: "رسم هندسي" },
      short: { en: "An AI-powered AutoCAD alternative for Windows and macOS, fast and Mac-styled — in development.", ar: "بديل أوتوكاد بالذكاء الاصطناعي لويندوز وماك، سريع وبواجهة بطابع macOS — قيد التطوير." },
      status: { key: "dev", en: "In development", ar: "قيد التطوير" },
      desc: { en: "An AI-powered alternative to AutoCAD, built in Rust for Windows and macOS, with a fast, freeze-free engine and a unified macOS-style interface.",
              ar: "بديل لأوتوكاد بالذكاء الاصطناعي، مبني بلغة Rust لويندوز وماك، بمحرك سريع بدون تهنيج وواجهة موحّدة بطابع macOS." },
      details: { en: "CADex is a CAD application for engineers who want AutoCAD-class drafting without the weight. It is written in Rust with an immediate-mode UI (egui) on top of a GPU renderer (wgpu), so large drawings stay responsive. The interface is being designed as one coherent system that looks and behaves like a native macOS app, on both Windows and macOS.",
                 ar: "CADex برنامج CAD للمهندسين اللي عايزين رسم بمستوى أوتوكاد من غير تقل. مكتوب بلغة Rust بواجهة immediate-mode (egui) فوق محرك رسم بالـ GPU (wgpu)، فالرسومات الكبيرة تفضل سريعة. الواجهة بتتصمم كنظام واحد متماسك شكله وسلوكه شبه تطبيقات macOS الأصلية على ويندوز وماك." },
      features: [
        { en: "AI-powered drafting assistance built into a CAD workflow", ar: "مساعد رسم بالذكاء الاصطناعي مدمج في سير عمل الـ CAD" },
        { en: "One unified UI that matches macOS look and interaction", ar: "واجهة واحدة موحّدة تطابق شكل وتفاعل macOS" },
        { en: "Four identical themes: Normal, Light, Liquid Glass Light and Liquid Glass Dark", ar: "أربع ثيمات بنفس التصميم: Normal وLight وLiquid Glass Light وLiquid Glass Dark" },
        { en: "Hideable / collapsible menus with defined motion rules for when they show and hide", ar: "قوائم قابلة للإخفاء والطي بقواعد حركة محددة لظهورها واختفائها" },
        { en: "GPU-accelerated rendering with wgpu", ar: "رسم متسارع بالـ GPU عبر wgpu" },
        { en: "Engine and logic changes aimed at fast, freeze-free performance on large drawings", ar: "تعديلات في المحرك والمنطق لأداء سريع بدون تهنيج مع الرسومات الكبيرة" }
      ],
      meta: [
        { k: { en: "Platforms", ar: "المنصات" }, v: { en: "Windows, macOS", ar: "ويندوز، ماك" } },
        { k: { en: "Built with", ar: "المبني بـ" }, v: { en: "Rust, egui, wgpu", ar: "Rust وegui وwgpu" } },
        { k: { en: "My role", ar: "دوري" }, v: { en: "Product design & development", ar: "تصميم المنتج وتطويره" } }
      ],
      stack: ["Rust", "egui", "wgpu", "AI"],
      image: "", gallery: [], live: "", github: ""
    }
  ],

  /* ---------- Civil projects (from your resume; add photos via image: "...") ---------- */
  civilCategories: [
    { key: "all",        en: "All",                 ar: "الكل" },
    { key: "highway",    en: "Roads & Highways",    ar: "طرق وطرق سريعة" },
    { key: "industrial", en: "Industrial Roads",    ar: "طرق صناعية" },
    { key: "parking",    en: "Parking & Maintenance", ar: "مواقف وصيانة" }
  ],
  civil: [
    { cat: "highway", image: "",
      loc:    { lat: 31.155, lng: 29.885, z: 13, approx: true, place: { en: "Alexandria — Mahmoudia Axis (Rakta canal to Dekheila)", ar: "الإسكندرية — محور المحمودية (من ترعة راكتا حتى الدخيلة)" } },
      name:   { en: "Mahmoudia Axis Development — Alexandria", ar: "تطوير محور المحمودية — الإسكندرية" },
      period: { en: "02/2023 – 06/2024", ar: "02/2023 – 06/2024" },
      client: { en: "Engineering Authority of the Egyptian Armed Forces", ar: "الهيئة الهندسية للقوات المسلحة" },
      scope:  { en: "Urban highway development — major urban traffic corridor", ar: "تطوير طريق حضري سريع — محور مروري رئيسي" },
      role:   { en: "BOQs, quantity take-offs, shop drawings, alignment / level / pavement review", ar: "جداول الكميات وحصر الكميات والشوب دروينج ومراجعة المحاور والمناسيب وطبقات الرصف" } },
    { cat: "highway", image: "",
      loc:    { lat: 30.935, lng: 29.74, z: 12, approx: true, place: { en: "West Alexandria — near Borg El Arab Airport", ar: "غرب الإسكندرية — بالقرب من مطار برج العرب" } },
      name:   { en: "Western Arc — Major General Omar Suleiman Axis", ar: "القوس الغربي — محور اللواء عمر سليمان" },
      period: { en: "06/2024 – 09/2025", ar: "06/2024 – 09/2025" },
      client: { en: "Central Coast Reconstruction Authority", ar: "هيئة تعمير الساحل المركزي" },
      scope:  { en: "Primary road & infrastructure development", ar: "تطوير طريق رئيسي وبنية تحتية" },
      role:   { en: "Quantities, cost estimates, drawing & method review, road geometry and pavement issues", ar: "الكميات وتقدير التكاليف ومراجعة المخططات وطرق التنفيذ ومشكلات هندسة الطريق والرصف" } },
    { cat: "industrial", image: "",
      loc:    { lat: 30.865, lng: 29.585, z: 13, approx: true, place: { en: "Borg El Arab City, Alexandria", ar: "مدينة برج العرب، الإسكندرية" } },
      name:   { en: "Industrial Roads — Borg El Arab City", ar: "الطرق الصناعية — مدينة برج العرب" },
      period: { en: "09/2025 – Present", ar: "09/2025 – الآن" },
      client: { en: "Borg El Arab New City Authority", ar: "جهاز مدينة برج العرب الجديدة" },
      scope:  { en: "Industrial road networks", ar: "شبكات طرق صناعية" },
      role:   { en: "BOQs & tender documents, shop-drawing review, as-built drawings and final quantities", ar: "جداول الكميات ومستندات المناقصات ومراجعة الشوب دروينج ورسومات As-Built والكميات النهائية" } },
    { cat: "parking", image: "",
      loc:    { lat: 30.849, lng: 29.612, z: 14, approx: true, place: { en: "Borg El Arab City, Alexandria", ar: "مدينة برج العرب، الإسكندرية" } },
      name:   { en: "Road Maintenance & Public Parking Garages — Borg El Arab City", ar: "صيانة الطرق ومواقف السيارات العامة — مدينة برج العرب" },
      period: { en: "09/2025 – Present", ar: "09/2025 – الآن" },
      client: { en: "Borg El Arab New City Authority", ar: "جهاز مدينة برج العرب الجديدة" },
      scope:  { en: "Road maintenance works and public parking garages", ar: "أعمال صيانة الطرق ومواقف السيارات العامة" },
      role:   { en: "Technical studies & quantities; participated in garage layouts and traffic circulation design and construction", ar: "الدراسات الفنية والكميات؛ والمشاركة في تصميم وتنفيذ تخطيط الجراجات والحركة المرورية" } }
  ]
};

/* ---------- UI strings ---------- */
const I18N = {
  en: {
    skip: "Skip to content", nav_about: "About", nav_experience: "Experience", nav_skills: "Skills", nav_software: "Software", nav_projects: "Projects", nav_contact: "Contact",
    hero_eyebrow: "Civil Engineer · Software Builder", hero_hi: "Hi, I'm",
    hero_lead: "I deliver BOQs, quantities and shop-drawing reviews for roads and infrastructure — and build the software that makes the technical office faster.",
    hero_open: "Open to opportunities in the Gulf region and Egypt",
    hero_cta1: "View Projects", hero_cta2: "Download CV",
    about_h: "About me", exp_h: "Experience & education", skills_h: "Skills",
    sw_h: "Software I've built", sw_sub: "Three products — PharmaDex, ERPDEX and CADex. Drag the cards to reorder them.",
    tools_h: "More tools", feat_h: "Key features",
    pr_h: "Civil engineering projects", cv_h: "Resume",
    cv_text: "Download my full CV for the complete list of projects, responsibilities and qualifications.",
    cv_en: "English CV (PDF)", cv_ar: "Arabic CV (PDF)",
    ct_h: "Let's talk", f_name: "Name", f_email: "Email", f_msg: "Message", f_send: "Send message",
    rights: "All rights reserved.", live: "Live site", code: "Source", details: "Details", sites: "Websites",
    role: "My work", client: "Authority", scope: "Scope", period: "Period", mail_sub: "Message from your portfolio",
    contact_email: "Email", contact_phone: "Phone", contact_phone2: "Secondary phone", contact_wa: "WhatsApp", contact_li: "LinkedIn", contact_gh: "GitHub", contact_fb: "Facebook", contact_loc: "Location",
    soon: "Screenshot coming soon",
    hl_h: "My software products", map_m: "Map", map_s: "Satellite", open_map: "Open in Google Maps", loc: "Location", approx: "Approximate location", show_map: "Show on map", drag: "Drag to reorder"
  },
  ar: {
    skip: "تخطي إلى المحتوى", nav_about: "نبذة", nav_experience: "الخبرات", nav_skills: "المهارات", nav_software: "البرمجيات", nav_projects: "المشروعات", nav_contact: "تواصل",
    hero_eyebrow: "مهندس مدني · مطوّر برمجيات", hero_hi: "أهلًا، أنا",
    hero_lead: "بجهّز جداول الكميات وحصر الكميات ومراجعة الشوب دروينج لمشروعات الطرق والبنية التحتية، وببني البرمجيات اللي بتسرّع شغل المكتب الفني.",
    hero_open: "متاح لفرص في منطقة الخليج ومصر",
    hero_cta1: "شاهد المشروعات", hero_cta2: "تحميل السيرة الذاتية",
    about_h: "نبذة عني", exp_h: "الخبرات والتعليم", skills_h: "المهارات",
    sw_h: "البرمجيات اللي عملتها", sw_sub: "ثلاثة منتجات — PharmaDex وERPDEX وCADex. اسحب الكروت لإعادة ترتيبها.",
    tools_h: "أدوات أخرى", feat_h: "أهم المميزات",
    pr_h: "مشروعات الهندسة المدنية", cv_h: "السيرة الذاتية",
    cv_text: "حمّل سيرتي الذاتية الكاملة لقائمة المشروعات والمسؤوليات والمؤهلات بالتفصيل.",
    cv_en: "السيرة الذاتية بالإنجليزي (PDF)", cv_ar: "السيرة الذاتية بالعربي (PDF)",
    ct_h: "خلّينا نتكلم", f_name: "الاسم", f_email: "البريد الإلكتروني", f_msg: "الرسالة", f_send: "إرسال الرسالة",
    rights: "جميع الحقوق محفوظة.", live: "الموقع", code: "الكود", details: "التفاصيل", sites: "المواقع",
    role: "شغلي", client: "الجهة", scope: "نطاق العمل", period: "المدة", mail_sub: "رسالة من البورتفوليو",
    contact_email: "البريد", contact_phone: "الهاتف", contact_phone2: "هاتف آخر", contact_wa: "واتساب", contact_li: "لينكدإن", contact_gh: "جيت هاب", contact_fb: "فيسبوك", contact_loc: "الموقع",
    soon: "لقطة الشاشة قريبًا",
    hl_h: "منتجاتي البرمجية", map_m: "خريطة", map_s: "قمر صناعي", open_map: "افتح في خرائط جوجل", loc: "الموقع", approx: "الموقع تقريبي", show_map: "اعرض على الخريطة", drag: "اسحب لإعادة الترتيب"
  }
};
