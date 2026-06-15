"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { CreditCard } from "lucide-react";
import { formatToman } from "@/lib/formatters";
import { createOrder } from "@/services/orderService";
import { useAuthStore } from "@/stores/authStore";
import { useCartStore } from "@/stores/cartStore";
import type { Address } from "@/types";
import styles from "./checkout.module.css";

const emptyAddress: Address = {
  fullName: "",
  mobile: "",
  province: "",
  city: "",
  addressLine: "",
  postalCode: ""
};

export function CheckoutClient() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [address, setAddress] = useState(emptyAddress);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!isAuthenticated) {
      router.push("/login?next=/checkout");
      return;
    }

    if (!address.addressLine.trim()) {
      setError("برای ادامه خرید، وارد کردن آدرس تحویل الزامی است.");
      return;
    }

    setLoading(true);

    try {
      const result = await createOrder(items, address);
      clearCart();
      setSuccess(`سفارش ${result.orderId} آماده پرداخت است. این بخش بعدا به درگاه پرداخت وصل می‌شود.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ثبت سفارش با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }

  if (!items.length && !success) {
    return (
      <section className="container page">
        <div className="empty-state">
          <strong>برای تسویه حساب ابتدا محصولی به سبد خرید اضافه کنید.</strong>
          <Link className="btn" href="/products">
            مشاهده محصولات
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page" aria-labelledby="checkout-title">
      <header className="page-header">
        <h1 id="checkout-title">تسویه حساب</h1>
        <p>قبل از پرداخت باید وارد حساب شوید و آدرس تحویل را کامل کنید.</p>
      </header>

      <div className={styles.layout}>
        <form className={`content-card ${styles.form}`} onSubmit={handleSubmit}>
          {!isAuthenticated ? (
            <p className="error-message">
              برای خرید باید وارد شوید. با ثبت فرم به صفحه ورود هدایت می‌شوید.
            </p>
          ) : null}

          <div className="input-group">
            <label htmlFor="fullName">نام گیرنده</label>
            <input id="fullName" value={address.fullName} onChange={(event) => setAddress({ ...address, fullName: event.target.value })} placeholder="مثلا علی رضایی" required />
          </div>
          <div className="input-group">
            <label htmlFor="deliveryMobile">شماره موبایل</label>
            <input id="deliveryMobile" value={address.mobile} onChange={(event) => setAddress({ ...address, mobile: event.target.value })} placeholder="09121234567" required inputMode="tel" />
          </div>
          <div className={styles.twoCols}>
            <div className="input-group">
              <label htmlFor="province">استان</label>
              <input id="province" value={address.province} onChange={(event) => setAddress({ ...address, province: event.target.value })} placeholder="تهران" required />
            </div>
            <div className="input-group">
              <label htmlFor="city">شهر</label>
              <input id="city" value={address.city} onChange={(event) => setAddress({ ...address, city: event.target.value })} placeholder="تهران" required />
            </div>
          </div>
          <div className="input-group">
            <label htmlFor="addressLine">آدرس تحویل</label>
            <textarea id="addressLine" value={address.addressLine} onChange={(event) => setAddress({ ...address, addressLine: event.target.value })} placeholder="خیابان، پلاک، واحد و توضیحات لازم" required />
          </div>
          <div className="input-group">
            <label htmlFor="postalCode">کد پستی</label>
            <input id="postalCode" value={address.postalCode} onChange={(event) => setAddress({ ...address, postalCode: event.target.value })} placeholder="1234567890" inputMode="numeric" />
          </div>

          {error ? <p className="error-message">{error}</p> : null}
          {success ? <p className="success-message">{success}</p> : null}

          <button className="btn" type="submit" disabled={loading}>
            <CreditCard size={18} aria-hidden />
            {loading ? "در حال ثبت سفارش..." : "ادامه به پرداخت"}
          </button>
        </form>

        <aside className={styles.summary}>
          <h2>پرداخت</h2>
          <p>درگاه آنلاین اینجا به API پرداخت Django یا سرویس پرداخت متصل می‌شود.</p>
          <div>
            <span>مبلغ قابل پرداخت</span>
            <strong>{formatToman(total)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
