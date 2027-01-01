import type { Metadata } from "next";
import { HomeContent } from "../home-content";
import { pageMetadata } from "../seo/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Fennec | An Algerian studio making games and apps",
  description: "Fennec is an independent Algerian studio making games and apps: Revolt, Mountain Legion and Freedom Faith, alongside Lamsa Studio, Koupa and a BAC revision app. Follow the latest news.",
  path: "/en",
  locale: "en",
  translations: { ar: "/", en: "/en" },
});

export default function EnglishPage() {
  return <HomeContent locale="en" />;
}
