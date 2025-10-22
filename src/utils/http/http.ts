import { request } from "undici";

export interface HttpOptions {
  method?: "GET" | "POST";
  headers?: Record<string, string>;
  body?: Record<string, any>;
}

export async function http<T = any>(
  url: string,
  options: HttpOptions = {}
): Promise<T> {
  const { method = "GET", headers = {}, body } = options;

  const res = await request(url, {
    method,
    headers: {
      "User-Agent": "hoyoapi/0.1.0",
      Accept: "application/json, text/plain, */*",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.statusCode !== 200) {
    throw new Error(`HTTP ${res.statusCode}: ${url}`);
  }

  return (await res.body.json()) as T;
}
