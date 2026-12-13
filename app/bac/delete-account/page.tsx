import type { Metadata } from "next";
import { Header } from "../../components/Header";
import { INSTAGRAM_DM } from "../../site-config";
import styles from "../pass/pass.module.css";

// Google Play asks for a web page where users can ask to delete their account without the app.
const PRIVACY_EMAIL = "info.fennec.vision@gmail.com";

export const metadata: Metadata = {
  title: "حذف الحساب | تطبيق مراجعة البكالوريا",
  description: "كيف تحذف حسابك في تطبيق مراجعة البكالوريا من Fennec، من التطبيق أو دونه، وما الذي يُحذف.",
  alternates: { canonical: "/bac/delete-account" },
};

export default function Page() {
  return (
    <>
      <Header locale="ar" isArabic switchHref="/en" anchorBase="/" />
      <main className={styles.page}>
        <span className={styles.badge}>تطبيق مراجعة البكالوريا · Fennec</span>
        <h1 className={styles.title}>حذف الحساب</h1>
        <p className={styles.lead}>
          الحساب في التطبيق اختياري: تسجيل الدخول بـ Google يربط رمز التفعيل ببريدك فقط. يمكنك حذفه في أي وقت.
        </p>

        <section className={styles.card}>
          <h2 className={styles.h2}>من التطبيق</h2>
          <ol className={styles.steps}>
            <li>افتح التطبيق ثم الإعدادات.</li>
            <li>في قسم «الحساب» اضغط «حذف الحساب» ثم أكّد.</li>
          </ol>
          <p className={styles.note}>يتم الحذف فورًا.</p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2}>دون التطبيق</h2>
          <p className={styles.note}>
            {`أرسل رسالة من البريد الذي سجّلت به إلى ${PRIVACY_EMAIL} بعنوان «حذف الحساب»، أو راسلنا على إنستغرام مع البريد الذي سجّلت به. نحذف الحساب خلال 7 أيام ونرد عليك.`}
          </p>
          <div className={styles.buttons}>
            <a className={styles.button} href={`mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent("حذف الحساب")}`}>
              إرسال بريد
            </a>
            <a className={`${styles.button} ${styles.secondary}`} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
              مراسلة على إنستغرام
            </a>
          </div>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2}>ما الذي يُحذف</h2>
          <ul className={styles.list}>
            <li>بريدك الإلكتروني ومعرّف حسابك لدى Google.</li>
            <li>جلسات تسجيل الدخول، وربط رمز التفعيل بحسابك.</li>
          </ul>
          <p className={styles.note}>
            لا نحتفظ بشيء من ذلك بعد الحذف. يبقى رمز التفعيل صالحًا على هاتفك حتى نهاية مدته، ويبقى تقدّمك على هاتفك لأنه لا
            يُرسل إلى خادمنا أصلًا.
          </p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.h2} lang="en" dir="ltr">
            Delete your account (English)
          </h2>
          <p className={styles.note} lang="en" dir="ltr">
            BAC revision app by Fennec. In the app: Settings › «الحساب» › «حذف الحساب», then confirm; deletion is
            immediate. Without the app: email {PRIVACY_EMAIL} from the address you signed in with, subject &quot;Delete
            account&quot;, and we delete it within 7 days. We delete your email, Google account id, sign-in sessions and
            the link between your activation code and your account, and keep none of it. Your code keeps working on your
            phone, and your progress never leaves your phone.
          </p>
        </section>
      </main>
    </>
  );
}
