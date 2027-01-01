import type { FaqEntry } from "../seo/json-ld";

// Visible FAQ on the studio pages. The same entries feed the FAQPage JSON-LD.
export const visionFaq: Record<"ar" | "en", readonly FaqEntry[]> = {
  en: [
    {
      question: "What is Fennec Vision?",
      answer: "Fennec Vision is an independent Algerian studio, started by a young Algerian developer, that makes games and Arabic-first apps.",
    },
    {
      question: "Which games are you making?",
      answer: "Three: Revolt, an online strategy game and the closest to release; Mountain Legion, a game of stealth and tactics; and Freedom Faith, a squad action game. None can be downloaded yet. We post their news here and on Instagram.",
    },
    {
      question: "Which apps can I use today?",
      answer: "Lamsa Studio is live at lamsastudio.dev, with 3 free pictures when you sign up. Koupa and the BAC revision app are in closed testing on Google Play; message KOUPA or BAC to Fennec on Instagram to join.",
    },
    {
      question: "Is Lamsa Studio the same as the salon booking app?",
      answer: "No. Lamsa Studio makes product pictures. The beauty salon booking app is a separate app that is getting a new name.",
    },
  ],
  ar: [
    {
      question: "ما هو Fennec Vision؟",
      answer: "Fennec Vision استوديو جزائري مستقل أسسه مطوّر جزائري شاب، يصنع الألعاب وتطبيقات عربية أولًا.",
    },
    {
      question: "ما الألعاب التي تعملون عليها؟",
      answer: "ثلاث: Revolt، لعبة استراتيجية جماعية وهي الأقرب إلى الإصدار؛ وMountain Legion، لعبة تخفٍّ وتكتيك؛ وFreedom Faith، لعبة حركة مع فريق. لا يمكن تحميل أي منها بعد، وننشر أخبارها هنا وعلى Instagram.",
    },
    {
      question: "أي التطبيقات أستطيع استعمالها اليوم؟",
      answer: "Lamsa Studio متاح الآن على lamsastudio.dev مع 3 صور مجانية عند التسجيل. Koupa وتطبيق مراجعة البكالوريا في اختبار مغلق على Google Play؛ راسل Fennec على Instagram بكلمة KOUPA أو BAC للانضمام.",
    },
    {
      question: "هل Lamsa Studio هو تطبيق حجز الصالونات؟",
      answer: "لا. Lamsa Studio لصور المنتجات، أما تطبيق حجز صالونات التجميل فتطبيق آخر سيحمل اسمًا جديدًا قريبًا.",
    },
  ],
};
