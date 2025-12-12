import { API_BASE_URL } from "../config/env";
import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "auth_token";

async function getAuthToken(): Promise<string | null> {
  return await SecureStore.getItemAsync(TOKEN_KEY);
}

async function setAuthToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(TOKEN_KEY, token, {
    requireAuthentication: false,
  });
}

async function clearAuthToken(): Promise<void> {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      headers,
      ...options,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }));
      throw new Error(error.message || `API error: ${res.status}`);
    }

    return res.json() as Promise<T>;
  } catch (error: any) {
    // Handle network errors with helpful message
    if (error.message === "Network request failed" || error.name === "TypeError") {
      const isLocalhost = API_BASE_URL.includes("localhost");
      throw new Error(
        `Cannot connect to server at ${API_BASE_URL}. ` +
        `Make sure the backend is running. ` +
        (isLocalhost 
          ? `If using a physical device, update API_BASE_URL in app.json to use your computer's IP address (e.g., http://192.168.1.73:3000/api)`
          : "")
      );
    }
    throw error;
  }
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: any) =>
    request<T>(path, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    }),
  put: <T>(path: string, body?: any) =>
    request<T>(path, {
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    }),
  delete: <T>(path: string) =>
    request<T>(path, {
      method: "DELETE",
    }),
};

export { getAuthToken, setAuthToken, clearAuthToken };

