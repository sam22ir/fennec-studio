import { AppRows } from "../components/AppRows";
import { PageShell } from "../components/PageShell";
import { projectSlugs } from "./project-data";

// Every app the studio shows, including the ones kept off the home page.
export function ProjectsIndex({ locale }: { locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  return (
    <PageShell locale={locale} switchHref={isArabic ? "/en/projects" : "/projects"}>
      <div className="page">
        <header className="page-head">
          <h1>{isArabic ? "كل التطبيقات" : "All apps"}</h1>
          <p>{isArabic ? "تطبيقات عربية أولًا، لحياتنا اليومية." : "Arabic-first apps for everyday life."}</p>
        </header>
        <AppRows slugs={projectSlugs} locale={locale} />
      </div>
    </PageShell>
  );
}
