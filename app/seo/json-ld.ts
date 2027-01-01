import { SITE_NAME, SITE_URL } from "../site-config";
import { games, type GameSlug } from "../games/game-data";
import type { NewsPost } from "../news/news-data";
import { projects, type ProjectSlug } from "../projects/project-data";
import type { SiteLocale } from "./site-metadata";

export type JsonLdNode = Record<string, unknown>;

const SCHEMA_CONTEXT = "https://schema.org";
const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

const studioDescription =
  "Fennec is an independent Algerian studio making games and Arabic-first apps.";

const organization: JsonLdNode = {
  "@type": "Organization",
  "@id": organizationId,
  name: SITE_NAME,
  alternateName: "استوديو Fennec",
  url: SITE_URL,
  logo: `${SITE_URL}/fennec-logo.jpg`,
  description: studioDescription,
  email: "info.fennec.vision@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Algiers", addressCountry: "DZ" },
};

const website: JsonLdNode = {
  "@type": "WebSite",
  "@id": websiteId,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: ["ar", "en"],
  publisher: { "@id": organizationId },
};

// Organization and WebSite entity facts, emitted once from the root layout.
export function siteJsonLd(): JsonLdNode {
  return { "@context": SCHEMA_CONTEXT, "@graph": [organization, website] };
}

const applicationCategory: Record<ProjectSlug, string> = {
  "lamsa-studio": "MultimediaApplication",
  bac: "EducationalApplication",
  koupa: "LifestyleApplication",
  lamsa: "LifestyleApplication",
};

// Only platforms stated in project-data.ts are listed; others are left out.
const operatingSystem: Partial<Record<ProjectSlug, string>> = {
  "lamsa-studio": "Web",
  bac: "Android",
  koupa: "Android",
  lamsa: "Android",
};

function softwareApplication(slug: ProjectSlug, locale: SiteLocale): JsonLdNode {
  const { en, ar } = projects[slug];
  const os = operatingSystem[slug];
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}${localePrefix[locale]}/projects/${slug}#software`,
    name: en.name,
    ...(ar.name !== en.name ? { alternateName: ar.name } : {}),
    description: projects[slug][locale].description,
    applicationCategory: applicationCategory[slug],
    ...(os ? { operatingSystem: os } : {}),
    ...(en.siteUrl ? { url: en.siteUrl } : {}),
    inLanguage: ["en", "ar"],
    publisher: { "@id": organizationId },
  };
}

const localePrefix: Record<SiteLocale, string> = { ar: "", en: "/en" };

const breadcrumbLabels: Record<SiteLocale, { home: string; projects: string }> = {
  ar: { home: "الرئيسية", projects: "كل التطبيقات" },
  en: { home: "Home", projects: "All apps" },
};

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: readonly BreadcrumbEntry[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

// SoftwareApplication plus breadcrumb trail for one case study page in one language.
export function projectJsonLd(slug: ProjectSlug, locale: SiteLocale): JsonLdNode {
  const prefix = localePrefix[locale];
  const labels = breadcrumbLabels[locale];
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      softwareApplication(slug, locale),
      breadcrumbJsonLd([
        { name: labels.home, path: prefix || "/" },
        { name: labels.projects, path: `${prefix}/projects` },
        { name: projects[slug][locale].name, path: `${prefix}/projects/${slug}` },
      ]),
    ],
  };
}

// VideoGame entity plus breadcrumb trail for one game page. No offers: nothing is for sale or download yet.
export function gameJsonLd(slug: GameSlug, locale: SiteLocale): JsonLdNode {
  const prefix = localePrefix[locale];
  const game = games[slug];
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      {
        "@type": "VideoGame",
        "@id": `${SITE_URL}${prefix}/games/${slug}#game`,
        name: game.name,
        description: game[locale].line,
        genre: game[locale].genre,
        image: `${SITE_URL}${game.og}`,
        gamePlatform: "Android",
        inLanguage: ["ar", "fr", "en"],
        creativeWorkStatus: "In development",
        author: { "@id": organizationId },
      },
      breadcrumbJsonLd([
        { name: breadcrumbLabels[locale].home, path: prefix || "/" },
        { name: game.name, path: `${prefix}/games/${slug}` },
      ]),
    ],
  };
}

export function newsJsonLd(post: NewsPost, locale: SiteLocale): JsonLdNode {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "NewsArticle",
    headline: post[locale].title,
    description: post[locale].summary,
    datePublished: post.date,
    image: [`${SITE_URL}${post.og}`],
    inLanguage: locale,
    mainEntityOfPage: `${SITE_URL}${localePrefix[locale]}/news/${post.slug}`,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

// FAQPage data; the same entries must be visible on the page.
export function faqPageJsonLd(entries: readonly FaqEntry[]): JsonLdNode {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}
