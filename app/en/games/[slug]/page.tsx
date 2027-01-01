import type { Metadata } from "next";
import { JsonLd } from "../../../components/JsonLd";
import { games, gameSlugs, type GameSlug } from "../../../games/game-data";
import { GamePage } from "../../../games/game-page";
import { gameJsonLd } from "../../../seo/json-ld";
import { pageMetadata } from "../../../seo/site-metadata";

type Props = { params: Promise<{ slug: GameSlug }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return gameSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = games[slug];
  return pageMetadata({
    title: `${game.name} | Fennec`,
    description: game.en.line,
    path: `/en/games/${slug}`,
    locale: "en",
    translations: { ar: `/games/${slug}`, en: `/en/games/${slug}` },
    image: { path: game.og, alt: game.en.wideAlt },
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return (
    <>
      <JsonLd data={gameJsonLd(slug, "en")} />
      <GamePage slug={slug} locale="en" />
    </>
  );
}
