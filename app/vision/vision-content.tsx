"use client";

import { useEffect } from "react";
import { INSTAGRAM_DM, SOCIAL_LINKS } from "../site-config";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Cpu, Globe, Languages, MapPin, Gauge, Type } from "lucide-react";
import { Header } from "../components/Header";
import { visionFaq } from "./vision-faq";
import { EcosystemOrbit } from "./ecosystem-orbit";

type Locale = "en" | "ar";

const copy = {
  en: {
    manifestoBadge: "Our Vision",
    vision: "Every Algerian handles their day from their phone, clearly and in their own language, without queues or waiting",
    pillarsTitle: "Three commitments that shape every product",
    pillars: [
      { title: "Utility over Speculation", desc: "Every screen must deliver immediate everyday value. We build for patients, merchants, and families, not investor decks", icon: Compass },
      { title: "Resilient by Architecture", desc: "Designed for unstable 3G/4G networks, instant cache recovery, zero bloated dependencies, and lightweight footprints", icon: Cpu },
      { title: "Authentic Arabic UX", desc: "RTL is not a CSS property we flip at the end. Typography, visual rhythm, and microcopy are authored natively in Arabic", icon: Globe },
    ],
    mapBadge: "Ecosystem",
    mapTitle: "Six apps, one vision",
    hubLabel: "Vision",
    principlesBadge: "Studio Principles",
    principlesTitle: "How we build",
    product: [
      { title: "Local by design", text: "Algeria as lived context, not as surface decoration" },
      { title: "Clear at every step", text: "Direct language and legible interaction" },
      { title: "Useful before clever", text: "Every visual idea supports comprehension or identity" },
      { title: "Bilingual by default", text: "English and Arabic, equally intentional" },
    ],
    nextBadge: "What's Next",
    nextTitle: "Be the first to try what's coming",
    nextSlots: [
      { name: "Koupa", status: "Closed testing on Google Play", text: "Barbers and customers can join the test now: message KOUPA." },
      { name: "BAC Revision", status: "Closed testing on Google Play", text: "3AS students can join the test now: message BAC." },
      { name: "Salon booking app", status: "New name coming", text: "Booking with a beauty salon specialist, without a phone call." },
    ],
    nextCta: "Message Fennec on Instagram",
    followCta: "Follow on Instagram",
    homeLink: "Back to the home page",
    homeHint: "See every app, the studio and how to reach us",
    footerTagline: "Independent Digital Product Engineering in Algiers",
    footerRights: "All rights reserved",
    contactCta: "Start a project",
    footerNav: [["Stance", "#vision"], ["Work", "#work"], ["Principles", "#principles"], ["Contact", "#contact"]],
  },
  ar: {
    manifestoBadge: "رؤيتنا",
    vision: "أن يُنجز كل جزائري شؤون يومه من هاتفه، بوضوح وبلغته، دون طوابير ولا انتظار",
    pillarsTitle: "ثلاثة التزامات تشكّل كل منتج",
    pillars: [
      { title: "الفائدة الملموسة أولا", desc: "كل شاشة يجب أن تقدم قيمة حقيقية مباشرة. نصمم للمريض، والتاجر، والعائلة، وليس للعروض الاستثمارية التقديرية", icon: Compass },
      { title: "المتانة في أصعب الظروف", desc: "أنظمة مصممة لشبكات الهاتف المتقلبة، وتخزين محلي فوري، دون مكتبات ثقيلة أو اعتمادات هشة", icon: Cpu },
      { title: "عربية أصيلة من الأساس", desc: "دعم الاتجاه (RTL) ليس مجرد خاصية CSS نفعّلها في النهاية. التيبوغرافيا والإيقاع البصري والنصوص مصممة بالعربية أولا", icon: Globe },
    ],
    mapBadge: "المنظومة",
    mapTitle: "ستة تطبيقات، رؤية واحدة",
    hubLabel: "الرؤية",
    principlesBadge: "مبادئ الاستوديو",
    principlesTitle: "كيف نبني",
    product: [
      { title: "محلي بالتصميم", text: "الجزائر واقعاً معاشاً، لا زينة سطحية" },
      { title: "واضح في كل خطوة", text: "لغة مباشرة وتفاعل مقروء" },
      { title: "المفيد قبل البارع", text: "كل فكرة بصرية تخدم الفهم أو الهوية" },
      { title: "ثنائي اللغة بالأصل", text: "الإنجليزية والعربية، بقصد متساوٍ" },
    ],
    nextBadge: "ما القادم",
    nextTitle: "كن أول من يجرّب ما هو قادم",
    nextSlots: [
      { name: "Koupa", status: "اختبار مغلق على Google Play", text: "الحلاقون والزبائن يقدرون ينضمو للتجربة الآن: راسلنا بكلمة KOUPA." },
      { name: "مراجعة البكالوريا", status: "اختبار مغلق على Google Play", text: "تلاميذ 3 ثانوي يقدرون ينضمو للتجربة الآن: راسلنا بكلمة BAC." },
      { name: "تطبيق حجز الصالونات", status: "اسم جديد قريبًا", text: "الحجز عند مختصة في صالون التجميل، بلا مكالمة." },
    ],
    nextCta: "راسل Fennec على Instagram",
    followCta: "تابعنا على Instagram",
    homeLink: "العودة إلى الصفحة الرئيسية",
    homeHint: "كل التطبيقات، الاستوديو، وطريقة التواصل معنا",
    footerTagline: "استوديو Fennec، هندسة وتصميم المنتجات الرقمية المستقلة في الجزائر",
    footerRights: "جميع الحقوق محفوظة",
    contactCta: "ابدأ مشروعك",
    footerNav: [["موقفنا", "#vision"], ["أعمالنا", "#work"], ["مبادئنا", "#principles"], ["تواصل", "#contact"]],
  },
} as const;

