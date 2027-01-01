import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-config";
import { gameSlugs } from "./games/game-data";
import { news } from "./news/news-data";
import { projectSlugs } from "./projects/project-data";

export const dynamic = "force-static";

interface SitemapPage {
  path: string;
  priority: number;
  // Same page in each language, when one exists.
  translations?: { ar: string; en: string };
}

// The same page in both languages.
const both = (path: string, priority: number): SitemapPage[] => {
  const translations = { ar: path, en: `/en${path}` };
  return [
    { path: translations.ar, priority, translations },
    { path: translations.en, priority, translations },
  ];
};

const pages: SitemapPage[] = [
  { path: "/", priority: 1, translations: { ar: "/", en: "/en" } },
  { path: "/en", priority: 1, translations: { ar: "/", en: "/en" } },
  ...gameSlugs.flatMap((slug) => both(`/games/${slug}`, 0.9)),
  ...both("/news", 0.8),
  ...news.flatMap(({ slug }) => both(`/news/${slug}`, 0.6)),
  ...both("/vision", 0.7),
  ...both("/projects", 0.7),
  ...projectSlugs.flatMap((slug) => both(`/projects/${slug}`, 0.7)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority, translations }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
    ...(translations
      ? {
          alternates: {
            languages: {
              ar: `${SITE_URL}${translations.ar}`,
              en: `${SITE_URL}${translations.en}`,
            },
          },
        }
      : {}),
  }));
}
