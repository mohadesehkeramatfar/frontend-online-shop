import Link from "next/link";
import { ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <span className={styles.kicker}>فروشگاه فارسی مدرن</span>
          <h1 id="home-hero-title">خرید ساده، سریع و آماده برای رشد</h1>
          <p>
            تجربه‌ای مینیمال برای نمایش محصول، سبد خرید و مسیر پرداخت؛ با ساختاری که بعدا به راحتی به Django وصل می‌شود.
          </p>
          <div className={styles.actions}>
            <Link className="btn" href="/products">
              مشاهده محصولات
              <ArrowLeft size={18} aria-hidden />
            </Link>
            <Link className="btn secondary" href="/about">
              درباره فروشگاه
            </Link>
          </div>
        </div>
        <div className={styles.panel} aria-label="مزیت‌های فروشگاه">
          <div>
            <Truck size={22} aria-hidden />
            <strong>ارسال قابل تنظیم</strong>
            <span>آماده اتصال به سرویس ارسال</span>
          </div>
          <div>
            <ShieldCheck size={22} aria-hidden />
            <strong>پرداخت امن</strong>
            <span>جایگاه آماده درگاه آنلاین</span>
          </div>
        </div>
      </div>
    </section>
  );
}
