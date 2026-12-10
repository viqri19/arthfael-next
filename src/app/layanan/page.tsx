import type { Metadata } from "next";
import "../layanan.css";
import { getContent } from "@/lib/content";
import { Header, Preloader, Cursor, BackToTop } from "@/components/site/chrome";
import { SimpleFooter } from "@/components/site/simple-footer";
import { MotionInit } from "@/components/home/motion-init";
import { renderAccent } from "@/lib/format";
import { svcIcon } from "@/lib/icons";
import type { Row } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Layanan — ARTHFAEL.ID",
  description: "Layanan konten kreatif dan solusi digital ARTHFAEL.ID.",
};

export default function LayananPage() {
  const c = getContent();
  const s = c.settings;
  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num
    ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya ingin berkonsultasi.")}`
    : "/kontak.html";
  const waLinkProps = num ? { target: "_blank", rel: "noopener noreferrer" } : {};

  const services = [...c.services].sort(
    (a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || a.id - b.id
  );
  const products = c.products;

  return (
    <>
      <Preloader />
      <Cursor />
      <Header active="/layanan.html" ctaLabel="Konsultasi" ctaHref={waHref} ctaBlank={!!num} />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <span className="eyebrow fade-top">{s.layanan_hero_eyebrow || "Layanan kami"}</span>
            <h1 className="title-anim">{renderAccent(s.layanan_hero_title || "Studio kreatif & *teknologi*")}</h1>
            <p className="lead fade-top">
              {s.layanan_hero_lead ||
                "Konten kreatif dan solusi digital untuk membantu mewujudkan kebutuhan bisnis dan institusi Anda."}
            </p>
            <a className="btn fade-top" href={waHref} {...waLinkProps}>
              Konsultasi via WhatsApp ↗
            </a>
          </div>
        </section>

        {/* PILAR */}
        <section className="section band-raise">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow fade-top">{s.layanan_pillar_eyebrow || "Dua bidang utama"}</span>
              <h2 className="title-anim">{renderAccent(s.layanan_pillar_title || "Kreativitas bertemu teknologi")}</h2>
            </div>
            <div className="grid" id="pillarGrid">
              <article className="card pillar-card fade-top" id="konten-kreatif">
                <span className="number">01 / KONTEN KREATIF</span>
                <h2>Konten Kreatif</h2>
                <p>Animasi, video, dan konten visual untuk kebutuhan komunikasi Anda.</p>
              </article>
              <article className="card pillar-card fade-top" id="solusi-digital">
                <span className="number">02 / SOLUSI DIGITAL</span>
                <h2>Solusi Digital</h2>
                <p>Pengembangan website dan aplikasi untuk bisnis dan institusi.</p>
              </article>
            </div>
          </div>
        </section>

        {/* LAYANAN (zig-zag) */}
        <section className="section" id="layanan">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow fade-top">{s.layanan_services_eyebrow || "Layanan"}</span>
              <h2 className="title-anim">{renderAccent(s.layanan_services_title || "Apa yang kami kerjakan")}</h2>
            </div>
            <div className="svc-zig" id="serviceList">
              {services.map((svc: Row, i) => {
                const n = String(i + 1).padStart(2, "0");
                const media = svc.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={svc.image} alt={svc.title} loading="lazy" />
                ) : (
                  <span className="svc-row__ph">
                    {svc.icon_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={svc.icon_image} alt={svc.title} loading="lazy" />
                    ) : (
                      <span dangerouslySetInnerHTML={{ __html: svcIcon(svc.icon) }} />
                    )}
                  </span>
                );
                return (
                  <article className="svc-row fade-top" key={svc.id}>
                    <div className="svc-row__media">{media}</div>
                    <div className="svc-row__body">
                      <span className="svc-row__num">{n}</span>
                      <h3>{svc.title || ""}</h3>
                      <p>{svc.description || ""}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRODUK */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow fade-top">{s.layanan_products_eyebrow || "Produk digital"}</span>
              <h2 className="title-anim">{renderAccent(s.layanan_products_title || "Solusi untuk kebutuhan Anda")}</h2>
            </div>
            <div className="grid products" id="productGrid">
              {products.map((p: Row, i) => {
                const n = String(i + 1).padStart(2, "0");
                return (
                  <article className="card prod fade-top" key={p.id}>
                    <a href={`/produk-${p.slug}.html`}>
                      <span className="number">{n}</span>
                      <h3>{p.name}</h3>
                      <p>{p.card_description || p.tagline || ""}</p>
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta">
          <div className="container">
            <h2 className="title-anim">{renderAccent(s.layanan_cta_title || "Punya ide untuk dikerjakan?")}</h2>
            <p className="fade-top">{s.layanan_cta_lead || "Ceritakan kebutuhan Anda kepada kami."}</p>
            <a className="btn fade-top" href={waHref} {...waLinkProps}>
              Konsultasi via WhatsApp ↗
            </a>
          </div>
        </section>
      </main>

      <SimpleFooter settings={s} />

      <BackToTop />
      <MotionInit />
    </>
  );
}
