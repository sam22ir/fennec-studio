"use client";

import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { INSTAGRAM_DM } from "../../site-config";
import styles from "./pass.module.css";
import { BARIDIMOB_RIP, FALLBACK_PRICE, formatDzd, PASS_API, PASS_INCLUDES, type Price } from "./pass-config";

type Method = "edahabia" | "cib";

export function PassCheckout() {
  const [price, setPrice] = useState<Price | null>(null);
  const [busy, setBusy] = useState<Method | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(new URLSearchParams(window.location.search).has("failed"));
    if (!PASS_API) return;
    fetch(`${PASS_API}/price`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json: Price | null) => {
        if (json && typeof json.amount === "number") setPrice(json);
      })
      .catch(() => {});
  }, []);

  async function pay(method: Method) {
    if (!PASS_API || busy) return;
    setBusy(method);
    setError(null);
    try {
      const response = await fetch(`${PASS_API}/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method }),
      });
      const json = (await response.json()) as { url?: string };
      if (!response.ok || !json.url) throw new Error("checkout");
      window.location.href = json.url;
    } catch {
      setError("تعذّر فتح صفحة الدفع. أعد المحاولة بعد قليل، أو ادفع عبر BaridiMob.");
      setBusy(null);
    }
  }

  const amount = price?.amount ?? FALLBACK_PRICE;
  return (
    <>
      <Header locale="ar" isArabic switchHref="/en" anchorBase="/" />
      <main className={styles.page}>
        <span className={styles.badge}>تطبيق مراجعة البكالوريا</span>
        <h1 className={styles.title}>باس البكالوريا 2027</h1>
        <p className={styles.lead}>
          كل أدوات الامتحان في التطبيق حتى 30 جوان 2027. تدفع مرة واحدة، ولا يتجدد شيء. الدروس والتمارين تبقى مجانية
          للجميع.
        </p>

        {failed ? <p className={styles.error}>لم يكتمل الدفع. يمكنك المحاولة مرة أخرى.</p> : null}

        <section className={styles.card} aria-label="السعر">
          <div className={styles.price}>
            <span className={styles.amount}>{formatDzd(amount)}</span>
            {price?.founding ? <span className={styles.old}>{formatDzd(FALLBACK_PRICE)}</span> : null}
          </div>
          {price?.founding ? (
            <p className={styles.note}>
              {`سعر المؤسسين: بقي ${price.foundingLeft} باس بهذا السعر، حتى 28 فيفري 2027.`}
            </p>
          ) : null}
          <p className={styles.note}>إن كان عمرك أقل من 18 سنة، اطلب من وليّك أن يدفع.</p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2}>ما يفتحه الباس</h2>
          <ul className={styles.list}>
            {PASS_INCLUDES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2}>كيف يعمل</h2>
          <ol className={styles.steps}>
            <li>ادفع بالبطاقة أو عبر BaridiMob.</li>
            <li>تحصل على رمز تفعيل من 12 حرفًا ورقمًا.</li>
            <li>في التطبيق: الإعدادات ثم «رمز التفعيل»، وأدخل الرمز.</li>
          </ol>
          <p className={styles.note}>الرمز يعمل على هاتف واحد، ويمكن نقله مرة واحدة إلى هاتف جديد.</p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2}>الدفع بالبطاقة</h2>
          {PASS_API ? (
            <div className={styles.buttons}>
              <button type="button" className={styles.button} disabled={busy !== null} onClick={() => void pay("edahabia")}>
                {busy === "edahabia" ? "جارٍ فتح صفحة الدفع…" : "البطاقة الذهبية (Edahabia)"}
              </button>
              <button type="button" className={styles.button} disabled={busy !== null} onClick={() => void pay("cib")}>
                {busy === "cib" ? "جارٍ فتح صفحة الدفع…" : "بطاقة CIB"}
              </button>
            </div>
          ) : (
            <p className={styles.note}>الدفع بالبطاقة غير متاح بعد. ادفع عبر BaridiMob.</p>
          )}
          {error ? <p className={styles.error}>{error}</p> : null}
          <p className={styles.note}>الدفع عبر Chargily Pay، ويظهر الرمز مباشرة بعد الدفع.</p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2}>الدفع عبر BaridiMob أو البريد</h2>
          {BARIDIMOB_RIP ? (
            <>
              <p className={styles.note}>{`حوّل ${formatDzd(amount)} إلى هذا الحساب:`}</p>
              <div className={styles.rip}>{BARIDIMOB_RIP}</div>
              <p className={styles.note}>ثم أرسل صورة الوصل في رسالة على إنستغرام، ونرسل لك الرمز في الرسالة نفسها.</p>
            </>
          ) : (
            <p className={styles.note}>راسلنا على إنستغرام لتحصل على رقم الحساب، ثم أرسل صورة الوصل ونرسل لك الرمز.</p>
          )}
          <a className={`${styles.button} ${styles.secondary}`} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
            مراسلة Fennec على إنستغرام
          </a>
        </section>
      </main>
    </>
  );
}
