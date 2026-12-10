import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(getContent());
  } catch (err) {
    console.error("GET /api/content gagal:", err);
    return NextResponse.json({ error: "Gagal memuat konten." }, { status: 500 });
  }
}
