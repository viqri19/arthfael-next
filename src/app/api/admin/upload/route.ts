import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getSession, badOrigin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const MAX_UPLOAD = 5 * 1024 * 1024; // 5MB
const ALLOWED_EXT = [".png", ".jpg", ".jpeg", ".webp", ".svg"];

export async function POST(req: Request) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  if (badOrigin(req)) return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });

  const ct = req.headers.get("content-type") || "";
  if (!ct.startsWith("multipart/form-data")) {
    return NextResponse.json({ error: "Format tidak didukung." }, { status: 400 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
  const file = form.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "Tidak ada file." }, { status: 400 });
  }
  const f = file as File;
  if (f.size > MAX_UPLOAD) {
    return NextResponse.json({ error: "File terlalu besar (maks 5MB)." }, { status: 413 });
  }
  const ext = path.extname(f.name || "").toLowerCase();
  if (!ALLOWED_EXT.includes(ext)) {
    return NextResponse.json({ error: "Tipe file tidak diizinkan." }, { status: 400 });
  }
  const safeName = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
  const destDir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(destDir, { recursive: true });
  const buf = Buffer.from(await f.arrayBuffer());
  fs.writeFileSync(path.join(destDir, safeName), buf);
  return NextResponse.json({ url: `/uploads/${safeName}` }, { status: 201 });
}
