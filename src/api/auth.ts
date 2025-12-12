import { apiClient, setAuthToken, clearAuthToken } from "./client";
import { User } from "../types/models";

export interface AnonymousAuthResponse {
  userId: string;
  token: string;
}

export interface RegisterRequest {
  email?: string;
  phone?: string;
}

export async function anonymousAuth(): Promise<AnonymousAuthResponse> {
  const response = await apiClient.post<AnonymousAuthResponse>("/auth/anonymous");
  await setAuthToken(response.token);
  return response;
}

export async function register(data: RegisterRequest): Promise<User> {
  return apiClient.post<User>("/auth/register", data);
}

export async function getCurrentUser(): Promise<User> {
  return apiClient.get<User>("/me");
}

export async function logout(): Promise<void> {
  await clearAuthToken();
}

