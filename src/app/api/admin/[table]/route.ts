import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSession, badOrigin } from "@/lib/auth";
import { ADMIN_TABLES, listTable } from "@/lib/admin";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ table: string; id?: string[] }> };

function auth(req: Request): { ok: true } | { ok: false; res: NextResponse } {
  const session = getSession(req);
  if (!session) return { ok: false, res: NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 }) };
  if (req.method !== "GET" && badOrigin(req)) {
    return { ok: false, res: NextResponse.json({ error: "Origin tidak valid." }, { status: 403 }) };
  }
  return { ok: true };
}

function parseId(id?: string[]): number | null {
  if (!id || id.length === 0) return null;
  const n = Number(id[0]);
  return Number.isFinite(n) ? n : null;
}

export async function GET(req: Request, ctx: Ctx) {
  const a = auth(req);
  if (!a.ok) return a.res;
  const { table } = await ctx.params;
  if (!ADMIN_TABLES[table]) return NextResponse.json({ error: "Endpoint tidak ditemukan." }, { status: 404 });
  return NextResponse.json({ items: listTable(table) });
}

export async function POST(req: Request, ctx: Ctx) {
  const a = auth(req);
  if (!a.ok) return a.res;
  const { table, id } = await ctx.params;
  const cols = ADMIN_TABLES[table];
  if (!cols) return NextResponse.json({ error: "Endpoint tidak ditemukan." }, { status: 404 });
  const rowId = parseId(id);
  const body = await req.json().catch(() => ({}));

  if (rowId) {
    const fields = cols.filter((c) => c in body);
    if (!fields.length) return NextResponse.json({ error: "Tidak ada data." }, { status: 400 });
    const setSql = fields.map((c) => `${c} = ?`).join(", ");
    getDb()
      .prepare(`UPDATE ${table} SET ${setSql} WHERE id = ?`)
      .run(...fields.map((c) => body[c]), rowId);
    return NextResponse.json({ ok: true });
  }

  const fields = cols.filter((c) => c in body);
  const placeholders = fields.map(() => "?").join(", ");
  const info = getDb()
    .prepare(`INSERT INTO ${table} (${fields.join(", ")}) VALUES (${placeholders})`)
    .run(...fields.map((c) => body[c]));
  return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
}

export async function DELETE(req: Request, ctx: Ctx) {
  const a = auth(req);
  if (!a.ok) return a.res;
  const { table, id } = await ctx.params;
  if (!ADMIN_TABLES[table]) return NextResponse.json({ error: "Endpoint tidak ditemukan." }, { status: 404 });
  const rowId = parseId(id);
  if (!rowId) return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  getDb().prepare(`DELETE FROM ${table} WHERE id = ?`).run(rowId);
  return NextResponse.json({ ok: true });
}
