import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-dynamic";

// Penyaji berkas unggahan (runtime). Next standalone hanya meng-indeks public/
// saat start, sehingga gambar yang diunggah belakangan tidak tersaji lewat
// static — route ini membacanya langsung dari disk.
const MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
};

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: segs } = await ctx.params;
  if (!segs || segs.length === 0) {
    return new NextResponse("Not found", { status: 404 });
  }
  // Cegah path traversal.
  if (segs.some((s) => !/^[A-Za-z0-9._-]+$/.test(s) || s === "." || s === "..")) {
    return new NextResponse("Not found", { status: 404 });
  }
  const root = path.join(process.cwd(), "public", "uploads");
  const filePath = path.join(root, ...segs);
  if (!filePath.startsWith(root)) {
    return new NextResponse("Not found", { status: 404 });
  }
  try {
    const buf = fs.readFileSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    return new NextResponse(buf as any, {
      status: 200,
      headers: {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
