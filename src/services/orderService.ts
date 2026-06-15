import { apiRequest, jsonBody } from "@/services/apiClient";
import type { Address, CartItem, Order } from "@/types";

type ApiAddress = {
  id: number;
  full_name: string;
  mobile_number: string;
  province: string;
  city: string;
  full_address: string;
  postal_code: string;
  is_default: boolean;
};

type ApiOrder = {
  id: number;
  status: string;
  total_price: string | number;
  is_paid: boolean;
  created_at: string;
};

function toApiAddress(address: Address) {
  return {
    full_name: address.fullName,
    mobile_number: address.mobile,
    province: address.province,
    city: address.city,
    full_address: address.addressLine,
    postal_code: address.postalCode,
    is_default: address.isDefault ?? false
  };
}

function normalizeAddress(address: ApiAddress): Address {
  return {
    id: address.id,
    fullName: address.full_name,
    mobile: address.mobile_number,
    province: address.province,
    city: address.city,
    addressLine: address.full_address,
    postalCode: address.postal_code,
    isDefault: address.is_default
  };
}

function normalizeOrder(order: ApiOrder): Order {
  return {
    id: order.id,
    orderId: `ORD-${order.id}`,
    status: order.status,
    totalPrice: Number(order.total_price),
    isPaid: order.is_paid,
    createdAt: order.created_at
  };
}

export async function getAddresses() {
  const response = await apiRequest<ApiAddress[]>("/orders/addresses/");
  return response.map(normalizeAddress);
}

export async function createAddress(address: Address) {
  const response = await apiRequest<ApiAddress>("/orders/addresses/", {
    method: "POST",
    body: jsonBody(toApiAddress(address))
  });

  return normalizeAddress(response);
}

export async function updateAddress(id: number, address: Partial<Address>) {
  const response = await apiRequest<ApiAddress>(`/orders/addresses/${id}/`, {
    method: "PATCH",
    body: jsonBody(toApiAddress({ ...address } as Address))
  });

  return normalizeAddress(response);
}

export async function deleteAddress(id: number) {
  return apiRequest<void>(`/orders/addresses/${id}/`, {
    method: "DELETE"
  });
}

export async function getOrders() {
  const response = await apiRequest<ApiOrder[]>("/orders/");
  return response.map(normalizeOrder);
}

export async function createOrder(_items: CartItem[], address: Address) {
  const deliveryAddress = address.id ? address : await createAddress(address);

  const response = await apiRequest<ApiOrder>("/orders/", {
    method: "POST",
    body: jsonBody({ address_id: deliveryAddress.id })
  });

  return normalizeOrder(response);
}
