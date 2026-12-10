import React from "react";

/**
 * Ubah teks dengan penanda *kata* menjadi React nodes,
 * bagian bertanda bintang dirender dengan <span class="stroke"> (outline oranye).
 * Setara accentHtml() pada versi lama.
 */
export function renderAccent(text?: string | null): React.ReactNode {
  const str = String(text ?? "");
  const re = /\*([^*]+)\*/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(str))) {
    if (m.index > last) out.push(str.slice(last, m.index));
    out.push(
      <span className="stroke" key={key++}>
        {m[1]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push(str.slice(last));
  return out;
}

/** Teks polos tanpa penanda bintang (untuk perbandingan/aria). */
export function plainText(text?: string | null): string {
  return String(text ?? "").replace(/\*/g, "");
}
