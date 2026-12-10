import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { verifyPassword, sign, SESSION_TTL, isHttps } from "@/lib/auth";
import type { Row } from "@/lib/types";

export const dynamic = "force-dynamic";

// Rate limit login per-IP (maks 8 percobaan gagal / 15 menit) — sama seperti server lama.
const attempts = new Map<string, { count: number; first: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = attempts.get(ip) || { count: 0, first: now };
  if (now - rec.first > 15 * 60 * 1000) {
    attempts.set(ip, { count: 0, first: now });
    return false;
  }
  return rec.count >= 8;
}
function recordFail(ip: string) {
  const now = Date.now();
  const rec = attempts.get(ip) || { count: 0, first: now };
  rec.count += 1;
  attempts.set(ip, rec);
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi nanti." }, { status: 429 });
  }
  try {
    const body = await req.json();
    const user = getDb()
      .prepare("SELECT * FROM users WHERE username = ?")
      .get(String(body.username || "")) as Row | undefined;
    if (!user || !verifyPassword(String(body.password || ""), String(user.password_hash))) {
      recordFail(ip);
      return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });
    }
    attempts.delete(ip);
    const token = sign({ uid: Number(user.id), username: String(user.username), exp: Date.now() + SESSION_TTL });
    const secure = isHttps(req) ? "; Secure" : "";
    const res = NextResponse.json({ ok: true, username: user.username });
    res.headers.append(
      "Set-Cookie",
      `sid=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL / 1000}${secure}`
    );
    return res;
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
