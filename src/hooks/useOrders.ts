"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAddress,
  createOrder,
  deleteAddress,
  getAddresses,
  getOrders,
  updateAddress
} from "@/services/orderService";
import type { Address, CartItem } from "@/types";
import { queryKeys } from "./queryKeys";

export function useAddresses() {
  return useQuery({
    queryKey: queryKeys.addresses.lists(),
    queryFn: getAddresses
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (address: Address) => createAddress(address),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.addresses.lists() });
    }
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, address }: { id: number; address: Partial<Address> }) => updateAddress(id, address),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.addresses.lists() });
    }
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteAddress(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.addresses.lists() });
    }
  });
}

export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders.lists(),
    queryFn: getOrders
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ items, address }: { items: CartItem[]; address: Address }) => createOrder(items, address),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() });
    }
  });
}
