"use client";

import Image from "next/image";
import { LoaderCircle, ShoppingCart } from "lucide-react";
import { useProduct } from "@/hooks/useProducts";
import { formatToman } from "@/lib/formatters";
import { useCartStore } from "@/stores/cartStore";
import type { ApiError } from "@/types";

export function ProductDetailsClient({ slug }: { slug: string }) {
  const addItem = useCartStore((state) => state.addItem);
  const productQuery = useProduct(slug);
  const product = productQuery.data;
  const error = productQuery.error as ApiError | null;

  if (productQuery.isPending) {
    return (
      <section className="container page">
        <div className="empty-state">
          <LoaderCircle size={22} aria-hidden />
          Loading product...
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="container page">
        <div className="error-message">{error?.message ?? "Product was not found."}</div>
      </section>
    );
  }

  return (
    <section className="container page" aria-labelledby="product-title">
      <div className="content-card">
        <Image src={product.image} alt={product.title} width={760} height={520} />
        <h1 id="product-title">{product.title}</h1>
        <p>{product.description}</p>
        <strong>{formatToman(product.price)}</strong>
        <button className="btn" type="button" onClick={() => addItem(product)}>
          <ShoppingCart size={18} aria-hidden />
          Add to cart
        </button>
      </div>
    </section>
  );
}
