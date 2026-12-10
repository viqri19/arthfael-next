import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession, badOrigin } from "@/lib/auth";
import { ADMIN_TABLES } from "@/lib/admin";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ table: string; id: string }> };

function guard(req: Request, table: string): NextResponse | null {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  if (badOrigin(req)) return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  if (!ADMIN_TABLES[table]) return NextResponse.json({ error: "Endpoint tidak ditemukan." }, { status: 404 });
  return null;
}

export async function POST(req: Request, ctx: Ctx) {
  const { table, id } = await ctx.params;
  const g = guard(req, table);
  if (g) return g;
  const cols = ADMIN_TABLES[table];
  const rowId = Number(id);
  if (!Number.isFinite(rowId)) return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const fields = cols.filter((c) => c in body);
  if (!fields.length) return NextResponse.json({ error: "Tidak ada data." }, { status: 400 });
  const setSql = fields.map((c) => `${c} = ?`).join(", ");
  getDb()
    .prepare(`UPDATE ${table} SET ${setSql} WHERE id = ?`)
    .run(...fields.map((c) => body[c]), rowId);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request, ctx: Ctx) {
  const { table, id } = await ctx.params;
  const g = guard(req, table);
  if (g) return g;
  const rowId = Number(id);
  if (!Number.isFinite(rowId)) return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  getDb().prepare(`DELETE FROM ${table} WHERE id = ?`).run(rowId);
  return NextResponse.json({ ok: true });
}
