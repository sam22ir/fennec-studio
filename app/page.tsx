import type { Metadata } from "next";
import { HomeContent } from "./home-content";
import { pageMetadata } from "./seo/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Fennec | تطبيقات جزائرية تسهّل يومك",
  description: "Fennec استوديو جزائري مستقل يبني تطبيقات عربية أولًا: Lamsa Studio يحوّل صورة سلعتك بالهاتف إلى صورة استوديو، وKoupa لحجز الحلاقة، وتطبيق لمراجعة البكالوريا، ومنتجات أخرى للصحة والمال الشخصي والمطورين.",
  path: "/",
  locale: "ar",
  translations: { ar: "/", en: "/en" },
});

export default function Page() {
  return <HomeContent initialLocale="ar" />;
}
