import { createMetadata } from "@/lib/seo";
import { PasswordLoginClient } from "./PasswordLoginClient";

export const metadata = createMetadata({
  title: "ورود با رمز عبور",
  description: "ورود کاربران فروشگاه با شماره موبایل و رمز عبور، آماده اتصال به احراز هویت Django.",
  path: "/login/password"
});

export default function PasswordLoginPage() {
  return <PasswordLoginClient />;
}
