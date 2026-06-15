import { Suspense } from "react";
import { createMetadata } from "@/lib/seo";
import { LoginClient } from "./LoginClient";

export const metadata = createMetadata({
  title: "ورود",
  description: "ورود به فروشگاه با شماره موبایل، ارسال کد تایید یکبار مصرف و امکان ورود با رمز عبور.",
  path: "/login"
});

export default function LoginPage() {
  return (
    <Suspense>
      <LoginClient />
    </Suspense>
  );
}
