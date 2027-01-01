import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "../../components/JsonLd";
import { findPost, news } from "../news-data";
import { NewsArticle } from "../news-pages";
import { newsJsonLd } from "../../seo/json-ld";
import { pageMetadata } from "../../seo/site-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: `${post.ar.title} | Fennec`,
    description: post.ar.summary,
    path: `/news/${post.slug}`,
    locale: "ar",
    translations: { ar: `/news/${post.slug}`, en: `/en/news/${post.slug}` },
    image: { path: post.og, alt: post.ar.imageAlt },
    publishedTime: post.date,
  });
}

export default async function NewsPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <JsonLd data={newsJsonLd(post, "ar")} />
      <NewsArticle post={post} locale="ar" />
    </>
  );
}
