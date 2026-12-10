import type { Metadata } from "next";
import "../portofolio.css";
import { getContent } from "@/lib/content";
import { Header, SimplePreloader, Cursor, BackToTop } from "@/components/site/chrome";
import { Portfolio } from "@/components/home/portfolio";
import { MotionInit } from "@/components/home/motion-init";
import { renderAccent } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portofolio — ARTHFAEL.ID | Karya Kreatif & Digital",
  description: "Seluruh karya ARTHFAEL.ID: website, aplikasi, dan konten kreatif untuk brand serta institusi.",
};

export default function PortofolioPage() {
  const c = getContent();
  const s = c.settings;
  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num
    ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya ingin berkonsultasi.")}`
    : "/kontak.html";
  const waProps = num ? { target: "_blank", rel: "noopener" } : {};

  const phoneHref = s.phone ? "tel:" + String(s.phone).replace(/[^0-9+]/g, "") : "#";
  const emailHref = s.email ? "mailto:" + s.email : "#";

  return (
    <>
      <SimplePreloader />
      <Cursor />
      <Header active="/portofolio.html" ctaLabel="Konsultasi" ctaHref={waHref} ctaBlank={!!num} />

      <main>
        {/* PAGE HERO */}
        <section className="page-hero">
          <div className="lines">
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </div>
          <div className="star">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="m12 0 2.6 8.4L23 11l-8.4 2.6L12 22l-2.6-8.4L1 11l8.4-2.6L12 0Z" />
            </svg>
          </div>
          <div className="container">
            <div className="inner">
              <span className="sub-title fade-top">Portofolio</span>
              <h1 className="title-anim">{renderAccent(s.portofolio_hero_title || "Semua Karya *Kami*")}</h1>
              <p className="lead fade-top">
                {s.portofolio_hero_lead ||
                  "Sebagian proyek yang telah kami kerjakan — mulai dari website institusi dan destinasi wisata hingga aplikasi operasional terpadu. Saring berdasarkan jenis hasil karya."}
              </p>
            </div>
          </div>
        </section>

        {/* PORTFOLIO GRID (komponen bersama) */}
        <Portfolio projects={c.projects} />

        {/* CTA */}
        <section className="cta-band">
          <div className="container">
            <h2 className="title-anim fade-top">Punya Proyek Serupa?</h2>
            <p className="fade-top">Ceritakan kebutuhan Anda, kami bantu tentukan pendekatan dan teknologi yang paling tepat.</p>
            <a className="btn btn--primary fade-top" href={waHref} {...waProps}>
              Konsultasi via WhatsApp
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER MARQUEE */}
      <div className="footer-marquee">
        <div className="track">
          {[0, 1].map((i) => (
            <div className="item" key={i}>
              <a href="/layanan.html">Konten Kreatif</a>
              <span className="arw">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </span>
              <a className="out" href="/layanan.html">
                Solusi Digital
              </a>
              <span className="arw">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="glow"></div>
        <div className="container">
          <div className="row">
            <div>
              <div className="brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
              </div>
              <p className="about">
                <span>{s.company_name || "PT Arthfael Creative Media"}</span> —{" "}
                <span>{s.footer_tagline || "studio kreatif dan solusi digital dari Ciwidey, Bandung."}</span>
              </p>
              <div className="contact-line">
                <a href={emailHref}>{s.email || "arthfael@gmail.com"}</a>
                <a href={phoneHref}>{s.phone || "0821-3032-2023"}</a>
              </div>
            </div>
            <div>
              <h4>Jelajahi</h4>
              <ul>
                <li>
                  <a href="/">Beranda</a>
                </li>
                <li>
                  <a href="/layanan.html">Layanan</a>
                </li>
                <li>
                  <a href="/portofolio.html">Portofolio</a>
                </li>
                <li>
                  <a href="/tentang.html">Tentang</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Layanan</h4>
              <ul id="footerServices">
                {c.services.map((svc: any) => (
                  <li key={svc.id}>
                    <a href="/layanan.html">{svc.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {s.company_name || "PT Arthfael Creative Media"}. Seluruh hak cipta dilindungi.
            </span>
            <span>{s.site_name || "ARTHFAEL.ID"}</span>
          </div>
        </div>
      </footer>

      <BackToTop />
      <MotionInit />
    </>
  );
}
