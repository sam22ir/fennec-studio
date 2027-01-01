import type { Metadata } from "next";
import { NewsIndex } from "./news-pages";
import { pageMetadata } from "../seo/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "الأخبار | Fennec",
  description: "أخبار استوديو Fennec: ما الجديد في ألعاب Revolt وMountain Legion وFreedom Faith وفي تطبيقاتنا.",
  path: "/news",
  locale: "ar",
  translations: { ar: "/news", en: "/en/news" },
});

export default function NewsPage() {
  return <NewsIndex locale="ar" />;
}
