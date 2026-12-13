// Pass BAC 2027 selling page. The app (مراجعة البكالوريا) only takes a code; the pass is sold here.

// Origin of the bac-app config Worker (store/config in sam22ir/bac-app), set at build time,
// e.g. https://bac-revision-config.<account>.workers.dev. Empty: card payment is shown as unavailable.
export const PASS_API = (process.env.NEXT_PUBLIC_PASS_API ?? "").replace(/\/+$/, "");

// BaridiMob / CCP account (RIP) for transfers, set at build time. Empty: buyers ask for it by message.
export const BARIDIMOB_RIP = process.env.NEXT_PUBLIC_BARIDIMOB_RIP ?? "";

export const PASS_INCLUDES: readonly string[] = [
  "كل مواضيع البكالوريا السابقة بوضع الامتحان، مع الإجابات النموذجية",
  "خطة مراجعة يومًا بيوم حتى البكالوريا",
  "نقاط الضعف في كل محور، والدرس الذي يجب إعادته",
  "مراجعة ليلة الامتحان",
  "تمارين بلا حدود من دفتر الأخطاء",
];

export type Price = { amount: number; founding: boolean; foundingLeft: number; expiresOn: string };

// Shown until /price answers, and if it can't be reached.
export const FALLBACK_PRICE = 2500;

export const formatDzd = (amount: number): string => `${amount.toLocaleString("fr-DZ")} دج`;
