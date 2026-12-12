import Image from "next/image";

// One real Lamsa Studio result: the phone photo and the studio shot made from it.
export function LamsaShowcase({ isArabic }: { isArabic: boolean }) {
  const t = isArabic
    ? { before: "صورة بالهاتف", after: "بعد Lamsa Studio", beforeAlt: "قارورة عطر مصوّرة بالهاتف فوق طاولة", afterAlt: "نفس القارورة في صورة استوديو" }
    : { before: "Phone photo", after: "After Lamsa Studio", beforeAlt: "A perfume bottle shot with a phone on a table", afterAlt: "The same bottle as a studio shot" };
  return (
    <div className="ls-pair">
      <figure className="ls-shot">
        <Image src="/projects/lamsa-studio/before.webp" alt={t.beforeAlt} width={720} height={720} />
        <figcaption>{t.before}</figcaption>
      </figure>
      <figure className="ls-shot ls-shot-after">
        <Image src="/projects/lamsa-studio/after.webp" alt={t.afterAlt} width={720} height={720} />
        <figcaption>{t.after}</figcaption>
      </figure>
    </div>
  );
}
