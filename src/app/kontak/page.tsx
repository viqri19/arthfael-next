import type { Metadata } from "next";
import "../kontak.css";
import { getContent } from "@/lib/content";
import { Header, SimplePreloader, Cursor, BackToTop } from "@/components/site/chrome";
import { SimpleFooter } from "@/components/site/simple-footer";
import { MotionInit } from "@/components/home/motion-init";
import { ContactForm } from "@/components/contact/contact-form";
import { renderAccent } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak — ARTHFAEL.ID",
  description: "Hubungi ARTHFAEL.ID melalui WhatsApp, email, atau formulir kontak.",
};

export default function KontakPage() {
  const c = getContent();
  const s = c.settings;
  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num
    ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya ingin berkonsultasi.")}`
    : "/kontak.html";
  const waDisplay = num ? "+" + num : s.phone || "WhatsApp";

  const phoneHref = s.phone ? "tel:" + String(s.phone).replace(/[^0-9+]/g, "") : "#";
  const emailHref = s.email ? "mailto:" + s.email : "#";

  const mapsQuery = String(s.maps_query || "").trim();

  return (
    <>
      <SimplePreloader />
      <Cursor />
      <Header active="/kontak.html" ctaLabel="Konsultasi" ctaHref={waHref} ctaBlank={!!num} />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <span className="eyebrow fade-top">{s.kontak_hero_eyebrow || "Kontak"}</span>
            <h1 className="title-anim">{renderAccent(s.kontak_hero_title || "Mari *berbicara*")}</h1>
            <p className="lead fade-top">
              {s.kontak_hero_lead ||
                "Punya pertanyaan atau ingin memulai proyek? Hubungi kami lewat jalur yang paling nyaman untuk Anda."}
            </p>
          </div>
        </section>

        {/* INFO + FORM */}
        <section className="section band-raise">
          <div className="container">
            <div className="layout">
              <div className="info">
                <span className="eyebrow fade-top">{s.kontak_info_eyebrow || "Informasi kontak"}</span>
                <div className="line fade-top">
                  <span className="lbl">WhatsApp</span>
                  <span className="val">
                    <a href={waHref} target={num ? "_blank" : undefined} rel={num ? "noopener noreferrer" : undefined}>
                      {waDisplay}
                    </a>
                  </span>
                </div>
                <div className="line fade-top">
                  <span className="lbl">Telepon</span>
                  <span className="val">
                    <a href={phoneHref}>{s.phone || "—"}</a>
                  </span>
                </div>
                <div className="line fade-top">
                  <span className="lbl">Email</span>
                  <span className="val">
                    <a href={emailHref}>{s.email || "—"}</a>
                  </span>
                </div>
                <div className="line fade-top">
                  <span className="lbl">Alamat</span>
                  <span className="val">{s.address || "—"}</span>
                </div>
              </div>

              <ContactForm waNum={num} />
            </div>
          </div>
        </section>

        {/* PETA (opsional) */}
        {mapsQuery ? (
          <section className="section" id="mapSection">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow fade-top">{s.kontak_map_eyebrow || "Lokasi"}</span>
                <h2 className="title-anim">{renderAccent(s.kontak_map_title || "Temukan kami")}</h2>
              </div>
              <div className="map-wrap fade-top" id="mapWrap">
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta lokasi ARTHFAEL.ID"
                />
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <SimpleFooter settings={s} />

      <BackToTop />
      <MotionInit />
    </>
  );
}
