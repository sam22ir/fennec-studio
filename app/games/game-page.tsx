import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell } from "../components/PageShell";
import { news } from "../news/news-data";
import { NewsRows } from "../news/news-rows";
import { SOCIAL_LINKS } from "../site-config";
import { games, gameSlugs, type GameSlug } from "./game-data";

export function GamePage({ slug, locale }: { slug: GameSlug; locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  const base = isArabic ? "" : "/en";
  const Back = isArabic ? ArrowRight : ArrowLeft;
  const game = games[slug];
  const t = game[locale];
  const posts = news.filter((post) => post.game === slug).slice(0, 4);
  const others = gameSlugs.filter((s) => s !== slug);

  return (
    <PageShell locale={locale} switchHref={`${isArabic ? "/en" : ""}/games/${slug}`}>
      <div className="page game">
        <Link href={`${base}/#games`} className="back"><Back size={17} aria-hidden="true" /> {isArabic ? "كل الألعاب" : "All games"}</Link>
        <header className="game-head">
          <span className={`status${slug === gameSlugs[0] ? " status-new" : ""}`}>{t.status}</span>
          <h1 dir="ltr">{game.name}</h1>
          <p>{t.line}</p>
        </header>
        <Image className="game-wide" src={game.wide} alt={t.wideAlt} width={2000} height={1000} priority />

        <div className="game-intro">
          <p className="game-story">{t.story}</p>
          <dl className="game-facts">
            {t.facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>

        <div className="game-features">
          {t.features.map((f) => (
            <section key={f.title} className="feature">
              <Image src={f.image.src} alt={f.image.alt} width={1600} height={900} />
              <div>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </div>
            </section>
          ))}
        </div>

        <section className="more-news" aria-labelledby="game-news">
          <h2 id="game-news">{isArabic ? "أخبار اللعبة" : "News about the game"}</h2>
          <NewsRows posts={posts} locale={locale} />
          <p className="game-note">
            {isArabic ? "لا يوجد تحميل بعد. تابعنا لتكون أول من يعرف." : "There is nothing to download yet. Follow us to hear first."}
          </p>
          <a href={SOCIAL_LINKS[0].href} target="_blank" rel="noopener noreferrer" className="btn">
            {isArabic ? "تابعنا على Instagram" : "Follow us on Instagram"}
          </a>
        </section>

        <nav className="other-games" aria-label={isArabic ? "ألعاب أخرى" : "Other games"}>
          {others.map((s) => (
            <Link key={s} href={`${base}/games/${s}`} className="other-game">
              <Image src={games[s].cover} alt="" width={1200} height={675} />
              <strong dir="ltr">{games[s].name}</strong>
            </Link>
          ))}
        </nav>
      </div>
    </PageShell>
  );
}
