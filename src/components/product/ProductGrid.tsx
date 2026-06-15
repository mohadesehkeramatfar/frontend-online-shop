"use client";

import { useEffect, useRef } from "react";
import { LoaderCircle } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import type { ApiError, Product } from "@/types";
import { ProductCard } from "./ProductCard";
import styles from "./ProductGrid.module.css";

type ProductGridProps = {
  initialProducts: Product[];
  initialHasMore: boolean;
  pageSize?: number;
};

export function ProductGrid({ initialProducts, initialHasMore, pageSize = 8 }: ProductGridProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const productsQuery = useProducts({ pageSize });
  const products = productsQuery.data?.items ?? initialProducts;
  const hasMore = productsQuery.hasNextPage ?? initialHasMore;
  const error = productsQuery.error as ApiError | null;

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !productsQuery.isFetchingNextPage) {
          void productsQuery.fetchNextPage();
        }
      },
      { rootMargin: "240px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, productsQuery]);

  if (productsQuery.isPending && !products.length) {
    return (
      <div className="empty-state">
        <LoaderCircle size={22} aria-hidden />
        Loading products...
      </div>
    );
  }

  if (error && !products.length) {
    return (
      <div className="error-message">
        {error.message}
        <button className="btn secondary" type="button" onClick={() => productsQuery.refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (!products.length) {
    return <div className="empty-state">No products are available yet.</div>;
  }

  return (
    <>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {error ? <p className="error-message">{error.message}</p> : null}

      <div ref={sentinelRef} className={styles.loadMore}>
        {productsQuery.isFetchingNextPage ? (
          <span>
            <LoaderCircle size={18} aria-hidden />
            Loading more products...
          </span>
        ) : null}
        {!hasMore ? <span>All products are loaded.</span> : null}
      </div>
    </>
  );
}
