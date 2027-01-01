"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type Locale = "en" | "ar";

const copy = {
  ar: {
    nav: [
      ["/#games", "الألعاب"],
      ["/#apps", "التطبيقات"],
      ["/news", "الأخبار"],
      ["/vision", "الاستوديو"],
      ["/#contact", "تواصل"],
    ],
    other: "English",
    menu: "القائمة",
    close: "إغلاق",
    main: "القائمة الرئيسية",
    home: "Fennec، الصفحة الرئيسية",
  },
  en: {
    nav: [
      ["/en#games", "Games"],
      ["/en#apps", "Apps"],
      ["/en/news", "News"],
      ["/en/vision", "Studio"],
      ["/en#contact", "Contact"],
    ],
    other: "العربية",
    menu: "Menu",
    close: "Close",
    main: "Main",
    home: "Fennec, home page",
  },
} as const;

// One header for every page. `switchHref` is the same page in the other language.
export function Header({ locale, switchHref }: { locale: Locale; switchHref: string }) {
  const t = copy[locale];
  const home = locale === "ar" ? "/" : "/en";
  const otherLocale = locale === "ar" ? "en" : "ar";
  // A native dialog keeps focus inside, closes on Escape and gives focus back to the button.
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // A menu left open must not stay over the desktop layout after turning a tablet.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 821px)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="sh">
      <div className="sh-inner">
        <Link href={home} className="sh-brand" aria-label={t.home}>
          <Image src="/fennec-wordmark.svg" alt="" width={136} height={22} priority />
        </Link>

        <nav className="sh-nav" aria-label={t.main}>
          {t.nav.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>

        <div className="sh-side">
          <Link href={switchHref} className="sh-lang" hrefLang={otherLocale} lang={otherLocale}>{t.other}</Link>
          <button type="button" className="sh-menu" aria-haspopup="dialog" aria-label={t.menu} onClick={() => menu.current?.showModal()}>
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog ref={menu} className="sh-sheet" aria-label={t.menu} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="sh-sheet-in">
          <div className="sh-sheet-top">
            <Image src="/fennec-wordmark.svg" alt="" width={136} height={22} />
            <button type="button" className="sh-menu" aria-label={t.close} onClick={close}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t.main}>
            {t.nav.map(([href, label]) => (
              <Link key={href} href={href} onClick={close}>{label}</Link>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