const pillarIcons = [Compass, Cpu, Globe];
const principleIcons = [MapPin, Type, Gauge, Languages];

// Shared Vision page body. Each route passes its locale so the static HTML
// already contains that language's copy.
export function VisionContent({ initialLocale }: { initialLocale: Locale }) {
  const locale = initialLocale;
  const isArabic = locale === "ar";
  const t = copy[locale];
  const anchorBase = isArabic ? "/" : "/en";
  const homeHref = isArabic ? "/" : "/en";
  const BackArrow = isArabic ? ArrowRight : ArrowLeft;
  const GoArrow = isArabic ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [locale, isArabic]);


  return (
    <div className={`fennec-taste-root ${isArabic ? "is-rtl" : "is-ltr"}`} dir={isArabic ? "rtl" : "ltr"}>
      <Header locale={locale} isArabic={isArabic} switchHref={isArabic ? "/en/vision" : "/vision"} anchorBase={anchorBase} />

      <main id="main-content" className="vs-page">
        <div className="vs-back-row">
          <Link href={homeHref} className="vs-back-pill">
            <BackArrow size={16} aria-hidden="true" />
            <span>{t.homeLink}</span>
          </Link>
        </div>
        {/* 1. MANIFESTO */}
        <section className="vx vs-manifesto" id="manifesto">
          <div className="vx-inner">
            <div className="vx-statement">
              <span className="kicker">{t.manifestoBadge}</span>
              <p className="vx-title vs-vision-line">{t.vision}</p>
            </div>
            <div className="vs-pillars">
              <h2 className="vs-subtitle">{t.pillarsTitle}</h2>
              <ol className="vs-pillar-list">
                {t.pillars.map((pillar, i) => {
                  const Icon = pillarIcons[i];
                  return (
                    <li key={pillar.title} className="vs-pillar">
                      <span className="st-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                      <h3 className="sw-title">{pillar.title}</h3>
                      <p className="sw-desc">{pillar.desc}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* 2. ECOSYSTEM MAP */}
        <section className="vs-map-section" id="ecosystem" aria-labelledby="vs-map-title">
          <div className="vs-map-inner">
            <div className="section-header">
              <span className="section-badge">{t.mapBadge}</span>
              <h2 className="section-title" id="vs-map-title">{t.mapTitle}</h2>
            </div>
            <EcosystemOrbit locale={locale} hubLabel={t.hubLabel} />
          </div>
        </section>

        {/* 3. STUDIO PRINCIPLES */}
        <section className="st vs-principles" id="principles">
          <div className="st-inner">
            <div className="vs-principles-head">
              <span className="kicker">{t.principlesBadge}</span>
              <h2 className="st-title">{t.principlesTitle}</h2>
            </div>
            <ul className="vs-principle-list">
              {t.product.map((item, i) => {
                const Icon = principleIcons[i];
                return (
                  <li key={item.title} className="vs-principle">
                    <span className="st-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                    <h3 className="sw-title">{item.title}</h3>
                    <p className="sw-desc">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 4. WHAT'S NEXT */}
        <section className="vs-next" id="next" aria-labelledby="vs-next-title">
          <div className="vs-next-inner">
            <span className="kicker">{t.nextBadge}</span>
            <h2 className="section-title" id="vs-next-title">{t.nextTitle}</h2>
            <ul className="vs-next-slots">
              {t.nextSlots.map((slot) => (
                <li key={slot.name} className="vs-next-slot">
                  <span className="vs-next-status">{slot.status}</span>
                  <h3 className="vs-next-name">{slot.name}</h3>
                  <p className="vs-next-text">{slot.text}</p>
                </li>
              ))}
            </ul>
            <div className="vs-next-actions">
              <a href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer" className="hx-btn-primary">
                <ArrowUpRight size={17} aria-hidden="true" />
                {t.nextCta}
              </a>
              <a href={SOCIAL_LINKS[0].href} target="_blank" rel="noopener noreferrer" className="ct-btn-ghost">
                {t.followCta}
              </a>
            </div>
          </div>
        </section>

        {/* 5. FAQ */}
        <section className="st vs-principles" id="faq" aria-labelledby="vs-faq-title">
          <div className="st-inner">
            <div className="vs-principles-head">
              <span className="kicker">{isArabic ? "أسئلة شائعة" : "Questions"}</span>
              <h2 className="st-title" id="vs-faq-title">{isArabic ? "أسئلة وأجوبة سريعة" : "Quick answers"}</h2>
            </div>
            <ul className="vs-principle-list">
              {visionFaq[locale].map((item) => (
                <li key={item.question} className="vs-principle">
                  <h3 className="sw-title">{item.question}</h3>
                  <p className="sw-desc">{item.answer}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. BACK TO THE HOME PAGE */}
        <section className="vs-home" aria-label={t.homeLink}>
          <Link href={homeHref} className="vs-home-card">
            <span className="vs-home-text">
              <strong>{t.homeLink}</strong>
              <small>{t.homeHint}</small>
            </span>
            <span className="vs-home-go" aria-hidden="true"><GoArrow size={22} /></span>
          </Link>
        </section>
      </main>

      <footer className="ft">
        <div className="ft-inner">
          <div className="ft-brand">
            <Link href={homeHref} className="ft-wordmark" aria-label="Fennec Vision">
              <Image src="/fennec-wordmark.webp" alt="Fennec" width={150} height={26} />
            </Link>
            <p className="ft-tag">{t.footerTagline}</p>
          </div>
          <nav className="ft-nav" aria-label={isArabic ? "روابط سريعة" : "Footer"}>
            {t.footerNav.map(([label, id]) => (
              <a key={id} href={`${anchorBase}${id}`}>{label}</a>
            ))}
            {SOCIAL_LINKS.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </nav>
          <span className="ft-copy">
            © {new Date().getFullYear()} Fennec Vision. {t.footerRights}
          </span>
        </div>
      </footer>
    </div>
  );
}
