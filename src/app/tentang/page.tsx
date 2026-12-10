import type { Metadata } from "next";
import "../tentang.css";
import { getContent } from "@/lib/content";
import { Header, SimplePreloader, Cursor, BackToTop } from "@/components/site/chrome";
import { MotionInit } from "@/components/home/motion-init";
import { renderAccent } from "@/lib/format";
import type { Row } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tentang — ARTHFAEL.ID",
  description: "Profil PT Arthfael Creative Media, visi, misi, dan tim kami.",
};

export default function TentangPage() {
  const c = getContent();
  const s = c.settings;
  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num
    ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya ingin berkonsultasi.")}`
    : "/kontak.html";
  const waProps = num ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const team = c.team;

  return (
    <>
      <SimplePreloader />
      <Cursor />
      <Header active="/tentang.html" ctaLabel="Konsultasi" ctaHref={waHref} ctaBlank={!!num} />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <span className="eyebrow fade-top">{s.tentang_hero_eyebrow || "Tentang kami"}</span>
            <h1 className="title-anim">{renderAccent(s.tentang_hero_title || "Perusahaan di balik *karya*")}</h1>
            <p className="lead fade-top">
              {s.about || "PT Arthfael Creative Media adalah perusahaan kreatif yang bergerak di bidang seni visual dan teknologi."}
            </p>
            <a className="btn fade-top" href={waHref} {...waProps}>
              Hubungi kami ↗
            </a>
          </div>
        </section>

        {/* VISI & MISI */}
        <section className="section band-raise">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow fade-top">{s.tentang_visi_eyebrow || "Arah kami"}</span>
              <h2 className="title-anim">{renderAccent(s.tentang_visi_title || "Visi & misi")}</h2>
            </div>
            <div className="grid">
              <article className="card fade-top">
                <h2>Visi</h2>
                <p>{s.vision || "Menjadi perusahaan terdepan di bidang seni visual dan teknologi."}</p>
              </article>
              <article className="card fade-top">
                <h2>Misi</h2>
                <p>{s.mission || "Memberikan layanan profesional dengan ide kreatif."}</p>
              </article>
            </div>
          </div>
        </section>

        {/* TIM */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow fade-top">{s.tentang_team_eyebrow || "Tim kami"}</span>
              <h2 className="title-anim">{renderAccent(s.tentang_team_title || "Orang-orang di balik layar")}</h2>
            </div>
            <div className="team" id="teamGrid">
              {team.length ? (
                team.map((m: Row) => (
                  <article className="member fade-top" key={m.id}>
                    <div className="ph">
                      {m.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={m.photo} alt={m.name} loading="lazy" />
                      ) : (
                        <span>ARTHFAEL</span>
                      )}
                    </div>
                    <div className="body">
                      <h3>{m.name}</h3>
                      <div className="role">{m.role || ""}</div>
                      {m.bio ? <p>{m.bio}</p> : null}
                    </div>
                  </article>
                ))
              ) : (
                <p className="lead">Informasi tim akan segera hadir.</p>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta">
          <div className="container">
            <h2 className="title-anim">{renderAccent(s.tentang_cta_title || "Ingin bekerja sama?")}</h2>
            <p className="fade-top">{s.tentang_cta_lead || "Mari berkenalan lebih jauh dan diskusikan kebutuhan Anda."}</p>
            <a className="btn fade-top" href={waHref} {...waProps}>
              Konsultasi via WhatsApp ↗
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="logo" href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
              </a>
              <p>
                <span>{s.company_name || "PT Arthfael Creative Media"}</span>
                <br />
                <span>{s.address || "Kampung Jaringao, Ciwidey, Bandung."}</span>
              </p>
            </div>
            <div>
              <h3>Jelajahi</h3>
              <div className="footer-links">
                <a href="/">Beranda</a>
                <a href="/layanan.html">Layanan</a>
                <a href="/portofolio.html">Portofolio</a>
                <a href="/tentang.html">Tentang</a>
              </div>
            </div>
            <div>
              <h3>Hubungi kami</h3>
              <div className="footer-links">
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a href="/kontak.html">Formulir kontak</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} {s.site_name || "ARTHFAEL.ID"}
          </div>
        </div>
      </footer>

      <BackToTop />
      <MotionInit />
    </>
  );
}
