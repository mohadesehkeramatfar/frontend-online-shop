import { createMetadata } from "@/lib/seo";
import { ForgotPasswordClient } from "./ForgotPasswordClient";

export const metadata = createMetadata({
  title: "بازیابی رمز عبور",
  description: "بازیابی رمز عبور با شماره موبایل، تایید OTP و ثبت رمز عبور جدید.",
  path: "/forgot-password"
});

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
