import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AppRows } from "./components/AppRows";
import { FennecMark } from "./components/FennecMark";
import { PageShell } from "./components/PageShell";
import { TesterPopup } from "./components/TesterPopup";
import { games, gameSlugs } from "./games/game-data";
import { NewsRows } from "./news/news-rows";
import { formatDate, news } from "./news/news-data";
import { homeSlugs } from "./projects/project-data";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "./site-config";

export type Locale = "en" | "ar";

const copy = {
  ar: {
    title: "استوديو جزائري يصنع الألعاب والتطبيقات",
    lead: "ألعاب في عوالم من خيالنا، وتطبيقات لحياتنا اليومية. نبنيها بالعربية أولًا، وننشر هنا كل جديد.",
    games: "الألعاب",
    gamesLead: "ثلاث ألعاب للهاتف، نبنيها الآن داخل الاستوديو.",
    apps: "التطبيقات",
    appsLead: "تطبيقات صغيرة تحل مشكلة واحدة جيدًا.",
    latest: "آخر خبر",
    news: "الأخبار",
    allNews: "كل الأخبار",
    allApps: "كل التطبيقات",
    about: "تعرّف على اللعبة",
    studio: "Fennec استوديو مستقل أسسه مطوّر جزائري شاب، يؤمن أن الألعاب والتطبيقات الجيدة يمكن أن تُصنع هنا.",
    more: "رؤية الاستوديو",
    contact: "لمشروع أو تعاون أو سؤال، راسلنا:",
    follow: "تابعنا على Instagram",
    testers: "جرّب تطبيقاتنا قبل الجميع",
  },
  en: {
    title: "An Algerian studio making games and apps",
    lead: "Games set in worlds we invent, and apps for everyday life. We build Arabic first, and post everything new here.",
    games: "Games",
    gamesLead: "Three games for phones, being built in the studio now.",
    apps: "Apps",
    appsLead: "Small apps that solve one problem well.",
    latest: "Latest",
    news: "News",
    allNews: "All news",
    allApps: "All apps",
    about: "About the game",
    studio: "Fennec is an independent studio started by a young Algerian developer who believes good games and apps can be made here.",
    more: "The studio's vision",
    contact: "For a project, a partnership or a question, write to us:",
    follow: "Follow us on Instagram",
    testers: "Try our apps before everyone else",
  },
} as const;

const HOME_NEWS = 3;

// Home page of the studio. Each route passes its locale, so the exported HTML is already in that language.
export function HomeContent({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const isArabic = locale === "ar";
  const base = isArabic ? "" : "/en";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;
  const [lead, ...rest] = gameSlugs;
  const first = games[lead];
  const latest = news[0];

  return (
    <PageShell locale={locale} switchHref={isArabic ? "/en" : "/"}>
      <section className="hero">
        <div className="hero-copy">
          <h1>{t.title}</h1>
          <p className="hero-lead">{t.lead}</p>
          <div className="hero-actions">
            <a href="#games" className="btn">{t.games}</a>
            <a href="#apps" className="btn btn-quiet">{t.apps}</a>
          </div>
        </div>
        <FennecMark className="hero-mark" />
        <Link href={`${base}/news/${latest.slug}`} className="hero-latest">
          <span className="dot" aria-hidden="true" />
          <span className="hero-latest-label">{t.latest}</span>
          <strong>{latest[locale].title}</strong>
          <time dateTime={latest.date}>{formatDate(latest.date, locale)}</time>
        </Link>
      </section>

      <section className="band" id="games" aria-labelledby="games-title">
        <div className="head">
          <h2 id="games-title">{t.games}</h2>
          <p>{t.gamesLead}</p>
        </div>

        <Link href={`${base}/games/${lead}`} className="lead-game">
          <span className="lead-game-pic">
            <Image src={first.cover} alt={first[locale].coverAlt} width={1600} height={1067} priority />
          </span>
          <span className="lead-game-copy">
            <span className="status status-new">{first[locale].status}</span>
            <strong className="lead-game-name" dir="ltr">{first.name}</strong>
            <span className="lead-game-line">{first[locale].line}</span>
            <span className="go">{t.about} <Arrow size={18} aria-hidden="true" /></span>
          </span>
        </Link>

        <ul className="duo">
          {rest.map((slug) => (
            <li key={slug}>
              <Link href={`${base}/games/${slug}`} className="game-card">
                <span className="game-card-pic">
                  <Image src={games[slug].cover} alt={games[slug][locale].coverAlt} width={1200} height={675} />
                </span>
                <span className="status">{games[slug][locale].status}</span>
                <strong className="game-card-name" dir="ltr">{games[slug].name}</strong>
                <span className="game-card-line">{games[slug][locale].line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" id="apps" aria-labelledby="apps-title">
        <div className="head">
          <h2 id="apps-title">{t.apps}</h2>
          <p>{t.appsLead}</p>
        </div>
        <AppRows slugs={homeSlugs} locale={locale} />
        <p className="apps-all"><Link href={`${base}/projects`} className="go">{t.allApps} <Arrow size={18} aria-hidden="true" /></Link></p>
      </section>

      <section className="band" id="news" aria-labelledby="news-title">
        <div className="head head-link">
          <h2 id="news-title">{t.news}</h2>
          <Link href={`${base}/news`} className="go">{t.allNews} <Arrow size={18} aria-hidden="true" /></Link>
        </div>
        <NewsRows posts={news.slice(0, HOME_NEWS)} locale={locale} />
      </section>

      <section className="close" id="contact" aria-label={isArabic ? "الاستوديو والتواصل" : "Studio and contact"}>
        <div className="close-inner">
          <p className="close-studio">{t.studio}</p>
          <Link href={`${base}/vision`} className="go go-light">{t.more} <Arrow size={18} aria-hidden="true" /></Link>
          <div className="close-contact">
            <p>{t.contact}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="close-mail" dir="ltr">{CONTACT_EMAIL}</a>
            <div className="close-actions">
              <a href={SOCIAL_LINKS[0].href} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                {t.follow} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <button type="button" className="btn btn-line" data-open-testers>{t.testers}</button>
            </div>
          </div>
        </div>
      </section>

      <TesterPopup locale={locale} />
    </PageShell>
  );
}
