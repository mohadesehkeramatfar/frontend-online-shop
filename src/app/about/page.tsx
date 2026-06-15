import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "درباره ما",
  description: "درباره فروشگاه آنلاین فارسی، هدف طراحی، تجربه خرید و آمادگی اتصال به زیرساخت Django.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <section className="container page" aria-labelledby="about-title">
      <article className="content-card">
        <header className="page-header">
          <h1 id="about-title">درباره ما</h1>
          <p>یک فروشگاه آنلاین فارسی با طراحی مینیمال، سریع و قابل توسعه.</p>
        </header>
        <p>
          این پروژه برای شروع یک فروشگاه آنلاین ساخته شده است: صفحه اصلی، لیست محصول، سبد خرید، تسویه حساب و مسیرهای
          احراز هویت آماده‌اند و داده‌ها فعلا از mock service خوانده می‌شوند.
        </p>
        <p>
          در مرحله بعد می‌توانید سرویس‌ها را به Django REST Framework متصل کنید، محصولات واقعی را از API بگیرید و
          پرداخت آنلاین را به مسیر ثبت سفارش وصل کنید.
        </p>
      </article>
    </section>
  );
}
