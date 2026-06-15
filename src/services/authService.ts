import { apiRequest, jsonBody } from "@/services/apiClient";
import type { AuthTokens, User } from "@/types";

type ApiUser = {
  id: number | string;
  mobile_number: string;
  full_name?: string;
};

function normalizeUser(user: ApiUser): User {
  return {
    id: String(user.id),
    mobile: user.mobile_number,
    name: user.full_name
  };
}

export async function requestOtp(mobile: string) {
  await apiRequest<{ detail: string }>("/auth/login/otp/send/", {
    method: "POST",
    body: jsonBody({ mobile_number: mobile, purpose: "login" })
  });

  return { exists: true, otpExpiresIn: 300 };
}

export async function verifyOtp(mobile: string, otp: string) {
  const tokens = await apiRequest<AuthTokens>("/auth/login/otp/verify/", {
    method: "POST",
    body: jsonBody({ mobile_number: mobile, code: otp, purpose: "login" })
  });
  const profile = await getProfile(tokens.access);

  return { user: profile, token: tokens.access, refreshToken: tokens.refresh };
}

export async function loginWithPassword(mobile: string, password: string) {
  const tokens = await apiRequest<AuthTokens>("/auth/login/", {
    method: "POST",
    body: jsonBody({ mobile_number: mobile, password })
  });
  const profile = await getProfile(tokens.access);

  return { user: profile, token: tokens.access, refreshToken: tokens.refresh };
}

export async function registerUser(mobile: string, password: string, confirmPassword: string, fullName = "") {
  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  await apiRequest<{ detail: string }>("/auth/register/", {
    method: "POST",
    body: jsonBody({ mobile_number: mobile, password, full_name: fullName })
  });

  return loginWithPassword(mobile, password);
}

export async function resetPassword(mobile: string, otp: string, newPassword: string) {
  await apiRequest<{ detail: string }>("/auth/reset-password/", {
    method: "POST",
    body: jsonBody({ mobile_number: mobile, code: otp, new_password: newPassword })
  });

  return { ok: true };
}

export async function getProfile(authToken?: string) {
  const profile = await apiRequest<ApiUser>("/auth/profile/", {
    authToken
  });

  return normalizeUser(profile);
}
