"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "@/services/productService";
import type { ProductPayload } from "@/types";
import { queryKeys } from "./queryKeys";

type ProductFilters = {
  pageSize?: number;
  search?: string;
  category?: string;
  ordering?: string;
};

export function useProducts(filters: ProductFilters = {}) {
  const pageSize = filters.pageSize ?? 8;

  return useInfiniteQuery({
    queryKey: queryKeys.products.list(filters),
    queryFn: ({ pageParam }) => getProducts({ ...filters, page: pageParam, pageSize }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    select: (data) => ({
      ...data,
      items: data.pages.flatMap((page) => page.items)
    })
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: queryKeys.products.detail(slug),
    queryFn: () => getProduct(slug),
    enabled: Boolean(slug)
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ProductPayload) => createProduct(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });
    }
  });
}

export function useUpdateProduct(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<ProductPayload>) => updateProduct(slug, payload),
    onSuccess: (product) => {
      queryClient.setQueryData(queryKeys.products.detail(product.slug), product);
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });
    }
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slug: string) => deleteProduct(slug),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });
    }
  });
}
