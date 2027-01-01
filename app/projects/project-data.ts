export const projectSlugs = ["lamsa-studio", "koupa", "bac", "lamsa"] as const;

// Shown on the home page; the salon booking app keeps its page but stays off the home page until it has its new name.
export const homeSlugs = ["lamsa-studio", "koupa", "bac"] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export interface LocalizedProject {
  name: string;
  status: string;
  category: string;
  headline: string;
  description: string;
  context: string;
  approach: readonly (readonly [string, string, string])[];
  metrics: readonly (readonly [string, string])[];
  siteUrl?: string;
  siteLabel: string;
}

// Real screens of the apps, in the order they are shown. Phone screens are 9:16 or taller.
export const appScreens: Partial<Record<ProjectSlug, readonly string[]>> = {
  koupa: ["find", "service-day", "time"].map((name) => `/projects/koupa-screens/${name}.webp`),
  bac: [1, 2, 3].map((n) => `/projects/bac/screen-${n}.webp`),
};

// Apps in closed testing: visitors message this word to Fennec on Instagram to join.
export const testerCode: Partial<Record<ProjectSlug, string>> = { koupa: "KOUPA", bac: "BAC" };

export const projects: Record<ProjectSlug, { en: LocalizedProject; ar: LocalizedProject }> = {
  "lamsa-studio": {
    en: {
      name: "Lamsa Studio",
      status: "Live now",
      category: "AI Product Photos",
      headline: "Turns a phone photo of your product into a studio shot",
      description: "Lamsa Studio turns a phone photo of your product into studio shots, posters and ads, with the product kept exactly as it is. It also makes portraits, posters and stickers from your own photos",
      context: "Most Algerian sellers shoot their products on a bed or a table with a phone, and a photographer costs more than a small shop can spend. Lamsa Studio gives them a studio picture in a minute, paid in dinars",
      approach: [
        ["01", "Snap it with your phone", "Upload a phone photo of your product, or just describe the picture you want"],
        ["02", "Pick a style", "Studio shot, poster or ad, with your product's shape, colours and label kept exactly as they are"],
        ["03", "Download and post", "Make more versions, fix one with a short instruction, add your logo and colours, then post it"],
      ],
      metrics: [
        ["Free", "3 pictures on sign-up"],
        ["Price", "From 35 DZD a picture"],
        ["Payment", "EDAHABIA or CIB"],
      ],
      siteUrl: "https://lamsastudio.dev",
      siteLabel: "Try Lamsa Studio free",
    },
    ar: {
      name: "Lamsa Studio",
      status: "متاح الآن",
      category: "صور المنتجات بالذكاء الاصطناعي",
      headline: "يحوّل صورة سلعتك بالهاتف إلى صورة استوديو",
      description: "يحوّل Lamsa Studio صورة سلعتك بالهاتف إلى صور استوديو وإعلانات وملصقات، مع الحفاظ على المنتج كما هو تمامًا. ويصنع أيضًا بورتريهات وملصقات وستيكرات من صورك",
      context: "أغلب البائعين في الجزائر يصوّرون سلعهم فوق السرير أو الطاولة بالهاتف، والمصوّر المحترف يكلّف أكثر مما يتحمله محل صغير. يمنحهم Lamsa Studio صورة استوديو في دقيقة، والدفع بالدينار",
      approach: [
        ["01", "صوّرها بالهاتف", "ارفع صورة سلعتك من هاتفك، أو اكتب وصف الصورة التي تريدها"],
        ["02", "اختر الأسلوب", "صورة استوديو أو ملصق أو إعلان، مع الحفاظ على شكل المنتج وألوانه وعلامته كما هي"],
        ["03", "حمّلها وانشرها", "اصنع نسخًا أخرى، عدّل واحدة بتعليمة قصيرة، أضف شعارك وألوانك، ثم انشرها"],
      ],
      metrics: [
        ["مجانًا", "3 صور عند التسجيل"],
        ["السعر", "من 35 د.ج للصورة"],
        ["الدفع", "الذهبية أو CIB"],
      ],
      siteUrl: "https://lamsastudio.dev",
      siteLabel: "جرّب Lamsa Studio مجانًا",
    },
  },
  bac: {
    en: {
      name: "BAC Revision",
      status: "Coming soon on Google Play",
      category: "Education",
      headline: "Short daily lessons for final-year students",
      description: "A game-like revision app for 3AS students preparing the Algerian BAC: short daily lessons, hearts, XP and streaks, with a lesson path for each subject. It has 28 lessons so far, in History and Geography, Islamic sciences, English and French",
      context: "Long revision sessions are hard to keep up. Short daily lessons with a streak to protect make revising a habit, and the app keeps working with no connection",
      approach: [
        ["01", "A path for each subject", "Lessons in order for each subject and stream, following the 3AS programme"],
        ["02", "Five minutes a day", "Short lessons with hearts, XP and a daily streak, plus a daily reminder"],
        ["03", "Works offline", "Progress is saved on the phone, so revising doesn't need a connection"],
      ],
      metrics: [
        ["Lessons", "28 so far"],
        ["Subjects", "History & Geography, Islamic sciences, English, French"],
        ["Platform", "Android, closed testing"],
      ],
      siteLabel: "Coming soon",
    },
    ar: {
      name: "مراجعة البكالوريا",
      status: "قريبًا على Google Play",
      category: "التعليم",
      headline: "دروس قصيرة كل يوم لتلاميذ الثالثة ثانوي",
      description: "تطبيق مراجعة على شكل لعبة لتلاميذ 3 ثانوي المقبلين على البكالوريا: دروس يومية قصيرة، قلوب، نقاط XP وسلسلة أيام، مع مسار دروس لكل مادة. فيه حاليًا 28 درسًا في التاريخ والجغرافيا، العلوم الإسلامية، الإنجليزية والفرنسية",
      context: "جلسات المراجعة الطويلة صعب الالتزام بها. الدروس القصيرة اليومية مع سلسلة أيام تحافظ عليها تجعل المراجعة عادة، والتطبيق يعمل حتى دون إنترنت",
      approach: [
        ["01", "مسار لكل مادة", "دروس مرتبة لكل مادة وشعبة، وفق برنامج السنة الثالثة ثانوي"],
        ["02", "خمس دقائق في اليوم", "دروس قصيرة بقلوب ونقاط وسلسلة أيام، مع تذكير يومي"],
        ["03", "يعمل دون إنترنت", "يُحفظ تقدّمك على الهاتف، فلا تحتاج إلى اتصال لتراجع"],
      ],
      metrics: [
        ["الدروس", "28 درسًا حاليًا"],
        ["المواد", "التاريخ والجغرافيا، العلوم الإسلامية، الإنجليزية، الفرنسية"],
        ["المنصة", "أندرويد، اختبار مغلق"],
      ],
      siteLabel: "قريبًا",
    },
  },
  koupa: {
    en: {
      name: "Koupa",
      status: "Closed testing on Google Play",
      category: "Local Commerce & Services",
      headline: "Book your barber without the wait",
      description: "Koupa is an Android app for booking a barber in Algeria. Customers find a shop, pick a service and a time, and check in with a QR code at the door. Barbers run their day, hours and services from the same app",
      context: "Booking a barber usually means calling ahead or waiting in a full shop. With Koupa each customer holds one confirmed booking at a time, with its time and price in dinars, and the visit is marked done when they scan in",
      approach: [
        ["01", "Find a shop", "Search by name or city and see each shop's services and prices in DZD"],
        ["02", "Pick a service and a time", "Choose a free time. Each customer keeps one upcoming booking at a time"],
        ["03", "Scan the QR at the door", "The barber's screen marks the customer present, then the visit done"],
      ],
      metrics: [
        ["Platform", "Android"],
        ["Check-in", "QR at the door"],
        ["Prices", "In dinars (DZD)"],
      ],
      siteUrl: "https://koupa-website.pages.dev",
      siteLabel: "Visit Koupa web",
    },
    ar: {
      name: "Koupa",
      status: "اختبار مغلق على Google Play",
      category: "الخدمات المحلية",
      headline: "حجز موعد عند الحلاق دون انتظار",
      description: "Koupa تطبيق أندرويد لحجز الحلاق في الجزائر: يجد الزبون المحل، يختار الخدمة والوقت، ويسجّل حضوره بمسح رمز QR عند الباب. ويدير الحلاق يومه وساعات عمله وخدماته من التطبيق نفسه",
      context: "حجز الحلاق يعني غالبًا الاتصال مسبقًا أو الانتظار في محل ممتلئ. مع Koupa لكل زبون حجز واحد مؤكد في كل مرة، بوقته وسعره بالدينار، وتُسجَّل الزيارة منتهية عند مسح الرمز",
      approach: [
        ["01", "ابحث عن محل", "ابحث بالاسم أو المدينة، وشاهد خدمات كل محل وأسعارها بالدينار"],
        ["02", "اختر الخدمة والوقت", "اختر وقتًا فارغًا. لكل زبون حجز قادم واحد في كل مرة"],
        ["03", "امسح الرمز عند الباب", "تسجّل شاشة الحلاق حضور الزبون، ثم انتهاء الزيارة"],
      ],
      metrics: [
        ["المنصة", "أندرويد"],
        ["تسجيل الحضور", "رمز QR عند الباب"],
        ["الأسعار", "بالدينار الجزائري"],
      ],
      siteUrl: "https://koupa-website.pages.dev",
      siteLabel: "زر موقع Koupa",
    },
  },
  lamsa: {
    en: {
      name: "Lamsa",
      status: "Early release",
      category: "Beauty & Salon Booking",
      headline: "Book a beauty salon without a phone call",
      description: "Lamsa is an Arabic-first Android app for women's beauty salons in Algeria: customers see real availability and book a specialist, and salons run their day from one place",
      context: "Booking a salon usually means messages, calls, and waiting for a reply. Lamsa shows genuine openings per specialist, prices in DZD, and a clear record for both sides",
      approach: [
        ["01", "Real availability", "Browse salons by city and service, then choose a specialist and an open time with no account needed to look around"],
        ["02", "Salon day in one place", "Owners set working hours, services, prices, and team, then follow today's appointments and mark arrivals"],
        ["03", "Pay at the salon", "Prices in dinars, one upcoming appointment at a time, and reminders before the visit"],
      ],
      metrics: [
        ["Platform", "Android"],
        ["Audience", "Women's salons"],
        ["Currency", "Algerian Dinar (DZD)"],
      ],
      siteUrl: "https://lamsa-website.nafaa-store.workers.dev/",
      siteLabel: "Visit Lamsa web",
    },
    ar: {
      name: "لمسة",
      status: "إصدار مبكر",
      category: "الجمال وحجز الصالونات",
      headline: "حجز موعد في صالون التجميل دون مكالمة",
      description: "لمسة تطبيق أندرويد عربي أولًا لصالونات التجميل النسائية في الجزائر: ترى الزبونة الأوقات المتاحة فعلًا وتحجز عند المختصة، وتدير الصالونات يومها من مكان واحد",
      context: "حجز موعد في صالون يعني غالبًا رسائل ومكالمات وانتظار ردّ. تعرض لمسة الأوقات الحقيقية لكل مختصة، والأسعار بالدينار، وسجلًا واضحًا للطرفين",
      approach: [
        ["01", "أوقات متاحة حقيقية", "تصفّحي الصالونات حسب المدينة والخدمة، ثم اختاري المختصة والوقت المناسب دون الحاجة إلى حساب للتصفح"],
        ["02", "يوم الصالون في مكان واحد", "تضبط صاحبة الصالون ساعات العمل والخدمات والأسعار والفريق، وتتابع مواعيد اليوم وتسجّل الحضور"],
        ["03", "الدفع في الصالون", "أسعار بالدينار، موعد قادم واحد في كل مرة، وتذكير قبل الزيارة"],
      ],
      metrics: [
        ["المنصة", "أندرويد"],
        ["الفئة", "صالونات نسائية"],
        ["العملة", "الدينار الجزائري (د.ج)"],
      ],
      siteUrl: "https://lamsa-website.nafaa-store.workers.dev/",
      siteLabel: "زر موقع لمسة",
    },
  },
};
