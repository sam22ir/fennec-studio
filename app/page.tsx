import type { Metadata } from "next";
import { HomeContent } from "./home-content";
import { pageMetadata } from "./seo/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Fennec | استوديو جزائري للألعاب والتطبيقات",
  description: "Fennec استوديو جزائري مستقل يصنع الألعاب والتطبيقات: Revolt وMountain Legion وFreedom Faith، ومعها Lamsa Studio وKoupa ومراجعة البكالوريا. تابع آخر الأخبار.",
  path: "/",
  locale: "ar",
  translations: { ar: "/", en: "/en" },
});

export default function Page() {
  return <HomeContent locale="ar" />;
}
