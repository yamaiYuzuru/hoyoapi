export interface CookieData {
  [key: string]: string;
}

/**
 * Zerlegt den Cookie-String in Key-Value-Paare.
 */
export function parseCookie(cookie: string): CookieData {
  const data: CookieData = {};
  cookie
    .split(";")
    .map((c) => c.trim())
    .filter(Boolean)
    .forEach((entry) => {
      const [key, ...valueParts] = entry.split("=");
      const value = valueParts.join("=");
      if (key && value) data[key.trim()] = value.trim();
    });
  return data;
}

/**
 * Baut einen gültigen Cookie-String aus einem Objekt.
 */
export function stringifyCookie(data: CookieData): string {
  return Object.entries(data)
    .map(([key, value]) => `${key}=${value}`)
    .join("; ");
}

/**
 * Prüft, ob ein Cookie für HoYoLab gültig ist.
 * - Muss ltuid_v2 / ltoken_v2 oder cookie_token_v2 enthalten.
 */
export function validateHoYoCookie(cookie: string): {
  valid: boolean;
  missing: string[];
} {
  const data = parseCookie(cookie);

  const requiredKeys = ["ltuid_v2", "ltoken_v2"];
  const optionalKeys = ["cookie_token_v2", "account_id_v2"];

  const missing = requiredKeys.filter((k) => !data[k]);

  return {
    valid: missing.length === 0,
    missing,
  };
}

/**
 * Normalisiert einen Cookie-String:
 * - entfernt doppelte Leerzeichen
 * - trimmt
 * - validiert
 */
export function normalizeHoYoCookie(cookie: string): string {
  const trimmed = cookie.trim().replace(/\s*;\s*/g, "; ");
  const { valid, missing } = validateHoYoCookie(trimmed);

  if (!valid) {
    console.warn(
      `[hoyoapi] Warnung: Dein Cookie ist unvollständig (fehlen: ${missing.join(
        ", "
      )})`
    );
  }

  return trimmed;
}
