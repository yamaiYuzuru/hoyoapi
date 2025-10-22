import { http } from "../http/http.js";
import { buildHoYoHeaders } from "../http/headers.js";
import { normalizeHoYoCookie } from "../cookie/cookie.js";

export interface CookieValidationResult {
  valid: boolean;
  retcode: number;
  message: string;
  uid?: string;
  nickname?: string;
}

/**
 * Prüft, ob der angegebene HoYoLab-Cookie noch gültig ist.
 */
export async function validateHoYoSession(
  cookie: string
): Promise<CookieValidationResult> {
  const normalized = normalizeHoYoCookie(cookie);
  const headers = buildHoYoHeaders(normalized);

  const url =
    "https://bbs-api-os.hoyolab.com/game_record/card/wapi/getGameRecordCard";

  try {
    const res = await http<any>(url, { headers });
    const retcode = res?.retcode ?? -999;
    const message = res?.message ?? "Unknown";

    if (retcode !== 0) {
      return { valid: false, retcode, message };
    }

    const user = res.data?.list?.[0];
    return {
      valid: true,
      retcode,
      message,
      uid: user?.game_role_id,
      nickname: user?.nickname,
    };
  } catch (err: any) {
    return {
      valid: false,
      retcode: -500,
      message: err.message || "Request failed",
    };
  }
}
