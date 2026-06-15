import { apiRequest, API_BASE_URL, jsonBody } from "@/services/apiClient";
import type { PaginatedResult, Product, ProductPayload } from "@/types";

type ProductQuery = {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  ordering?: string;
};

type ApiProduct = {
  id: number | string;
  slug: string;
  title: string;
  price: string | number;
  description?: string;
  short_description?: string;
  image?: string | null;
  category?: string | { title?: string };
};

type DrfPaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

function toAbsoluteImageUrl(image?: string | null) {
  if (!image) {
    return "/placeholder-product.svg";
  }

  if (image.startsWith("http") || image.startsWith("/placeholder")) {
    return image;
  }

  const apiRoot = API_BASE_URL.replace(/\/api\/?$/, "");
  return `${apiRoot}${image.startsWith("/") ? "" : "/"}${image}`;
}

function normalizeProduct(product: ApiProduct): Product {
  return {
    id: String(product.id),
    slug: product.slug,
    title: product.title,
    price: Number(product.price),
    description: product.description ?? product.short_description ?? "",
    image: toAbsoluteImageUrl(product.image),
    category: typeof product.category === "string" ? product.category : product.category?.title ?? ""
  };
}

function toQueryString(query: ProductQuery = {}) {
  const params = new URLSearchParams();

  if (query.page) params.set("page", String(query.page));
  if (query.pageSize) params.set("page_size", String(query.pageSize));
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category__slug", query.category);
  if (query.ordering) params.set("ordering", query.ordering);

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

export async function getProducts(query: ProductQuery = {}): Promise<PaginatedResult<Product>> {
  const page = query.page ?? 1;
  const pageSize = query.pageSize ?? 8;
  const response = await apiRequest<DrfPaginatedResponse<ApiProduct> | ApiProduct[]>(`/products/${toQueryString(query)}`);
  const isPaginated = !Array.isArray(response);
  const apiItems = isPaginated ? response.results : response;
  const total = isPaginated ? response.count : apiItems.length;

  return {
    items: apiItems.map(normalizeProduct),
    page,
    pageSize,
    total,
    hasMore: isPaginated ? Boolean(response.next) : page * pageSize < total
  };
}

export async function getFeaturedProducts() {
  return getProducts({ page: 1, pageSize: 8 });
}

export async function getProduct(slug: string) {
  const response = await apiRequest<ApiProduct>(`/products/${slug}/`);
  return normalizeProduct(response);
}

export async function createProduct(payload: ProductPayload) {
  const response = await apiRequest<ApiProduct>("/products/", {
    method: "POST",
    body: jsonBody(payload)
  });
  return normalizeProduct(response);
}

export async function updateProduct(slug: string, payload: Partial<ProductPayload>) {
  const response = await apiRequest<ApiProduct>(`/products/${slug}/`, {
    method: "PATCH",
    body: jsonBody(payload)
  });
  return normalizeProduct(response);
}

export async function deleteProduct(slug: string) {
  return apiRequest<void>(`/products/${slug}/`, {
    method: "DELETE"
  });
}
