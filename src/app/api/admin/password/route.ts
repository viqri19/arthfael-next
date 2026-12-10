import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession, badOrigin, verifyPassword, hashPassword } from "@/lib/auth";
import type { Row } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  if (badOrigin(req)) return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });

  const body = await req.json().catch(() => ({}));
  const user = getDb().prepare("SELECT * FROM users WHERE id = ?").get(session.uid) as Row | undefined;
  if (!user || !verifyPassword(String(body.current || ""), String(user.password_hash))) {
    return NextResponse.json({ error: "Password saat ini salah." }, { status: 400 });
  }
  if (!body.next || String(body.next).length < 6) {
    return NextResponse.json({ error: "Password baru minimal 6 karakter." }, { status: 400 });
  }
  getDb().prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hashPassword(String(body.next)), user.id);
  return NextResponse.json({ ok: true });
}
