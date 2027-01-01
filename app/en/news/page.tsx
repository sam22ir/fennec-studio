import type { Metadata } from "next";
import { NewsIndex } from "../../news/news-pages";
import { pageMetadata } from "../../seo/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "News | Fennec",
  description: "News from the Fennec studio: what is new in Revolt, Mountain Legion, Freedom Faith and our apps.",
  path: "/en/news",
  locale: "en",
  translations: { ar: "/news", en: "/en/news" },
});

export default function NewsPage() {
  return <NewsIndex locale="en" />;
}
