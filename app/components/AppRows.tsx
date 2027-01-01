import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, type ProjectSlug } from "../projects/project-data";
import { productBrands } from "./product-brands";

export function AppRows({ slugs, locale }: { slugs: readonly ProjectSlug[]; locale: "ar" | "en" }) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const base = locale === "ar" ? "" : "/en";
  return (
    <ul className="apps">
      {slugs.map((slug) => (
        <li key={slug}>
          <Link href={`${base}/projects/${slug}`} className="app-row">
            <span className="app-icon" style={{ background: productBrands[slug].tile }}>
              <Image src={productBrands[slug].mark} alt="" width={64} height={64} />
            </span>
            <span className="app-main">
              <strong>{projects[slug][locale].name}</strong>
              <span>{projects[slug][locale].headline}</span>
            </span>
            <span className="app-status">{projects[slug][locale].status}</span>
            <Arrow className="app-go" size={20} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
