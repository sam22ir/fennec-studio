import Link from "next/link";
import { games } from "../games/game-data";
import { formatDate, type NewsPost } from "./news-data";

// Compact list of posts: date, game and title. Used on the home page and on each game's page.
export function NewsRows({ posts, locale }: { posts: readonly NewsPost[]; locale: "ar" | "en" }) {
  const base = locale === "ar" ? "" : "/en";
  return (
    <ul className="news-rows">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`${base}/news/${post.slug}`} className="news-row">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <strong>{post[locale].title}</strong>
            <span className="news-tag" dir="ltr">{post.game ? games[post.game].name : "Fennec"}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
