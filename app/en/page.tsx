import type { Metadata } from "next";
import { HomeContent } from "../home-content";
import { pageMetadata } from "../seo/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Fennec | Algerian apps that make everyday life easier",
  description: "Fennec is an independent Algerian studio building Arabic-first apps: Lamsa Studio turns a phone photo of your product into a studio shot, Koupa books barbers, a BAC revision app for 3AS students, and more for health, personal finance and developers.",
  path: "/en",
  locale: "en",
  translations: { ar: "/", en: "/en" },
});

export default function EnglishPage() {
  return <HomeContent initialLocale="en" />;
}
