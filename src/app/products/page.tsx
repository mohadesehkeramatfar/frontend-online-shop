import { ProductGrid } from "@/components/product/ProductGrid";
import { createMetadata } from "@/lib/seo";
import { getProducts } from "@/services/productService";

export const metadata = createMetadata({
  title: "لیست محصولات",
  description: "مشاهده و خرید محصولات فروشگاه با تصویر، قیمت، توضیح کوتاه و افزودن سریع به سبد خرید.",
  path: "/products"
});

export default async function ProductsPage() {
  const result = await getProducts({ page: 1, pageSize: 8 }).catch(() => ({
    items: [],
    page: 1,
    pageSize: 8,
    total: 0,
    hasMore: false
  }));

  return (
    <section className="container page" aria-labelledby="products-title">
      <header className="page-header">
        <h1 id="products-title">محصولات فروشگاه</h1>
        <p>مرور محصولات با صفحه‌بندی اسکرولی و طراحی مناسب موبایل، تبلت و دسکتاپ.</p>
      </header>
      <ProductGrid initialProducts={result.items} initialHasMore={result.hasMore} />
    </section>
  );
}
