import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();
    if (!name || !message) {
      return NextResponse.json({ error: "Nama dan pesan wajib diisi." }, { status: 400 });
    }
    getDb()
      .prepare("INSERT INTO messages (name, email, phone, message) VALUES (?, ?, ?, ?)")
      .run(name, email, phone, message);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
