import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell } from "../components/PageShell";
import { games } from "../games/game-data";
import { SOCIAL_LINKS } from "../site-config";
import { formatDate, news, type NewsPost } from "./news-data";
import { NewsRows } from "./news-rows";

type Locale = "ar" | "en";

export function NewsIndex({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";
  const base = isArabic ? "" : "/en";
  return (
    <PageShell locale={locale} switchHref={isArabic ? "/en/news" : "/news"}>
      <div className="page">
        <header className="page-head">
          <h1>{isArabic ? "الأخبار" : "News"}</h1>
          <p>{isArabic ? "ما الجديد في ألعابنا وتطبيقاتنا." : "What is new in our games and apps."}</p>
        </header>
        <ul className="posts">
          {news.map((post, i) => (
            <li key={post.slug}>
              <Link href={`${base}/news/${post.slug}`} className="post-card">
                <span className="post-pic">
                  <Image src={post.image} alt={post[locale].imageAlt} width={1600} height={900} priority={i < 2} />
                </span>
                <span className="post-copy">
                  <span className="post-meta">
                    <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                    <span dir="ltr">{post.game ? games[post.game].name : "Fennec"}</span>
                  </span>
                  <strong>{post[locale].title}</strong>
                  <span>{post[locale].summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}

export function NewsArticle({ post, locale }: { post: NewsPost; locale: Locale }) {
  const isArabic = locale === "ar";
  const base = isArabic ? "" : "/en";
  const Back = isArabic ? ArrowRight : ArrowLeft;
  const Go = isArabic ? ArrowLeft : ArrowRight;
  const game = post.game ? games[post.game] : null;
  const others = news.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <PageShell locale={locale} switchHref={`${isArabic ? "/en" : ""}/news/${post.slug}`}>
      <article className="page article">
        <Link href={`${base}/news`} className="back"><Back size={17} aria-hidden="true" /> {isArabic ? "كل الأخبار" : "All news"}</Link>
        <header className="article-head">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <h1>{post[locale].title}</h1>
        </header>
        <Image className="article-pic" src={post.image} alt={post[locale].imageAlt} width={1600} height={900} priority />
        <div className="article-body">
          {post[locale].body.map((text) => <p key={text}>{text}</p>)}
          <p className="article-next">
            {game ? (
              <Link href={`${base}/games/${post.game}`} className="btn">
                {isArabic ? "صفحة" : "See"} <span dir="ltr">{game.name}</span> <Go size={17} aria-hidden="true" />
              </Link>
            ) : (
              <Link href={`${base}/#games`} className="btn">{isArabic ? "شاهد الألعاب" : "See the games"} <Go size={17} aria-hidden="true" /></Link>
            )}
            <a href={SOCIAL_LINKS[0].href} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              {isArabic ? "تابعنا على Instagram" : "Follow us on Instagram"}
            </a>
          </p>
        </div>
        <section className="more-news" aria-labelledby="more-news">
          <h2 id="more-news">{isArabic ? "أخبار أخرى" : "More news"}</h2>
          <NewsRows posts={others} locale={locale} />
        </section>
      </article>
    </PageShell>
  );
}
