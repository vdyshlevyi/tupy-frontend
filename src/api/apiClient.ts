type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

const request = async <T>(
  method: HttpMethod,
  url: string,
  body?: any,
): Promise<T> => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  const accessToken = localStorage.getItem("access_token")
  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`
  }

  const response = await fetch(url, {
    method,
    headers,
    ...(body ? {body: JSON.stringify(body)} : {}),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `API Error (${response.status}): ${response.statusText} - ${errorText}`
    );
  }

  return response.json(); // assumes all responses are JSON
};

export const apiClient = {
  get: <T>(url: string) => request<T>("GET", url),
  post: <T>(url: string, body?: any) => request<T>("POST", url, body),
  put: <T>(url: string, body?: any) => request<T>("PUT", url, body),
  patch: <T>(url: string, body?: any) => request<T>("PATCH", url, body),
  delete: <T>(url: string) => request<T>("DELETE", url),
};
