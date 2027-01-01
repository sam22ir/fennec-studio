"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Loader2, X } from "lucide-react";

type Locale = "en" | "ar";
type Status = "idle" | "sending" | "done" | "error";

// Values sent as `interest`. Keep in step with the project slugs where one exists.
const APP_OPTIONS = ["any", "koupa", "bac"] as const;

const STORAGE_KEY = "fennec-testers";
const SHOW_DELAY_MS = 6000;
const DISMISS_DAYS = 7;
const CLOSE_AFTER_DONE_MS = 4000;

const COPY = {
  en: {
    teaser: "Want to test our apps before everyone else?",
    join: "Join",
    close: "Close",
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
    },
    consent: "I agree that Fennec Vision may email me about testing.",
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
    teaser: "تريد تجربة تطبيقاتنا قبل الجميع؟",
    join: "انضم",
    close: "إغلاق",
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
    },
    consent: "أوافق على أن تراسلني Fennec Vision بخصوص الاختبار.",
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

type Remembered = { state: "joined" | "dismissed"; at: number };

// Light per-visitor memory. Storage can be blocked or empty, so every access is guarded.
function readRemembered(): Remembered | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Remembered) : null;
  } catch {
    return null;
  }
}

function remember(state: Remembered["state"]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ state, at: Date.now() }));
  } catch {
    /* storage unavailable: the banner may show again next visit, which is fine */
  }
}

function shouldStaySilent(): boolean {
  const saved = readRemembered();
  if (!saved) return false;
  if (saved.state === "joined") return true;
  return Date.now() - saved.at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
}

// Cookie-style closed-testing banner at the bottom of the page. It appears after a short
// delay, can be dismissed, and posts to the /api/waitlist Pages Function (D1).
// Any element with `data-open-testers` on the page opens it, already expanded.
export function TesterPopup({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [email, setEmail] = useState("");
  const [app, setApp] = useState<(typeof APP_OPTIONS)[number]>("any");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot, real people leave it empty
  const [status, setStatus] = useState<Status>("idle");
  const [errorKey, setErrorKey] = useState<keyof typeof t.errors>("generic");

  // Show by itself after a short delay, unless the visitor already dismissed it or joined.
  useEffect(() => {
    if (shouldStaySilent()) return;
    const timer = window.setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Opened on purpose from a button on the page: show it, already expanded.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("[data-open-testers]")) {
        setVisible(true);
        setExpanded(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => {
    setVisible(false);
    setExpanded(false);
    if (status !== "done") remember("dismissed");
  };

  // Escape closes it while it is on screen.
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, status]);

  // After a successful sign-up, show the thanks for a moment and then tuck it away for good.
  useEffect(() => {
    if (status !== "done") return;
    remember("joined");
    const timer = window.setTimeout(() => {
      setVisible(false);
      setExpanded(false);
    }, CLOSE_AFTER_DONE_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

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

  if (!visible) return null;

  return (
    <aside className={`tp${expanded ? " is-open" : ""}`} role="dialog" aria-label={t.title} aria-live="polite">
      <button type="button" className="tp-close" onClick={close} aria-label={t.close}>
        <X size={18} aria-hidden="true" />
      </button>

      {status === "done" ? (
        <p className="tp-done" role="status">
          <Check size={20} aria-hidden="true" />
          {t.done}
        </p>
      ) : expanded ? (
        <form className="tp-form" onSubmit={submit} noValidate>
          <h3 className="tp-title">{t.title}</h3>
          <p className="tp-desc">{t.desc}</p>

          <div className="tp-row">
            <label className="tp-field">
              <span className="tp-label">{t.emailLabel}</span>
              <input
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                required
                autoFocus
                maxLength={254}
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-describedby="tp-hint"
              />
            </label>
            <label className="tp-field">
              <span className="tp-label">{t.appLabel}</span>
              <select name="interest" value={app} onChange={(e) => setApp(e.target.value as (typeof APP_OPTIONS)[number])}>
                {APP_OPTIONS.map((key) => (
                  <option key={key} value={key}>
                    {t.apps[key]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="tp-hint" id="tp-hint">
            {t.emailHint}
          </p>

          {/* Honeypot: hidden from people and screen readers. */}
          <div className="tp-trap" aria-hidden="true">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>

          <label className="tp-consent">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>{t.consent}</span>
          </label>

          <button type="submit" className="btn tp-submit" disabled={status === "sending"}>
            {status === "sending" ? <Loader2 size={17} className="tp-spin" aria-hidden="true" /> : null}
            {status === "sending" ? t.sending : t.submit}
          </button>

          {status === "error" ? (
            <p className="tp-error" role="alert">
              {t.errors[errorKey]}
            </p>
          ) : null}
        </form>
      ) : (
        <div className="tp-bar">
          <p className="tp-teaser">{t.teaser}</p>
          <button type="button" className="btn tp-join" onClick={() => setExpanded(true)}>
            {t.join}
          </button>
        </div>
      )}
    </aside>
  );
}
