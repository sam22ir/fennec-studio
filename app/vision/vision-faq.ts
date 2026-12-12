import type { FaqEntry } from "../seo/json-ld";

// Visible FAQ on the Vision pages. The same entries feed the FAQPage JSON-LD.
export const visionFaq: Record<"ar" | "en", readonly FaqEntry[]> = {
  en: [
    {
      question: "What is Fennec Vision?",
      answer: "Fennec Vision is an independent Algerian studio, started by a young Algerian developer, that builds Arabic-first apps for everyday life in Algeria.",
    },
    {
      question: "Which apps does Fennec build?",
      answer: "Lamsa Studio turns a phone photo of a product into a studio shot. Koupa books barbers. The BAC revision app helps 3AS students revise a few minutes a day. Nabdh books doctor appointments, Masroof tracks personal spending offline, and Nexus keeps developers' AI agents in the right project.",
    },
    {
      question: "Which apps can I use today?",
      answer: "Lamsa Studio is live at lamsastudio.dev, with 3 free pictures when you sign up. Koupa and the BAC revision app are in closed testing on Google Play; message KOUPA or BAC to Fennec on Instagram to join. Nabdh and Masroof are coming soon, and Nexus is an early preview.",
    },
    {
      question: "Is Lamsa Studio the same as the salon booking app?",
      answer: "No. Lamsa Studio makes product pictures. The beauty salon booking app is a separate app that is getting a new name.",
    },
  ],
  ar: [
    {
      question: "ما هو Fennec Vision؟",
      answer: "Fennec Vision استوديو جزائري مستقل أسسه مطوّر جزائري شاب، يبني تطبيقات عربية أولًا لحياتنا اليومية في الجزائر.",
    },
    {
      question: "ما التطبيقات التي يبنيها Fennec؟",
      answer: "Lamsa Studio يحوّل صورة سلعتك بالهاتف إلى صورة استوديو. Koupa لحجز الحلاق. تطبيق مراجعة البكالوريا يساعد تلاميذ 3 ثانوي على المراجعة بضع دقائق كل يوم. نبض لمواعيد الطبيب، ومصاريف لتتبّع مصروفك دون إنترنت، وNexus يُبقي وكلاء البرمجة في المشروع الصحيح.",
    },
    {
      question: "أي التطبيقات أستطيع استعمالها اليوم؟",
      answer: "Lamsa Studio متاح الآن على lamsastudio.dev مع 3 صور مجانية عند التسجيل. Koupa وتطبيق مراجعة البكالوريا في اختبار مغلق على Google Play؛ راسل Fennec على Instagram بكلمة KOUPA أو BAC للانضمام. نبض ومصاريف قريبًا، وNexus في معاينة مبكرة.",
    },
    {
      question: "هل Lamsa Studio هو تطبيق حجز الصالونات؟",
      answer: "لا. Lamsa Studio لصور المنتجات، أما تطبيق حجز صالونات التجميل فتطبيق آخر سيحمل اسمًا جديدًا قريبًا.",
    },
  ],
};
