import { http } from "../utils/http/http.js";
import { buildHoYoHeaders } from "../utils/http/headers.js";
import { normalizeHoYoCookie } from "../utils/cookie/cookie.js";
import { validateHoYoSession } from "../utils/sessions/validatedSession.js";
import type { DailyNoteResponse, GenshinUserInfo } from "../types/genshin.js";

export class GenshinClient {
  private cookie: string;
  private validated: boolean = false;
  private uid?: string;
  private nickname?: string;

  constructor(options: { cookie: string }) {
    if (!options.cookie) throw new Error("HoYoLab cookie is required.");
    this.cookie = normalizeHoYoCookie(options.cookie);
  }

  /**
   * Führt eine automatische Cookie-Validierung beim ersten Request durch.
   */
  private async ensureValidCookie() {
    if (this.validated) return;

    const validation = await validateHoYoSession(this.cookie);

    if (!validation.valid) {
      const reason = `Invalid HoYoLab cookie (retcode: ${validation.retcode}, message: ${validation.message})`;
      throw new Error(reason);
    }

    this.validated = true;
    this.uid = validation.uid;
    this.nickname = validation.nickname;

    console.log(`[hoyoapi] ✅ Cookie valid for ${this.nickname} (${this.uid})`);
  }

  /**
   * Daily Note API – zeigt Harz, Missionen, Münzen etc.
   */
  async getDailyNote(uid: number): Promise<DailyNoteResponse> {
    await this.ensureValidCookie();

    const url = `https://bbs-api-os.hoyolab.com/game_record/genshin/api/dailyNote?role_id=${uid}&server=${this.getServer(
      uid
    )}`;
    const headers = buildHoYoHeaders(this.cookie);
    return await http<DailyNoteResponse>(url, { headers });
  }

  private getServer(uid: number): string {
    const prefix = Math.floor(uid / 100000000);
    switch (prefix) {
      case 1:
      case 2:
        return "cn_gf01";
      case 5:
        return "cn_qd01";
      case 6:
        return "os_usa";
      case 7:
        return "os_euro";
      case 8:
        return "os_asia";
      case 9:
        return "os_cht";
      default:
        throw new Error("Unknown server for UID " + uid);
    }
  }
  async getUserInfo(uid: number): Promise<GenshinUserInfo> {
    await this.ensureValidCookie();

    const url = `https://bbs-api-os.hoyolab.com/game_record/genshin/api/index?role_id=${uid}&server=${this.getServer(
      uid
    )}`;
    const headers = buildHoYoHeaders(this.cookie);

    const res = await http<any>(url, { headers });

    if (res.retcode !== 0) {
      throw new Error(
        `getUserInfo failed: ${res.message} (retcode ${res.retcode})`
      );
    }

    return res.data;
  }
}
