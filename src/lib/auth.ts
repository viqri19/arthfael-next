import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const SESSION_TTL = 1000 * 60 * 60 * 8; // 8 jam

let _secret: string | null = null;

/** Secret untuk menandatangani cookie sesi. Persisten agar sesi bertahan saat restart. */
function getSecret(): string {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (_secret) return _secret;
  const dir = process.env.DB_PATH
    ? path.dirname(path.resolve(process.env.DB_PATH))
    : path.join(process.cwd(), "data");
  const p = path.join(dir, ".session_secret");
  try {
    if (fs.existsSync(p)) {
      _secret = fs.readFileSync(p, "utf8");
      return _secret;
    }
    const s = crypto.randomBytes(32).toString("hex");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(p, s);
    _secret = s;
    return s;
  } catch {
    _secret = crypto.randomBytes(32).toString("hex");
    return _secret;
  }
}

export function hashPassword(password: string, salt = crypto.randomBytes(16).toString("hex")): string {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  const candidate = crypto.scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(candidate, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export interface SessionData {
  uid: number;
  username: string;
  exp: number;
}

export function sign(data: SessionData): string {
  const payload = Buffer.from(JSON.stringify(data)).toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function unsign(token?: string | null): SessionData | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionData;
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

/** Ambil sesi dari cookie `sid` pada request. */
export function getSession(req: Request): SessionData | null {
  const cookie = req.headers.get("cookie") || "";
  const m = /(?:^|;\s*)sid=([^;]+)/.exec(cookie);
  if (!m) return null;
  return unsign(decodeURIComponent(m[1]));
}

export function isHttps(req: Request): boolean {
  const proto = (req.headers.get("x-forwarded-proto") || "").split(",")[0].trim();
  if (proto === "https") return true;
  try {
    return new URL(req.url).protocol === "https:";
  } catch {
    return false;
  }
}

/** Origin check untuk request yang mengubah data (non-GET). */
export function badOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== req.headers.get("host");
  } catch {
    return true;
  }
}
