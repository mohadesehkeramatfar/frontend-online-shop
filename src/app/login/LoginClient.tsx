"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { KeyRound, Smartphone } from "lucide-react";
import { requestOtp, verifyOtp } from "@/services/authService";
import { useAuthStore } from "@/stores/authStore";

export function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/";
  const setSession = useAuthStore((state) => state.setSession);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleMobileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await requestOtp(mobile);

      if (!result.exists) {
        router.push(`/register?mobile=${encodeURIComponent(mobile)}`);
        return;
      }

      setStep("otp");
    } catch {
      setError("ارسال کد تایید با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await verifyOtp(mobile, otp);
      setSession(result.user, result.token);
      router.push(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container page" aria-labelledby="login-title">
      <div className="auth-card">
        <header className="page-header">
          <h1 id="login-title">ورود به حساب</h1>
          <p>با شماره موبایل وارد شوید. کد تست برای OTP برابر 123456 است.</p>
        </header>

        {step === "mobile" ? (
          <form className="form-stack" onSubmit={handleMobileSubmit}>
            <div className="input-group">
              <label htmlFor="mobile">شماره موبایل</label>
              <input id="mobile" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="09121234567" inputMode="tel" required />
            </div>
            {error ? <p className="error-message">{error}</p> : null}
            <button className="btn" disabled={loading} type="submit">
              <Smartphone size={18} aria-hidden />
              {loading ? "در حال بررسی..." : "ارسال کد تایید"}
            </button>
            <Link className="btn secondary" href="/login/password">
              <KeyRound size={18} aria-hidden />
              ورود با رمز عبور
            </Link>
          </form>
        ) : (
          <form className="form-stack" onSubmit={handleOtpSubmit}>
            <div className="input-group">
              <label htmlFor="otp">کد تایید</label>
              <input id="otp" value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="123456" inputMode="numeric" required />
            </div>
            {error ? <p className="error-message">{error}</p> : null}
            <button className="btn" disabled={loading} type="submit">
              {loading ? "در حال ورود..." : "تایید و ورود"}
            </button>
            <button className="btn secondary" type="button" onClick={() => setStep("mobile")}>
              تغییر شماره موبایل
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
