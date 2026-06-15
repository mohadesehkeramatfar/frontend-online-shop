export type Product = {
  id: string;
  slug: string;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export type ProductPayload = {
  title: string;
  slug: string;
  price: number;
  description: string;
  image?: string;
  category?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type User = {
  id: string;
  mobile: string;
  name?: string;
};

export type AuthTokens = {
  access: string;
  refresh: string;
};

export type Address = {
  id?: number;
  fullName: string;
  mobile: string;
  province: string;
  city: string;
  addressLine: string;
  postalCode: string;
  isDefault?: boolean;
};

export type Order = {
  id: number;
  orderId: string;
  status: string;
  totalPrice: number;
  isPaid: boolean;
  createdAt: string;
};

export type ApiError = {
  message: string;
  status?: number;
  fields?: Record<string, string>;
};

export type PaginatedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
};
