import type { Metadata } from "next";
import { pageMetadata } from "../../seo/site-metadata";
import { PassCheckout } from "./pass-checkout";

export const metadata: Metadata = pageMetadata({
  title: "باس البكالوريا 2027 | Fennec",
  description:
    "كل أدوات الامتحان في تطبيق مراجعة البكالوريا حتى 30 جوان 2027: مواضيع البكالوريا السابقة، خطة المراجعة، نقاط الضعف ومراجعة ليلة الامتحان. دفعة واحدة بالبطاقة الذهبية أو CIB أو BaridiMob.",
  path: "/bac/pass",
  locale: "ar",
});

export default function Page() {
  return <PassCheckout />;
}
