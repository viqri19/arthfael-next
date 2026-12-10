"use client";

import { useState } from "react";

/** Form kontak — submit ke /api/contact sekaligus membuka WhatsApp (sama seperti versi lama). */
export function ContactForm({ waNum }: { waNum: string }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<{ msg: string; cls: string }>({ msg: "", cls: "" });
  const [busy, setBusy] = useState(false);

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };
    if (!payload.name || !payload.message) {
      setStatus({ msg: "Nama dan pesan wajib diisi.", cls: "err" });
      return;
    }
    setBusy(true);
    setStatus({ msg: "Mengirim…", cls: "" });

    let waUrl = "";
    let waWin: Window | null = null;
    if (waNum) {
      const txt = `Halo Arthfael, saya ingin berkonsultasi.\nNama: ${payload.name}\nEmail: ${payload.email || "-"}\nTelepon: ${payload.phone || "-"}\nPesan: ${payload.message}`;
      waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(txt)}`;
      waWin = window.open(waUrl, "_blank");
    }
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (r.ok) {
        setStatus({ msg: "Terima kasih! Pesan terkirim dan WhatsApp dibuka.", cls: "ok" });
        setForm({ name: "", email: "", phone: "", message: "" });
        if (!waWin && waUrl) window.location.href = waUrl;
      } else {
        const d = await r.json().catch(() => ({}));
        setStatus({ msg: d.error || "Gagal mengirim pesan.", cls: "err" });
      }
    } catch {
      setStatus({ msg: "Terjadi kesalahan. Silakan coba lagi.", cls: "err" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" id="contactForm" noValidate onSubmit={onSubmit}>
      <label>
        Nama
        <input name="name" type="text" required placeholder="Nama Anda" value={form.name} onChange={set("name")} />
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="email@contoh.com" value={form.email} onChange={set("email")} />
      </label>
      <label>
        Telepon
        <input name="phone" type="tel" placeholder="08xxxxxxxxxx" value={form.phone} onChange={set("phone")} />
      </label>
      <label>
        Pesan
        <textarea name="message" required placeholder="Ceritakan kebutuhan Anda…" value={form.message} onChange={set("message")}></textarea>
      </label>
      <button className="btn" type="submit" disabled={busy}>
        Kirim via WhatsApp
      </button>
      <div className={`status ${status.cls}`} id="status" role="status" aria-live="polite">
        {status.msg}
      </div>
    </form>
  );
}
