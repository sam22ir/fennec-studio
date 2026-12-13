"use client";

import { useEffect, useState } from "react";
import { Header } from "../../../components/Header";
import { INSTAGRAM_DM } from "../../../site-config";
import styles from "../pass.module.css";
import { PASS_API } from "../pass-config";

type Order = { status: string; code: string | null; expiresOn: string };

const POLL_MS = 3000;
const GIVE_UP_MS = 3 * 60 * 1000;

// After Chargily's payment page: waits for the payment to be confirmed, then shows the code.
export function OrderCode() {
  const [order, setOrder] = useState<Order | null>(null);
  const [state, setState] = useState<"loading" | "waiting" | "slow" | "bad">("loading");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("order") ?? "";
    if (!PASS_API || !/^[0-9a-f]{32}$/.test(id)) {
      setState("bad");
      return;
    }
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const poll = async () => {
      try {
        const response = await fetch(`${PASS_API}/order?id=${id}`);
        if (response.status === 404 || response.status === 400) {
          setState("bad");
          return;
        }
        const json = (await response.json()) as Order;
        setOrder(json);
        if (json.code || json.status === "failed" || json.status === "canceled") return;
      } catch {
        /* try again */
      }
      if (stopped) return;
      if (Date.now() - started > GIVE_UP_MS) {
        setState("slow");
        return;
      }
      setState("waiting");
      timer = setTimeout(() => void poll(), POLL_MS);
    };
    void poll();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      /* the code is selectable anyway */
    }
  }

  return (
    <>
      <Header locale="ar" isArabic switchHref="/en" anchorBase="/" />
      <main className={styles.page}>
        <span className={styles.badge}>باس البكالوريا 2027</span>
        {order?.code ? (
          <>
            <h1 className={styles.title}>تم الدفع، هذا رمزك</h1>
            <div className={styles.code}>{order.code}</div>
            <button type="button" className={`${styles.button} ${styles.secondary}`} onClick={() => void copy(order.code!)}>
              {copied ? "تم النسخ" : "نسخ الرمز"}
            </button>
            <section className={styles.card}>
              <h2 className={styles.h2}>فعّله الآن</h2>
              <ol className={styles.steps}>
                <li>افتح تطبيق مراجعة البكالوريا.</li>
                <li>الإعدادات ثم «رمز التفعيل».</li>
                <li>أدخل الرمز واضغط «تفعيل».</li>
              </ol>
              <p className={styles.note}>
                احتفظ بالرمز: يعمل على هاتف واحد حتى 30 جوان 2027، ويمكن نقله مرة واحدة إلى هاتف جديد.
              </p>
            </section>
          </>
        ) : order && (order.status === "failed" || order.status === "canceled") ? (
          <>
            <h1 className={styles.title}>لم يكتمل الدفع</h1>
            <p className={styles.lead}>يمكنك المحاولة مرة أخرى من صفحة الباس.</p>
            <a className={styles.button} href="/bac/pass">
              العودة إلى صفحة الباس
            </a>
          </>
        ) : state === "bad" ? (
          <>
            <h1 className={styles.title}>لم نجد هذا الطلب</h1>
            <p className={styles.lead}>إن دفعت ولم يظهر رمزك، راسلنا على إنستغرام ونرسله لك.</p>
            <a className={styles.button} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
              مراسلة Fennec على إنستغرام
            </a>
          </>
        ) : state === "slow" ? (
          <>
            <h1 className={styles.title}>لم يصلنا تأكيد الدفع بعد</h1>
            <p className={styles.lead}>
              أبقِ هذه الصفحة مفتوحة وأعد تحميلها بعد قليل. إن طال الأمر، راسلنا على إنستغرام مع صورة لهذه الصفحة.
            </p>
            <a className={styles.button} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
              مراسلة Fennec على إنستغرام
            </a>
          </>
        ) : (
          <>
            <h1 className={styles.title}>نتأكد من الدفع…</h1>
            <p className={styles.lead}>يظهر رمزك هنا خلال ثوانٍ. لا تغلق الصفحة.</p>
          </>
        )}
      </main>
    </>
  );
}
