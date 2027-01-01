import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../site-config";

// One footer for every page.
export function Footer({ locale }: { locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  const base = isArabic ? "" : "/en";
  const links = isArabic
    ? [[`/#games`, "الألعاب"], [`/projects`, "كل التطبيقات"], [`/news`, "الأخبار"], [`/vision`, "الاستوديو"]]
    : [[`/en#games`, "Games"], [`/en/projects`, "All apps"], [`/en/news`, "News"], [`/en/vision`, "Studio"]];

  return (
    <footer className="sf">
      <div className="sf-inner">
        <div className="sf-brand">
          <Link href={base || "/"} aria-label={isArabic ? "Fennec، الصفحة الرئيسية" : "Fennec, home page"}>
            <Image src="/fennec-wordmark.svg" alt="" width={136} height={22} />
          </Link>
          <p>{isArabic ? "استوديو ألعاب وتطبيقات، الجزائر" : "Games and apps studio, Algiers"}</p>
        </div>
        <nav aria-label={isArabic ? "روابط أسفل الصفحة" : "Footer"}>
          {links.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
          {SOCIAL_LINKS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
          <a href={`mailto:${CONTACT_EMAIL}`}>{isArabic ? "راسلنا" : "Email"}</a>
        </nav>
        <p className="sf-copy">© {new Date().getFullYear()} Fennec Vision</p>
      </div>
    </footer>
  );
}
