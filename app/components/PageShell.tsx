import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { LocaleSync } from "./LocaleSync";

// Header, main and footer around every page, in one language.
export function PageShell({
  locale,
  switchHref,
  children,
}: {
  locale: "ar" | "en";
  switchHref: string;
  children: ReactNode;
}) {
  const isArabic = locale === "ar";
  return (
    <div className={`fennec-taste-root ${isArabic ? "is-rtl" : "is-ltr"}`} dir={isArabic ? "rtl" : "ltr"} lang={locale}>
      <LocaleSync locale={locale} />
      <a className="skip" href="#main-content">{isArabic ? "إلى المحتوى" : "Skip to content"}</a>
      <Header locale={locale} switchHref={switchHref} />
      <main id="main-content">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
