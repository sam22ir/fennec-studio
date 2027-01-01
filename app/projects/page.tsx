import type { Metadata } from "next";
import { pageMetadata } from "../seo/site-metadata";
import { ProjectsIndex } from "./projects-index";

export const metadata: Metadata = pageMetadata({
  title: "كل التطبيقات | Fennec",
  description: "تطبيقات Fennec: Lamsa Studio لصور المنتجات، وKoupa لحجز الحلاق، ومراجعة البكالوريا، وحجز صالونات التجميل.",
  path: "/projects",
  locale: "ar",
  translations: { ar: "/projects", en: "/en/projects" },
});

export default function ProjectsPage() {
  return <ProjectsIndex locale="ar" />;
}
