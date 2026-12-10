import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  const messages = (getDb().prepare("SELECT * FROM messages ORDER BY id DESC").all() as any[]).map((r) => ({
    ...r,
  }));
  return NextResponse.json({ messages });
}
