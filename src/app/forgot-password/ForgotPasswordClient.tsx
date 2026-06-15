"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { requestOtp, resetPassword } from "@/services/authService";

export function ForgotPasswordClient() {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<"mobile" | "reset">("mobile");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRequestOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await requestOtp(mobile);
      setStep("reset");
    } catch {
      setError("ارسال کد تایید با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  async function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await resetPassword(mobile, otp, newPassword);
      setSuccess("رمز عبور جدید ثبت شد. اکنون می‌توانید وارد شوید.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "بازیابی رمز عبور با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container page" aria-labelledby="forgot-title">
      <div className="auth-card">
        <header className="page-header">
          <h1 id="forgot-title">بازیابی رمز عبور</h1>
          <p>کد تست OTP برابر 123456 است.</p>
        </header>

        {step === "mobile" ? (
          <form className="form-stack" onSubmit={handleRequestOtp}>
            <div className="input-group">
              <label htmlFor="mobile">شماره موبایل</label>
              <input id="mobile" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="09121234567" inputMode="tel" required />
            </div>
            {error ? <p className="error-message">{error}</p> : null}
            <button className="btn" disabled={loading} type="submit">
              {loading ? "در حال ارسال..." : "دریافت کد تایید"}
            </button>
          </form>
        ) : (
          <form className="form-stack" onSubmit={handleReset}>
            <div className="input-group">
              <label htmlFor="otp">کد تایید</label>
              <input id="otp" value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="123456" inputMode="numeric" required />
            </div>
            <div className="input-group">
              <label htmlFor="newPassword">رمز عبور جدید</label>
              <input id="newPassword" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="رمز جدید" required />
            </div>
            {error ? <p className="error-message">{error}</p> : null}
            {success ? <p className="success-message">{success}</p> : null}
            <button className="btn" disabled={loading} type="submit">
              {loading ? "در حال ثبت..." : "ثبت رمز جدید"}
            </button>
            {success ? <Link href="/login/password">ورود با رمز عبور</Link> : null}
          </form>
        )}
      </div>
    </section>
  );
}
