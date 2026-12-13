import type { Metadata } from "next";
import { OrderCode } from "./order-code";

export const metadata: Metadata = {
  title: "رمز التفعيل | باس البكالوريا 2027",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <OrderCode />;
}
