// src/lib/api.ts

export const API = "http://localhost:5000";

export async function apiFetch(
  endpoint: string,
  options: RequestInit & { skipAuth?: boolean } = {}
) {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (!options.skipAuth) {
    const token = localStorage.getItem("authToken");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API}/${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = "Network error";
    try {
      const err = await response.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return response.json();
}
