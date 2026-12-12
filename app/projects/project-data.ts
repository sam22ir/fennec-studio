export const projectSlugs = ["lamsa-studio", "koupa", "bac", "lamsa", "nabdh", "masroof", "nexus"] as const;

// Shown on the home page; the salon booking app keeps its page but stays off the home page until it has its new name.
export const homeSlugs = ["lamsa-studio", "koupa", "bac", "nabdh", "masroof", "nexus"] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export interface AndroidDownload {
  version: string;
  size: string;
  url: string;
}

export interface LocalizedProject {
  name: string;
  status: string;
  category: string;
  headline: string;
  description: string;
  context: string;
  approach: readonly (readonly [string, string, string])[];
  stack: readonly string[];
  metrics: readonly (readonly [string, string])[];
  siteUrl?: string;
  siteLabel: string;
  theme: string;
  logo: string;
  android?: AndroidDownload;
}

export const projects: Record<ProjectSlug, { en: LocalizedProject; ar: LocalizedProject }> = {
  "lamsa-studio": {
    en: {
      name: "Lamsa Studio",
      status: "Live now",
      category: "AI Product Photos",
      headline: "Shot your product on the bed? Lamsa Studio turns it into a studio shot in a minute",
      description: "Lamsa Studio turns a phone photo of your product into studio shots, posters and ads, with the product kept exactly as it is. It also makes portraits, posters and stickers from your own photos",
      context: "Most Algerian sellers shoot their products on a bed or a table with a phone, and a photographer costs more than a small shop can spend. Lamsa Studio gives them a studio picture in a minute, paid in dinars",
      approach: [
        ["01", "Snap it with your phone", "Upload a phone photo of your product, or just describe the picture you want"],
        ["02", "Pick a style", "Studio shot, poster or ad, with your product's shape, colours and label kept exactly as they are"],
        ["03", "Download and post", "Make more versions, fix one with a short instruction, add your logo and colours, then post it"],
      ],
      stack: ["Web app", "AI image generation", "Chargily payments", "Arabic and English"],
      metrics: [
        ["Free", "3 pictures on sign-up"],
        ["Price", "From 35 DZD a picture"],
        ["Payment", "EDAHABIA or CIB"],
      ],
      siteUrl: "https://lamsastudio.dev",
      siteLabel: "Try Lamsa Studio free",
      theme: "lamsa-studio-theme",
      logo: "/projects/marks/lamsa-studio.svg",
    },
    ar: {
      name: "Lamsa Studio",
      status: "متاح الآن",
      category: "صور المنتجات بالذكاء الاصطناعي",
      headline: "صوّرت سلعتك فوق الفراش؟ Lamsa Studio يردّها صورة استوديو في دقيقة",
      description: "يحوّل Lamsa Studio صورة سلعتك بالهاتف إلى صور استوديو وإعلانات وملصقات، مع الحفاظ على المنتج كما هو تمامًا. ويصنع أيضًا بورتريهات وملصقات وستيكرات من صورك",
      context: "أغلب البائعين في الجزائر يصوّرون سلعهم فوق السرير أو الطاولة بالهاتف، والمصوّر المحترف يكلّف أكثر مما يتحمله محل صغير. يمنحهم Lamsa Studio صورة استوديو في دقيقة، والدفع بالدينار",
      approach: [
        ["01", "صوّرها بالهاتف", "ارفع صورة سلعتك من هاتفك، أو اكتب وصف الصورة التي تريدها"],
        ["02", "اختر الأسلوب", "صورة استوديو أو ملصق أو إعلان، مع الحفاظ على شكل المنتج وألوانه وعلامته كما هي"],
        ["03", "حمّلها وانشرها", "اصنع نسخًا أخرى، عدّل واحدة بتعليمة قصيرة، أضف شعارك وألوانك، ثم انشرها"],
      ],
      stack: ["تطبيق ويب", "توليد الصور بالذكاء الاصطناعي", "الدفع عبر Chargily", "عربي وإنجليزي"],
      metrics: [
        ["مجانًا", "3 صور عند التسجيل"],
        ["السعر", "من 35 د.ج للصورة"],
        ["الدفع", "الذهبية أو CIB"],
      ],
      siteUrl: "https://lamsastudio.dev",
      siteLabel: "جرّب Lamsa Studio مجانًا",
      theme: "lamsa-studio-theme",
      logo: "/projects/marks/lamsa-studio.svg",
    },
  },
  bac: {
    en: {
      name: "BAC Revision",
      status: "Coming soon on Google Play",
      category: "Education",
      headline: "The BAC is counting down: 5 minutes a day is enough",
      description: "A game-like revision app for 3AS students preparing the Algerian BAC: short daily lessons, hearts, XP and streaks, with a lesson path for each subject. It has 28 lessons so far, in History and Geography, Islamic sciences, English and French",
      context: "Long revision sessions are hard to keep up. Short daily lessons with a streak to protect make revising a habit, and the app keeps working with no connection",
      approach: [
        ["01", "A path for each subject", "Lessons in order for each subject and stream, following the 3AS programme"],
        ["02", "Five minutes a day", "Short lessons with hearts, XP and a daily streak, plus a daily reminder"],
        ["03", "Works offline", "Progress is saved on the phone, so revising doesn't need a connection"],
      ],
      stack: ["Expo", "React Native", "Offline-first", "Arabic RTL"],
      metrics: [
        ["Lessons", "28 so far"],
        ["Subjects", "History & Geography, Islamic sciences, English, French"],
        ["Platform", "Android, closed testing"],
      ],
      siteLabel: "Coming soon",
      theme: "bac-theme",
      logo: "/projects/marks/bac.webp",
    },
    ar: {
      name: "مراجعة البكالوريا",
      status: "قريبًا على Google Play",
      category: "التعليم",
      headline: "الباك راهو يحسب: 5 دقايق في النهار تكفي",
      description: "تطبيق مراجعة على شكل لعبة لتلاميذ 3 ثانوي المقبلين على البكالوريا: دروس يومية قصيرة، قلوب، نقاط XP وسلسلة أيام، مع مسار دروس لكل مادة. فيه حاليًا 28 درسًا في التاريخ والجغرافيا، العلوم الإسلامية، الإنجليزية والفرنسية",
      context: "جلسات المراجعة الطويلة صعب الالتزام بها. الدروس القصيرة اليومية مع سلسلة أيام تحافظ عليها تجعل المراجعة عادة، والتطبيق يعمل حتى دون إنترنت",
      approach: [
        ["01", "مسار لكل مادة", "دروس مرتبة لكل مادة وشعبة، وفق برنامج السنة الثالثة ثانوي"],
        ["02", "خمس دقائق في اليوم", "دروس قصيرة بقلوب ونقاط وسلسلة أيام، مع تذكير يومي"],
        ["03", "يعمل دون إنترنت", "يُحفظ تقدّمك على الهاتف، فلا تحتاج إلى اتصال لتراجع"],
      ],
      stack: ["Expo", "React Native", "يعمل دون إنترنت", "واجهة عربية RTL"],
      metrics: [
        ["الدروس", "28 درسًا حاليًا"],
        ["المواد", "التاريخ والجغرافيا، العلوم الإسلامية، الإنجليزية، الفرنسية"],
        ["المنصة", "أندرويد، اختبار مغلق"],
      ],
      siteLabel: "قريبًا",
      theme: "bac-theme",
      logo: "/projects/marks/bac.webp",
    },
  },
  koupa: {
    en: {
      name: "Koupa",
      status: "Closed testing on Google Play",
      category: "Local Commerce & Services",
      headline: "Tired of waiting at the barber? Book your turn in 3 taps and show a QR when you arrive",
      description: "Koupa is an Android app for booking a barber in Algeria. Customers find a shop, pick a service and a time, and check in with a QR code at the door. Barbers run their day, hours and services from the same app",
      context: "Booking a barber usually means calling ahead or waiting in a full shop. With Koupa each customer holds one confirmed booking at a time, with its time and price in dinars, and the visit is marked done when they scan in",
      approach: [
        ["01", "Find a shop", "Search by name or city and see each shop's services and prices in DZD"],
        ["02", "Pick a service and a time", "Choose a free time. Each customer keeps one upcoming booking at a time"],
        ["03", "Scan the QR at the door", "The barber's screen marks the customer present, then the visit done"],
      ],
      stack: ["Expo", "Supabase", "Firebase", "Realtime Sync"],
      metrics: [
        ["Platform", "Android"],
        ["Check-in", "QR at the door"],
        ["Prices", "In dinars (DZD)"],
      ],
      siteUrl: "https://koupa-website.pages.dev",
      siteLabel: "Visit Koupa web",
      theme: "koupa-theme",
      android: { version: "", size: "", url: "" },
      logo: "/projects/koupa-logo.webp",
    },
    ar: {
      name: "Koupa",
      status: "اختبار مغلق على Google Play",
      category: "الخدمات المحلية",
      headline: "قلقت من الصف عند الحفاف؟ احجز دورك في 3 ضغطات، وورّي QR كي توصل",
      description: "Koupa تطبيق أندرويد لحجز الحلاق في الجزائر: يجد الزبون المحل، يختار الخدمة والوقت، ويسجّل حضوره بمسح رمز QR عند الباب. ويدير الحلاق يومه وساعات عمله وخدماته من التطبيق نفسه",
      context: "حجز الحلاق يعني غالبًا الاتصال مسبقًا أو الانتظار في محل ممتلئ. مع Koupa لكل زبون حجز واحد مؤكد في كل مرة، بوقته وسعره بالدينار، وتُسجَّل الزيارة منتهية عند مسح الرمز",
      approach: [
        ["01", "ابحث عن محل", "ابحث بالاسم أو المدينة، وشاهد خدمات كل محل وأسعارها بالدينار"],
        ["02", "اختر الخدمة والوقت", "اختر وقتًا فارغًا. لكل زبون حجز قادم واحد في كل مرة"],
        ["03", "امسح الرمز عند الباب", "تسجّل شاشة الحلاق حضور الزبون، ثم انتهاء الزيارة"],
      ],
      stack: ["Expo", "Supabase", "Firebase", "مزامنة فورية"],
      metrics: [
        ["المنصة", "أندرويد"],
        ["تسجيل الحضور", "رمز QR عند الباب"],
        ["الأسعار", "بالدينار الجزائري"],
      ],
      siteUrl: "https://koupa-website.pages.dev",
      siteLabel: "زر موقع Koupa",
      theme: "koupa-theme",
      android: { version: "", size: "", url: "" },
      logo: "/projects/koupa-logo.webp",
    },
  },
  nabdh: {
    en: {
      name: "Nabdh",
      status: "Coming soon",
      category: "Healthcare Access",
      headline: "Tired of calling the clinic? See the free times and book with the doctor directly",
      description: "Nabdh is an Arabic-first app for medical appointments in Algeria. Patients find doctors and clinics by specialty and place and book a time, while doctors and clinics manage their schedules in the same app",
      context: "Today a visit often starts with several phone calls. In Nabdh every booking goes through a clinic: the patient picks the clinic, the doctor, the day and the time, then follows it in their appointments",
      approach: [
        ["01", "For patients", "Search by specialty and place, read the doctor's profile and reviews, book, and follow upcoming and past visits"],
        ["02", "For doctors", "Set schedules and days off for each clinic, and see the day's, week's and month's appointments"],
        ["03", "For clinics", "Publish the clinic, invite doctors, set closures, and manage every appointment by doctor or status"],
      ],
      stack: ["Expo React Native", "Convex Backend", "TypeScript", "Arabic RTL"],
      metrics: [
        ["For", "Patients, doctors, clinics"],
        ["Booking", "Clinic, doctor, day, time"],
        ["Platform", "Mobile app"],
      ],
      siteUrl: "https://nabdh.uk",
      siteLabel: "Visit Live Platform",
      theme: "nabdh-theme",
      logo: "/projects/nabdh-logo.webp",
    },
    ar: {
      name: "نبض",
      status: "قريبًا",
      category: "الرعاية الصحية",
      headline: "تعبت تعيّط للعيادة؟ شوف المواعيد الفارغة واحجز عند الطبيب مباشرة",
      description: "نبض تطبيق عربي أولًا لمواعيد الطبيب في الجزائر: يجد المريض الأطباء والعيادات حسب التخصص والمكان ويحجز موعده، ويدير الأطباء والعيادات جداولهم في التطبيق نفسه",
      context: "اليوم تبدأ الزيارة غالبًا بعدة مكالمات. في نبض كل حجز يمر عبر عيادة: يختار المريض العيادة والطبيب واليوم والساعة، ثم يتابع موعده في مواعيده",
      approach: [
        ["01", "للمريض", "ابحث حسب التخصص والمكان، اقرأ ملف الطبيب وتقييماته، احجز، وتابع مواعيدك القادمة والسابقة"],
        ["02", "للطبيب", "اضبط جدولك وأيام غيابك لكل عيادة، وشاهد مواعيد اليوم والأسبوع والشهر"],
        ["03", "للعيادة", "انشر صفحة العيادة، ادعُ الأطباء، حدّد أيام الإغلاق، وأدر كل المواعيد حسب الطبيب أو الحالة"],
      ],
      stack: ["Expo React Native", "Convex", "TypeScript", "واجهة عربية أصيلة"],
      metrics: [
        ["لمن", "المرضى والأطباء والعيادات"],
        ["الحجز", "العيادة، الطبيب، اليوم، الساعة"],
        ["المنصة", "تطبيق هاتف"],
      ],
      siteUrl: "https://nabdh.uk",
      siteLabel: "زر المنصة المباشرة",
      theme: "nabdh-theme",
      logo: "/projects/nabdh-logo.webp",
    },
  },
  masroof: {
    en: {
      name: "Masroof",
      status: "Coming soon",
      category: "Personal Finance",
      headline: "Where did the salary go? Masroof tells you, and everything stays on your phone",
      description: "Masroof is an offline-first personal expense tracker built for Algerian Dinar workflows, recurring bills, and savings milestones",
      context: "Managing money shouldn't feel like a math exam or require sharing bank logins. Masroof keeps your financial ledger strictly private, offline-first, and aligned with local spending habits",
      approach: [
        ["01", "Write down what comes in and goes out", "Salary in, groceries and bills out, in dinars, in a few taps"],
        ["02", "Recurring bills", "Set a monthly bill once, like rent or internet, and keep track of it every month"],
        ["03", "Savings goals", "Set a goal and see how close you are"],
      ],
      stack: ["Expo", "Local SQLite", "Offline Storage", "TypeScript"],
      metrics: [
        ["Privacy", "Your data stays on your phone"],
        ["Internet", "Not needed"],
        ["Currency", "Algerian Dinar (DZD)"],
      ],
      siteUrl: "https://masroof-legal.pages.dev",
      siteLabel: "Explore Masroof",
      theme: "masroof-theme",
      android: { version: "", size: "", url: "" },
      logo: "/projects/masarif-logo.webp",
    },
    ar: {
      name: "مصاريف",
      status: "قريبًا",
      category: "المال الشخصي",
      headline: "وين راحت الشهرية؟ Masroof يقولك، وكلش يبقى في تيليفونك",
      description: "مصاريف هو تطبيق محلي يعمل بدون إنترنت لتتبع المصروفات، وإدارة الميزانية بالدينار الجزائري، وحماية أهداف الادخار",
      context: "إدارة المصاريف اليومية يجب أن تكون بسيطة ومطمئنة دون الحاجة لمشاركة حسابات بنكية. يحتفظ مصاريف ببياناتك محلياً بشكل آمن تماماً",
      approach: [
        ["01", "سجّل ما يدخل وما يخرج", "الشهرية تدخل، والمشتريات والفواتير تخرج، بالدينار وفي بضع ضغطات"],
        ["02", "الفواتير الشهرية", "أضف فاتورة شهرية مرة واحدة، مثل الكراء أو الإنترنت، وتابعها كل شهر"],
        ["03", "أهداف الادخار", "حدّد هدفًا وشاهد كم اقتربت منه"],
      ],
      stack: ["Expo", "SQLite بدون إنترنت", "تخزين محلي", "TypeScript"],
      metrics: [
        ["الخصوصية", "بياناتك تبقى في هاتفك"],
        ["الإنترنت", "غير مطلوب"],
        ["العملة", "الدينار الجزائري (د.ج)"],
      ],
      siteUrl: "https://masroof-legal.pages.dev",
      siteLabel: "استكشف مصاريف",
      theme: "masroof-theme",
      android: { version: "", size: "", url: "" },
      logo: "/projects/masarif-logo.webp",
    },
  },
  lamsa: {
    en: {
      name: "Lamsa",
      status: "Early release",
      category: "Beauty & Salon Booking",
      headline: "Find a trusted salon and book your time without a call",
      description: "Lamsa is an Arabic-first Android app for women's beauty salons in Algeria: customers see real availability and book a specialist, and salons run their day from one place",
      context: "Booking a salon usually means messages, calls, and waiting for a reply. Lamsa shows genuine openings per specialist, prices in DZD, and a clear record for both sides",
      approach: [
        ["01", "Real availability", "Browse salons by city and service, then choose a specialist and an open time with no account needed to look around"],
        ["02", "Salon day in one place", "Owners set working hours, services, prices, and team, then follow today's appointments and mark arrivals"],
        ["03", "Pay at the salon", "Prices in dinars, one upcoming appointment at a time, and reminders before the visit"],
      ],
      stack: ["Expo", "React Native", "Supabase", "Arabic RTL"],
      metrics: [
        ["Platform", "Android"],
        ["Audience", "Women's salons"],
        ["Currency", "Algerian Dinar (DZD)"],
      ],
      siteUrl: "https://lamsa-website.nafaa-store.workers.dev/",
      siteLabel: "Visit Lamsa web",
      theme: "lamsa-theme",
      android: { version: "", size: "", url: "" },
      logo: "/projects/lamsa-logo.webp",
    },
    ar: {
      name: "لمسة",
      status: "إصدار مبكر",
      category: "الجمال وحجز الصالونات",
      headline: "اكتشفي صالونًا موثوقًا واحجزي موعدكِ دون اتصال",
      description: "لمسة تطبيق أندرويد عربي أولًا لصالونات التجميل النسائية في الجزائر: ترى الزبونة الأوقات المتاحة فعلًا وتحجز عند المختصة، وتدير الصالونات يومها من مكان واحد",
      context: "حجز موعد في صالون يعني غالبًا رسائل ومكالمات وانتظار ردّ. تعرض لمسة الأوقات الحقيقية لكل مختصة، والأسعار بالدينار، وسجلًا واضحًا للطرفين",
      approach: [
        ["01", "أوقات متاحة حقيقية", "تصفّحي الصالونات حسب المدينة والخدمة، ثم اختاري المختصة والوقت المناسب دون الحاجة إلى حساب للتصفح"],
        ["02", "يوم الصالون في مكان واحد", "تضبط صاحبة الصالون ساعات العمل والخدمات والأسعار والفريق، وتتابع مواعيد اليوم وتسجّل الحضور"],
        ["03", "الدفع في الصالون", "أسعار بالدينار، موعد قادم واحد في كل مرة، وتذكير قبل الزيارة"],
      ],
      stack: ["Expo", "React Native", "Supabase", "واجهة عربية RTL"],
      metrics: [
        ["المنصة", "أندرويد"],
        ["الفئة", "صالونات نسائية"],
        ["العملة", "الدينار الجزائري (د.ج)"],
      ],
      siteUrl: "https://lamsa-website.nafaa-store.workers.dev/",
      siteLabel: "زر موقع لمسة",
      theme: "lamsa-theme",
      android: { version: "", size: "", url: "" },
      logo: "/projects/lamsa-logo.webp",
    },
  },
  nexus: {
    en: {
      name: "Nexus",
      status: "Early preview",
      category: "Developer Tools",
      headline: "Your agent just wrote to the wrong database? Nexus stops that before it happens",
      description: "Nexus is a desktop control plane for developers running several AI coding agents. It routes each agent to the right project, environment, and service account, and refuses anything unresolved",
      context: "With many projects open at once, an agent can reach the wrong database or the wrong environment. Nexus resolves the active project first, then forwards the call, so agents never hold keys and Project A never touches Project B",
      approach: [
        ["01", "Project-aware routing", "Each agent session is tied to one workspace, project, and environment before any service call is made"],
        ["02", "Services linked once", "Supabase and GitHub connect natively; other services go through MCP forwarding"],
        ["03", "No keys in agents", "Credentials stay in the OS keychain. Unregistered or unresolved requests are refused before they reach a provider"],
      ],
      stack: ["Tauri", "TypeScript", "MCP", "OS Keychain"],
      metrics: [
        ["Platform", "Desktop"],
        ["Focus", "AI coding agents"],
        ["Principle", "No cross-project access"],
      ],
      siteUrl: "https://nexus-guard.nafaa-store.workers.dev/",
      siteLabel: "Visit Nexus web",
      theme: "nexus-theme",
      logo: "/projects/nexus-logo.webp",
    },
    ar: {
      name: "Nexus",
      status: "معاينة مبكرة",
      category: "أدوات المطورين",
      headline: "وكيلك كتب في قاعدة البيانات الغالطة؟ Nexus يمنع هذا قبل ما يصرى",
      description: "Nexus لوحة تحكم لسطح المكتب للمطورين الذين يشغّلون عدة وكلاء برمجة بالذكاء الاصطناعي. توجّه كل وكيل إلى المشروع والبيئة وحساب الخدمة الصحيح، وترفض أي طلب غير محدد",
      context: "عند فتح عدة مشاريع معًا قد يصل الوكيل إلى قاعدة بيانات أو بيئة خاطئة. يحدد Nexus المشروع النشط أولًا ثم يمرّر الطلب، فلا يحمل الوكلاء المفاتيح ولا يلمس مشروع أ مشروع ب",
      approach: [
        ["01", "توجيه يعرف المشروع", "تُربط كل جلسة وكيل بمساحة عمل ومشروع وبيئة واحدة قبل أي نداء إلى خدمة"],
        ["02", "ربط الخدمات مرة واحدة", "يرتبط Supabase وGitHub مباشرة، وتمرّ بقية الخدمات عبر MCP"],
        ["03", "لا مفاتيح عند الوكلاء", "تبقى بيانات الاعتماد في سلسلة مفاتيح النظام، ويُرفض أي طلب غير مسجّل قبل وصوله إلى المزوّد"],
      ],
      stack: ["Tauri", "TypeScript", "MCP", "سلسلة مفاتيح النظام"],
      metrics: [
        ["المنصة", "سطح المكتب"],
        ["التركيز", "وكلاء البرمجة بالذكاء الاصطناعي"],
        ["المبدأ", "لا وصول بين المشاريع"],
      ],
      siteUrl: "https://nexus-guard.nafaa-store.workers.dev/",
      siteLabel: "زيارة موقع Nexus",
      theme: "nexus-theme",
      logo: "/projects/nexus-logo.webp",
    },
  },
};
