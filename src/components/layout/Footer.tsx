import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <strong>فروشگاه آنلاین</strong>
          <p>قالب مینیمال فارسی، آماده توسعه و اتصال به سرویس‌های Django.</p>
        </div>
        <nav aria-label="لینک‌های فوتر">
          <Link href="/about">درباره ما</Link>
          <Link href="/contact">تماس با ما</Link>
          <Link href="/products">محصولات</Link>
        </nav>
      </div>
    </footer>
  );
}
