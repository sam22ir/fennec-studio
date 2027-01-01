import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { LamsaShowcase } from "../components/LamsaShowcase";
import { PageShell } from "../components/PageShell";
import { productBrands } from "../components/product-brands";
import { INSTAGRAM_DM } from "../site-config";
import { appScreens, projects, testerCode, type ProjectSlug } from "./project-data";

export function AppPage({ slug, locale }: { slug: ProjectSlug; locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  const Back = isArabic ? ArrowRight : ArrowLeft;
  const app = projects[slug][locale];
  const brand = productBrands[slug];
  const screens = appScreens[slug];
  const code = testerCode[slug];

  return (
    <PageShell locale={locale} switchHref={`${isArabic ? "/en" : ""}/projects/${slug}`}>
      <div className="page app">
        <Link href={isArabic ? "/projects" : "/en/projects"} className="back">
          <Back size={17} aria-hidden="true" /> {isArabic ? "كل التطبيقات" : "All apps"}
        </Link>

        <header className="app-head">
          <span className="app-icon" style={{ background: brand.tile }}>
            <Image src={brand.mark} alt="" width={96} height={96} priority />
          </span>
          <div>
            <h1>{app.name}</h1>
            <p className="status">{app.status}</p>
          </div>
        </header>
        <p className="app-line">{app.headline}</p>
        <p className="app-text">{app.description}</p>

        <p className="app-actions">
          {app.siteUrl && (
            <a href={app.siteUrl} target="_blank" rel="noopener noreferrer" className="btn">
              {app.siteLabel} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {code && (
            <a href="#testers" className={app.siteUrl ? "btn btn-quiet" : "btn"}>{isArabic ? "انضم إلى الاختبار" : "Join the test"}</a>
          )}
        </p>

        {slug === "lamsa-studio" && <div className="app-pair"><LamsaShowcase isArabic={isArabic} /></div>}
        {screens && (
          <div className="app-screens">
            {screens.map((src, i) => (
              <Image key={src} src={src} alt={isArabic ? `شاشة ${i + 1} من تطبيق ${app.name}` : `${app.name}, screen ${i + 1}`} width={540} height={1080} />
            ))}
          </div>
        )}

        <div className="game-intro">
          <p className="app-context">{app.context}</p>
          <dl className="game-facts">
            {app.metrics.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>

        <section aria-labelledby="how">
          <h2 id="how">{isArabic ? "كيف يعمل" : "How it works"}</h2>
          <dl className="studio-rules">
            {app.approach.map(([, title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        {code && (
          <section id="testers" className="app-testers" aria-labelledby="testers-title">
            <h2 id="testers-title">{isArabic ? "كن من أوائل المجرّبين" : "Be one of the first testers"}</h2>
            <p>
              {isArabic
                ? `التطبيق في اختبار مغلق على Google Play. راسل Fennec على Instagram بكلمة ${code} ونضيفك.`
                : `It's in closed testing on Google Play. Message ${code} to Fennec on Instagram and we'll add you.`}
            </p>
            <a href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer" className="btn">
              {isArabic ? "راسلنا على Instagram" : "Message us on Instagram"} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </section>
        )}
      </div>
    </PageShell>
  );
}
