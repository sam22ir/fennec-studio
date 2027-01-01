import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { faqPageJsonLd } from "../../seo/json-ld";
import { pageMetadata } from "../../seo/site-metadata";
import { VisionContent } from "../../vision/vision-content";
import { visionFaq } from "../../vision/vision-faq";

export const metadata: Metadata = pageMetadata({
  title: "The studio | Fennec",
  description: "Fennec is an independent Algerian studio making games and Arabic-first apps. Our vision, how we work, and answers to common questions.",
  path: "/en/vision",
  locale: "en",
  translations: { ar: "/vision", en: "/en/vision" },
});

export default function EnglishVisionPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(visionFaq.en)} />
      <VisionContent locale="en" />
    </>
  );
}
