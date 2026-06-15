import { createMetadata } from "@/lib/seo";
import { CheckoutClient } from "./CheckoutClient";

export const metadata = createMetadata({
  title: "تسویه حساب",
  description: "ورود کاربر، ثبت آدرس تحویل و آماده‌سازی اتصال به درگاه پرداخت آنلاین.",
  path: "/checkout"
});

export default function CheckoutPage() {
  return <CheckoutClient />;
}
