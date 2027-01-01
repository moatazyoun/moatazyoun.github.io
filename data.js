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
      image: "", gallery: [], live: "", github: ""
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
