"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";

type Locale = "en" | "ar";
type Status = "idle" | "sending" | "done" | "error";

// Values sent as `interest`. Keep in step with the project slugs where one exists.
const APP_OPTIONS = ["any", "koupa", "bac", "nabdh", "masroof"] as const;

const COPY = {
  en: {
    title: "Join our closed testing",
    desc: "Leave the email of your Google account and we will add you when a new app opens for testing on Google Play.",
    emailLabel: "Google account email",
    emailPlaceholder: "you@gmail.com",
    emailHint: "Google Play only accepts Google accounts, so a Gmail address works best.",
    appLabel: "Which app?",
    apps: {
      any: "Any app",
      koupa: "Koupa",
      bac: "BAC Revision",
      nabdh: "Nabdh",
      masroof: "Masroof",
    },
    consent:
      "I agree that Fennec Vision may email me about testing. My email is stored on Cloudflare servers in Europe, and I can ask to delete it anytime.",
    submit: "Join the list",
    sending: "Sending",
    done: "You are on the list. We will email you when a test opens.",
    errors: {
      invalid_email: "That email does not look right. Check it and try again.",
      consent_required: "Please tick the box to agree before joining.",
      generic: "Something went wrong. Please try again in a moment.",
    },
  },
  ar: {
    title: "انضم إلى الاختبار المغلق",
    desc: "اترك بريد حساب Google الخاص بك، وسنضيفك عندما يُفتح تطبيق جديد للاختبار على Google Play.",
    emailLabel: "بريد حساب Google",
    emailPlaceholder: "you@gmail.com",
    emailHint: "يقبل Google Play حسابات Google فقط، لذلك عنوان Gmail هو الأنسب.",
    appLabel: "أي تطبيق؟",
    apps: {
      any: "أي تطبيق",
      koupa: "Koupa",
      bac: "مراجعة البكالوريا",
      nabdh: "نبض",
      masroof: "مصاريف",
    },
    consent:
      "أوافق على أن تراسلني Fennec Vision بخصوص الاختبار. يُحفظ بريدي على خوادم Cloudflare في أوروبا، ويمكنني طلب حذفه في أي وقت.",
    submit: "انضم إلى القائمة",
    sending: "جارٍ الإرسال",
    done: "تمت إضافتك إلى القائمة. سنراسلك عندما يُفتح اختبار جديد.",
    errors: {
      invalid_email: "البريد غير صحيح، تحقق منه وحاول مرة أخرى.",
      consent_required: "يرجى تحديد خانة الموافقة قبل الانضمام.",
      generic: "حدث خطأ ما. حاول مرة أخرى بعد قليل.",
    },
  },
} as const;

// Closed-testing sign-up form. Posts to the /api/waitlist Pages Function (D1).
export function TesterSignup({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [email, setEmail] = useState("");
  const [app, setApp] = useState<(typeof APP_OPTIONS)[number]>("any");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot, real people leave it empty
  const [status, setStatus] = useState<Status>("idle");
  const [errorKey, setErrorKey] = useState<keyof typeof t.errors>("generic");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    if (!consent) {
      setErrorKey("consent_required");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, interest: app, consent, locale, website }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && data?.ok) {
        setStatus("done");
        return;
      }
      const code = data?.error;
      setErrorKey(code === "invalid_email" || code === "consent_required" ? code : "generic");
      setStatus("error");
    } catch {
      setErrorKey("generic");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="ts" id="testers">
        <p className="ts-done" role="status">
          <Check size={20} aria-hidden="true" />
          {t.done}
        </p>
      </div>
    );
  }

  return (
    <form className="ts" id="testers" onSubmit={submit} noValidate>
      <h3 className="ts-title">{t.title}</h3>
      <p className="ts-desc">{t.desc}</p>

      <div className="ts-row">
        <label className="ts-field">
          <span className="ts-label">{t.emailLabel}</span>
          <input
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            required
            maxLength={254}
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby="ts-hint"
          />
        </label>
        <label className="ts-field">
          <span className="ts-label">{t.appLabel}</span>
          <select name="interest" value={app} onChange={(e) => setApp(e.target.value as (typeof APP_OPTIONS)[number])}>
            {APP_OPTIONS.map((key) => (
              <option key={key} value={key}>
                {t.apps[key]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="ts-hint" id="ts-hint">
        {t.emailHint}
      </p>

      {/* Honeypot: hidden from people and screen readers. */}
      <div className="ts-trap" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <label className="ts-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>{t.consent}</span>
      </label>

      <button type="submit" className="hx-btn-primary ts-submit" disabled={status === "sending"}>
        {status === "sending" ? <Loader2 size={17} className="ts-spin" aria-hidden="true" /> : null}
        {status === "sending" ? t.sending : t.submit}
      </button>

      {status === "error" ? (
        <p className="ts-error" role="alert">
          {t.errors[errorKey]}
        </p>
      ) : null}
    </form>
  );
}
