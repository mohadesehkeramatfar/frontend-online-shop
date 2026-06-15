"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { loginWithPassword } from "@/services/authService";
import { useAuthStore } from "@/stores/authStore";

export function PasswordLoginClient() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await loginWithPassword(mobile, password);
      setSession(result.user, result.token);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container page" aria-labelledby="password-login-title">
      <form className="auth-card form-stack" onSubmit={handleSubmit}>
        <header className="page-header">
          <h1 id="password-login-title">ورود با رمز عبور</h1>
          <p>برای کاربر نمونه از موبایل 09121234567 و رمز حداقل ۶ کاراکتری استفاده کنید.</p>
        </header>
        <div className="input-group">
          <label htmlFor="mobile">شماره موبایل</label>
          <input id="mobile" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="09121234567" inputMode="tel" required />
        </div>
        <div className="input-group">
          <label htmlFor="password">رمز عبور</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="رمز عبور" required />
        </div>
        {error ? <p className="error-message">{error}</p> : null}
        <button className="btn" disabled={loading} type="submit">
          {loading ? "در حال ورود..." : "ورود"}
        </button>
        <Link href="/forgot-password">رمز عبور را فراموش کرده‌اید؟</Link>
      </form>
    </section>
  );
}
