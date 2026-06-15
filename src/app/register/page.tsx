import { Suspense } from "react";
import { createMetadata } from "@/lib/seo";
import { RegisterClient } from "./RegisterClient";

export const metadata = createMetadata({
  title: "ثبت‌نام",
  description: "ثبت‌نام در فروشگاه با شماره موبایل، رمز عبور و ساختار آماده برای اعتبارسنجی بک‌اند.",
  path: "/register"
});

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterClient />
    </Suspense>
  );
}
