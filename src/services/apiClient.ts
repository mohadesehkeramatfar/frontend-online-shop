import type { ApiError } from "@/types";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";

type RequestOptions = RequestInit & {
  authToken?: string;
};

function getStoredAuthToken() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const rawAuth = window.localStorage.getItem("persian-shop-auth");
    const parsed = rawAuth ? JSON.parse(rawAuth) : null;
    return parsed?.state?.token ?? null;
  } catch {
    return null;
  }
}

function getErrorMessage(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return "Request failed. Please try again.";
  }

  const errorPayload = payload as Record<string, unknown>;

  if (typeof errorPayload.message === "string") {
    return errorPayload.message;
  }

  if (typeof errorPayload.detail === "string") {
    return errorPayload.detail;
  }

  if (Array.isArray(errorPayload.non_field_errors) && typeof errorPayload.non_field_errors[0] === "string") {
    return errorPayload.non_field_errors[0];
  }

  return "Request failed. Please try again.";
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  if (!(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const authToken = options.authToken ?? getStoredAuthToken();

  if (authToken) {
    headers.set("Authorization", `Bearer ${authToken}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    let payload: unknown = {};

    try {
      payload = await response.json();
    } catch {
      payload = {};
    }

    throw {
      message: getErrorMessage(payload),
      status: response.status,
      fields: typeof payload === "object" && payload ? (payload as ApiError).fields : undefined
    } satisfies ApiError;
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function jsonBody<TPayload>(payload: TPayload) {
  return JSON.stringify(payload);
}
