"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { registerUser } from "@/services/authService";
import { useAuthStore } from "@/stores/authStore";

export function RegisterClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((state) => state.setSession);
  const [mobile, setMobile] = useState(searchParams.get("mobile") ?? "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await registerUser(mobile, password, confirmPassword);
      setSession(result.user, result.token);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ثبت‌نام با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container page" aria-labelledby="register-title">
      <form className="auth-card form-stack" onSubmit={handleSubmit}>
        <header className="page-header">
          <h1 id="register-title">ثبت‌نام</h1>
          <p>این فرم برای اعتبارسنجی آینده Django و پیام‌های خطای فیلدی آماده است.</p>
        </header>
        <div className="input-group">
          <label htmlFor="mobile">شماره موبایل</label>
          <input id="mobile" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="09121234567" inputMode="tel" required />
        </div>
        <div className="input-group">
          <label htmlFor="password">رمز عبور</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="حداقل ۶ کاراکتر" required />
        </div>
        <div className="input-group">
          <label htmlFor="confirmPassword">تکرار رمز عبور</label>
          <input id="confirmPassword" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="تکرار رمز عبور" required />
        </div>
        {error ? <p className="error-message">{error}</p> : null}
        <button className="btn" disabled={loading} type="submit">
          {loading ? "در حال ثبت‌نام..." : "ایجاد حساب"}
        </button>
      </form>
    </section>
  );
}
