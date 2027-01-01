"use client";

import { useEffect } from "react";

// The root layout is Arabic. Keeps <html lang/dir> right when a visitor switches language without a full page load.
export function LocaleSync({ locale }: { locale: "ar" | "en" }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  return null;
}
