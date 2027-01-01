import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { faqPageJsonLd } from "../seo/json-ld";
import { pageMetadata } from "../seo/site-metadata";
import { VisionContent } from "./vision-content";
import { visionFaq } from "./vision-faq";

export const metadata: Metadata = pageMetadata({
  title: "الاستوديو | Fennec",
  description: "Fennec استوديو جزائري مستقل يصنع الألعاب وتطبيقات عربية أولًا. رؤيتنا، وكيف نعمل، وأجوبة عن الأسئلة الشائعة.",
  path: "/vision",
  locale: "ar",
  translations: { ar: "/vision", en: "/en/vision" },
});

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(visionFaq.ar)} />
      <VisionContent locale="ar" />
    </>
  );
}
