import { PageShell } from "../components/PageShell";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../site-config";
import { visionFaq } from "./vision-faq";

const copy = {
  ar: {
    title: "الاستوديو",
    vision: "نريد أن يُنجز كل جزائري شؤون يومه من هاتفه، بوضوح وبلغته، دون طوابير ولا انتظار",
    intro: [
      "بهذه الرؤية بدأ Fennec: تطبيقات صغيرة وواضحة، بالعربية أولًا.",
      "واليوم نضيف إليها الألعاب، لأننا نريد أيضًا أن نروي قصصًا ونبني عوالم يلعب فيها الناس بلغتهم.",
    ],
    rulesTitle: "كيف نعمل",
    rules: [
      ["الفائدة أولًا", "كل شاشة تقدم شيئًا نافعًا أو ممتعًا. وما لا يفعل ذلك نحذفه."],
      ["خفيف على الهاتف", "نختبر على هواتف عادية وشبكات متقلبة، لا على أجهزة غالية فقط."],
      ["العربية من البداية", "الخط والاتجاه والنصوص تُصمم بالعربية أولًا، ولا تُترجم في النهاية."],
    ],
    faq: "أسئلة شائعة",
    email: "راسلنا",
    follow: "تابعنا على Instagram",
  },
  en: {
    title: "The studio",
    vision: "We want every Algerian to handle their day from their phone, clearly and in their own language, without queues or waiting",
    intro: [
      "Fennec began with this vision: small, clear apps, in Arabic first.",
      "Now we add games, because we also want to tell stories and build worlds people can play in their own language.",
    ],
    rulesTitle: "How we work",
    rules: [
      ["Useful first", "Every screen gives something useful or fun. What doesn't, we remove."],
      ["Light on the phone", "We test on ordinary phones and unsteady networks, not only on expensive devices."],
      ["Arabic from the start", "Type, direction and words are designed in Arabic first, not translated at the end."],
    ],
    faq: "Questions",
    email: "Email us",
    follow: "Follow us on Instagram",
  },
} as const;

// The studio page (/vision). Each route passes its locale so the static HTML already contains that language's copy.
export function VisionContent({ locale }: { locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  const t = copy[locale];
  return (
    <PageShell locale={locale} switchHref={isArabic ? "/en/vision" : "/vision"}>
      <div className="page studio">
        <h1>{t.title}</h1>
        <p className="studio-vision">{t.vision}</p>
        <div className="studio-intro">
          {t.intro.map((text) => <p key={text}>{text}</p>)}
        </div>

        <section aria-labelledby="rules">
          <h2 id="rules">{t.rulesTitle}</h2>
          <dl className="studio-rules">
            {t.rules.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq">{t.faq}</h2>
          <dl className="studio-rules">
            {visionFaq[locale].map((item) => (
              <div key={item.question}><dt>{item.question}</dt><dd>{item.answer}</dd></div>
            ))}
          </dl>
        </section>

        <p className="studio-actions">
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn">{t.email}</a>
          <a href={SOCIAL_LINKS[0].href} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">{t.follow}</a>
        </p>
      </div>
    </PageShell>
  );
}
