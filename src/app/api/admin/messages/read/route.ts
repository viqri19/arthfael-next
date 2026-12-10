import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession, badOrigin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  if (badOrigin(req)) return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  getDb().prepare("UPDATE messages SET is_read = 1 WHERE id = ?").run(Number(body.id));
  return NextResponse.json({ ok: true });
}
