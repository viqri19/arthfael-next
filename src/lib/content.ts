import { getDb } from "./db";
import type { Content, Row } from "./types";

function getSettings(): Record<string, string> {
  const rows = getDb().prepare("SELECT key, value FROM settings").all() as Row[];
  const obj: Record<string, string> = {};
  for (const r of rows) obj[r.key] = r.value;
  return obj;
}

// node:sqlite mengembalikan objek ber-prototype null; ubah ke objek biasa
// agar aman dioper dari Server Component ke Client Component.
const toPlain = (rows: Row[]): Row[] => rows.map((r) => ({ ...r }));

function list(table: string, orderBy = "sort_order, id"): Row[] {
  return toPlain(getDb().prepare(`SELECT * FROM ${table} ORDER BY ${orderBy}`).all() as Row[]);
}

/** Logika publik identik dengan server lama (testimoni & solusi difilter). */
function listPublic(table: string): Row[] {
  if (table === "testimonials") {
    const rows = toPlain(
      getDb().prepare("SELECT * FROM testimonials WHERE is_draft = 0").all() as Row[]
    );
    const byOrder = (a: Row, b: Row) =>
      (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || a.id - b.id;
    const admin = rows.filter((r) => (r.source || "admin") !== "google").sort(byOrder);
    const google = rows
      .filter((r) => (r.source || "admin") === "google")
      .filter((r) => {
        const rt = Number(r.rating) || 0;
        return rt >= 3 && rt <= 5;
      })
      .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0) || byOrder(a, b));
    const MAX = 8;
    const picked = admin.slice(0, MAX);
    const remaining = Math.max(0, MAX - picked.length);
    return picked.concat(google.slice(0, remaining));
  }
  if (table === "solutions") {
    const rows = toPlain(
      getDb().prepare("SELECT * FROM solutions WHERE is_active = 1 ORDER BY sort_order, id").all() as Row[]
    );
    return rows.slice(0, 6);
  }
  return list(table);
}

const PUBLIC_TABLES = [
  "services",
  "projects",
  "team",
  "testimonials",
  "clients",
  "products",
  "product_features",
  "solutions",
  "solution_images",
] as const;

export function getContent(): Content {
  const data: any = { settings: getSettings() };
  for (const t of PUBLIC_TABLES) data[t] = listPublic(t);
  return data as Content;
}
