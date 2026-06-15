import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { createMetadata } from "@/lib/seo";
import { getFeaturedProducts } from "@/services/productService";

export const metadata = createMetadata({
  title: "فروشگاه آنلاین فارسی | خرید اینترنتی ساده",
  description: "خرید آنلاین محصولات منتخب با طراحی مینیمال، سبد خرید، ورود با موبایل و ساختار آماده اتصال به Django."
});

export default async function HomePage() {
  const result = await getFeaturedProducts().catch(() => ({
    items: [],
    page: 1,
    pageSize: 8,
    total: 0,
    hasMore: false
  }));

  return (
    <>
      <Hero />
      <section className="container" aria-labelledby="featured-products">
        <div className="section-heading">
          <div>
            <h2 id="featured-products">محصولات منتخب</h2>
            <p>محصولات تازه با کارت‌های ساده، قیمت تومان و افزودن سریع به سبد خرید.</p>
          </div>
          <Link href="/products" className="btn secondary">
            همه محصولات
          </Link>
        </div>
        <ProductGrid initialProducts={result.items} initialHasMore={result.hasMore} />
      </section>
    </>
  );
}
