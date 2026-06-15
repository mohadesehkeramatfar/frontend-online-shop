import { Mail, MapPin, Phone } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import styles from "./contact.module.css";

export const metadata = createMetadata({
  title: "تماس با ما",
  description: "راه‌های ارتباط با فروشگاه آنلاین فارسی، شماره تماس، ایمیل و فرم پیام.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <section className="container page" aria-labelledby="contact-title">
      <header className="page-header">
        <h1 id="contact-title">تماس با ما</h1>
        <p>برای پشتیبانی، همکاری یا سوال درباره سفارش‌ها پیام بگذارید.</p>
      </header>
      <div className={styles.layout}>
        <form className="content-card form-stack">
          <div className="input-group">
            <label htmlFor="name">نام</label>
            <input id="name" placeholder="نام و نام خانوادگی" />
          </div>
          <div className="input-group">
            <label htmlFor="mobile">شماره موبایل</label>
            <input id="mobile" placeholder="09121234567" inputMode="tel" />
          </div>
          <div className="input-group">
            <label htmlFor="message">پیام</label>
            <textarea id="message" placeholder="متن پیام شما" />
          </div>
          <button className="btn" type="button">
            ارسال پیام
          </button>
        </form>
        <aside className={styles.info}>
          <div>
            <Phone size={20} aria-hidden />
            <span>021-12345678</span>
          </div>
          <div>
            <Mail size={20} aria-hidden />
            <span>support@example.com</span>
          </div>
          <div>
            <MapPin size={20} aria-hidden />
            <span>تهران، خیابان نمونه، پلاک ۱۰</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
