import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession, badOrigin } from "@/lib/auth";
import { ALLOWED_SETTINGS } from "@/lib/admin";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  if (badOrigin(req)) return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });

  const body = await req.json().catch(() => ({}));
  const upsert = getDb().prepare(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  );
  for (const k of ALLOWED_SETTINGS) if (k in body) upsert.run(k, String(body[k]));
  return NextResponse.json({ ok: true });
}
