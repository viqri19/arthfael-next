"use client";

import { useState } from "react";
import { SubTitle } from "../site/shared";
import { renderAccent } from "@/lib/format";

export function Contact({ settings }: { settings: Record<string, string> }) {
  const s = settings;
  const email = s.email || "";
  const phone = s.phone || "";
  const phoneHref = phone ? "tel:" + phone.replace(/[^0-9+]/g, "") : "#";
  const emailHref = email ? "mailto:" + email : "#";
  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya ingin berkonsultasi.")}` : "/kontak.html";

  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<{ msg: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };
    if (!payload.name || !payload.message) {
      setStatus({ msg: "Nama dan pesan wajib diisi.", ok: false });
      return;
    }
    setBusy(true);
    let waWin: Window | null = null;
    let waUrl = "";
    if (num) {
      const txt = `Halo Arthfael, saya ingin berkonsultasi.\nNama: ${payload.name}\nEmail: ${payload.email || "-"}\nTelepon: ${payload.phone || "-"}\nPesan: ${payload.message}`;
      waUrl = `https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
      waWin = window.open(waUrl, "_blank");
    }
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (r.ok) {
        setStatus({ msg: "Terima kasih! Pesan terkirim dan WhatsApp dibuka.", ok: true });
        setForm({ name: "", phone: "", email: "", message: "" });
        if (!waWin && waUrl) window.location.href = waUrl;
      } else {
        const d = await r.json().catch(() => ({}));
        setStatus({ msg: d.error || "Gagal mengirim pesan.", ok: false });
      }
    } catch {
      setStatus({ msg: "Gagal mengirim. Periksa koneksi Anda.", ok: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section contact" id="kontak">
      <div className="container">
        <div className="row">
          <div>
            <SubTitle>{s.home_contact_eyebrow || "Kontak"}</SubTitle>
            <h2 className="title-anim fade-top">{renderAccent(s.home_contact_title || "Mari Mulai Proyek Anda")}</h2>
            <p className="lead fade-top">{s.home_contact_lead || ""}</p>
            <div className="contact-info">
              <div className="contact-item fade-top">
                <span className="contact-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <h4>Alamat</h4>
                  <p>{s.address || ""}</p>
                </div>
              </div>
              <div className="contact-item fade-top">
                <span className="contact-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                  </svg>
                </span>
                <div>
                  <h4>Telepon / WhatsApp</h4>
                  <a href={phoneHref}>{phone}</a>
                </div>
              </div>
              <div className="contact-item fade-top">
                <span className="contact-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <div>
                  <h4>Email</h4>
                  <a href={emailHref}>{email}</a>
                </div>
              </div>
            </div>
            <a className="btn btn--secondary fade-top" href={waHref} target="_blank" rel="noopener" style={{ marginTop: 24 }}>
              Chat WhatsApp{" "}
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Z" />
              </svg>
            </a>
          </div>
          <form className="contact-form fade-right" id="contactForm" noValidate onSubmit={onSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="cName">Nama</label>
                <input id="cName" name="name" type="text" required placeholder="Nama Anda" value={form.name} onChange={set("name")} />
              </div>
              <div className="field">
                <label htmlFor="cPhone">Telepon</label>
                <input id="cPhone" name="phone" type="tel" placeholder="08xx" value={form.phone} onChange={set("phone")} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="cEmail">Email</label>
              <input id="cEmail" name="email" type="email" placeholder="email@contoh.com" value={form.email} onChange={set("email")} />
            </div>
            <div className="field">
              <label htmlFor="cMessage">Pesan</label>
              <textarea id="cMessage" name="message" required placeholder="Ceritakan kebutuhan Anda..." value={form.message} onChange={set("message")}></textarea>
            </div>
            <button type="submit" className="btn btn--primary" style={{ width: "100%", justifyContent: "center" }} disabled={busy}>
              Kirim via WhatsApp{" "}
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Z" />
              </svg>
            </button>
            <p id="formStatus" className={`form-status${status ? (status.ok ? " ok" : " err") : ""}`} role="status" aria-live="polite">
              {status?.msg || ""}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
