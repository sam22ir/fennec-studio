import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { games, gameSlugs } from "./games/game-data";
import { homeSlugs, projects } from "./projects/project-data";
import { SOCIAL_LINKS } from "./site-config";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | Fennec",
  robots: { index: false, follow: true },
};

// Shown for any address that doesn't exist, in Arabic and English, with a way back to every game and app.
export default function NotFound() {
  return (
    <main className="nf" dir="rtl">
      <Link href="/" aria-label="Fennec Vision">
        <Image src="/fennec-wordmark.svg" alt="Fennec" width={136} height={22} />
      </Link>
      <h1 className="nf-title">هذه الصفحة غير موجودة</h1>
      <p className="nf-sub" dir="ltr">This page doesn&apos;t exist.</p>
      <ul className="nf-apps">
        {gameSlugs.map((slug) => (
          <li key={slug}>
            <Link href={`/games/${slug}`}>{games[slug].name}</Link>
          </li>
        ))}
        {homeSlugs.map((slug) => (
          <li key={slug}>
            <Link href={`/projects/${slug}`}>{projects[slug].ar.name}</Link>
          </li>
        ))}
      </ul>
      <p className="nf-links">
        <Link href="/">الصفحة الرئيسية</Link>
        <span aria-hidden="true"> · </span>
        <Link href="/en">English</Link>
        {SOCIAL_LINKS.map((s) => (
          <span key={s.href}>
            <span aria-hidden="true"> · </span>
            <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          </span>
        ))}
      </p>
    </main>
  );
}
