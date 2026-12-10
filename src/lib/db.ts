import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";

let _db: DatabaseSync | null = null;

/**
 * Koneksi SQLite tunggal (node:sqlite bawaan Node 22+).
 * Membaca database yang sama dengan aplikasi lama (data/arthfael.db).
 */
export function getDb(): DatabaseSync {
  if (_db) return _db;
  const dbPath = process.env.DB_PATH
    ? path.resolve(process.env.DB_PATH)
    : path.join(process.cwd(), "data", "arthfael.db");
  if (!fs.existsSync(dbPath)) {
    throw new Error(`Database tidak ditemukan: ${dbPath}`);
  }
  _db = new DatabaseSync(dbPath);
  return _db;
}
