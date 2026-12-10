import type { Metadata } from "next";
import "../proyek.css";
import { getContent } from "@/lib/content";
import { Header, SimplePreloader, Cursor, BackToTop } from "@/components/site/chrome";
import { SimpleFooter } from "@/components/site/simple-footer";
import { MotionInit } from "@/components/home/motion-init";
import { renderAccent } from "@/lib/format";
import type { Row } from "@/lib/types";

export const dynamic = "force-dynamic";

function hostOf(u?: string): string {
  try {
    return u ? new URL(u).hostname.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}): Promise<Metadata> {
  const { id } = await searchParams;
  const c = getContent();
  const p = id ? c.projects.find((x: Row) => String(x.id) === String(id)) : null;
  return {
    title: p ? `${p.title} — ARTHFAEL.ID` : "Detail Proyek — ARTHFAEL.ID",
    description: p?.description || "Detail karya dan proyek ARTHFAEL.ID.",
  };
}

export default async function ProyekPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const c = getContent();
  const s = c.settings;
  const projects = c.projects as Row[];
  const p = id ? projects.find((x: Row) => String(x.id) === String(id)) : null;

  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num
    ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya tertarik dengan karya Anda.")}`
    : "/kontak.html";
  const waProps = num ? { target: "_blank", rel: "noopener noreferrer" } : {};

  const title = p ? p.title : "Karya kami";
  const desc = p
    ? p.description || ""
    : "Pilih salah satu karya di bawah untuk melihat detailnya.";
  const category = p?.category || "";
  const visitUrl = p?.url || "";
  const image = p?.image || "";
  const host = hostOf(visitUrl);

  const others = (p ? projects.filter((x: Row) => String(x.id) !== String(id)) : projects).slice(0, 3);

  return (
    <>
      <SimplePreloader />
      <Cursor />
      <Header active="/portofolio.html" ctaLabel="Konsultasi" ctaHref={waHref} ctaBlank={!!num} />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <a className="eyebrow fade-top" href="/portofolio.html">
              ← Semua portofolio
            </a>
            {category ? (
              <div>
                <span className="badge">{category}</span>
              </div>
            ) : null}
            <h1 className="title-anim">{p ? p.title : "Karya kami"}</h1>
            <p className="lead fade-top">{desc}</p>
            <div className="hero-actions fade-top">
              {visitUrl ? (
                <a className="btn" href={visitUrl} target="_blank" rel="noopener noreferrer">
                  Kunjungi situs ↗
                </a>
              ) : null}
              <a className="btn btn--ghost" href={waHref} {...waProps}>
                Konsultasi via WhatsApp ↗
              </a>
            </div>
          </div>
        </section>

        {/* SCREENSHOT */}
        {image ? (
          <section className="section">
            <div className="container">
              <div className="shot fade-top">
                <div className="browser">
                  <div className="browser__bar">
                    <span className="bd bd1"></span>
                    <span className="bd bd2"></span>
                    <span className="bd bd3"></span>
                    <span className="browser__url">{host || "preview"}</span>
                  </div>
                  <div className="browser__view">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt={title} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* PROYEK LAINNYA */}
        {others.length ? (
          <section className="section">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow fade-top">{s.proyek_others_eyebrow || "Proyek lainnya"}</span>
                <h2 className="title-anim">{renderAccent(s.proyek_others_title || "Karya lain dari kami")}</h2>
              </div>
              <div className="grid" id="othersGrid">
                {others.map((o: Row) => (
                  <a className="mini fade-top" href={`/proyek.html?id=${encodeURIComponent(o.id)}`} key={o.id}>
                    <div className="mini__media">
                      {o.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={o.image} alt={o.title} loading="lazy" />
                      ) : (
                        <span>ARTHFAEL</span>
                      )}
                    </div>
                    <div className="mini__body">
                      <span className="mini__cat">{o.category || "Proyek"}</span>
                      <h3>{o.title}</h3>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* CTA */}
        <section className="section cta">
          <div className="container">
            <h2 className="title-anim">{renderAccent(s.proyek_cta_title || "Punya proyek serupa?")}</h2>
            <p className="fade-top">{s.proyek_cta_lead || "Mari diskusikan kebutuhan Anda dengan tim kami."}</p>
            <a className="btn fade-top" href={waHref} {...waProps}>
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
