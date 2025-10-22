export function buildHoYoHeaders(cookie: string): Record<string, string> {
  return {
    Cookie: cookie,
    "x-rpc-app_version": "2.44.1",
    "x-rpc-client_type": "5",
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    Referer: "https://act.hoyolab.com/",
    Origin: "https://act.hoyolab.com",
  };
}
