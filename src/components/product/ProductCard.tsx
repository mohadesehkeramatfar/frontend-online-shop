"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { formatToman } from "@/lib/formatters";
import { useCartStore } from "@/stores/cartStore";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 768px) 100vw, 25vw" />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{product.category}</span>
          <strong>{formatToman(product.price)}</strong>
        </div>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.title}</Link>
        </h3>
        <p>{product.description}</p>
        <button className="btn" onClick={() => addItem(product)} aria-label={`افزودن ${product.title} به سبد خرید`}>
          <ShoppingCart size={18} aria-hidden />
          افزودن به سبد
        </button>
      </div>
    </article>
  );
}
