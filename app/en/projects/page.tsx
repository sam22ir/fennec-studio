import type { Metadata } from "next";
import { pageMetadata } from "../../seo/site-metadata";
import { ProjectsIndex } from "../../projects/projects-index";

export const metadata: Metadata = pageMetadata({
  title: "All apps | Fennec",
  description: "Apps by Fennec: Lamsa Studio for product photos, Koupa for barber bookings, BAC revision, and beauty salon booking.",
  path: "/en/projects",
  locale: "en",
  translations: { ar: "/projects", en: "/en/projects" },
});

export default function EnglishProjectsPage() {
  return <ProjectsIndex locale="en" />;
}
