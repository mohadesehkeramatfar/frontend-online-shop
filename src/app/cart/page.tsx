import { createMetadata } from "@/lib/seo";
import { CartClient } from "./CartClient";

export const metadata = createMetadata({
  title: "سبد خرید",
  description: "مدیریت سبد خرید، تغییر تعداد کالا، حذف محصول و مشاهده مبلغ کل سفارش.",
  path: "/cart"
});

export default function CartPage() {
  return <CartClient />;
}
