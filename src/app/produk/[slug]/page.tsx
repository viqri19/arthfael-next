import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../../produk.css";
import { getContent } from "@/lib/content";
import { Header, SimplePreloader, Cursor, BackToTop } from "@/components/site/chrome";
import { SimpleFooter } from "@/components/site/simple-footer";
import { MotionInit } from "@/components/home/motion-init";
import type { Row } from "@/lib/types";

const SLUGS = ["pos", "hris", "wenata"];

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getContent();
  const p = c.products.find((x: Row) => x.slug === slug);
  const name = p?.name || "Produk";
  return {
    title: `${name} — ARTHFAEL.ID`,
    description: p?.tagline || `Produk ${name} dari ARTHFAEL.ID.`,
  };
}

function ProductName({ name, accent }: { name: string; accent?: string }) {
  const nm = String(name || "");
  const ac = String(accent || "");
  if (ac && nm.includes(ac)) {
    const idx = nm.indexOf(ac);
    return (
      <>
        {nm.slice(0, idx)}
        <span className="stroke">{ac}</span>
        {nm.slice(idx + ac.length)}
      </>
    );
  }
  return <>{nm}</>;
}

export default async function ProdukPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();

  const c = getContent();
  const s = c.settings;
  const p = c.products.find((x: Row) => x.slug === slug);

  const feats = (c.product_features || [])
    .filter((f: Row) => p && Number(f.product_id) === Number(p.id))
    .sort((a: Row, b: Row) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0));

  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waMsg = (p && p.wa_message) || "Halo Arthfael, saya ingin bertanya tentang produk Anda.";
  const waHref = num ? `https://wa.me/${num}?text=${encodeURIComponent(waMsg)}` : "/kontak.html";
  const waProps = num ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <>
      <SimplePreloader />
      <Cursor />
      <Header active="/layanan.html" ctaLabel="Konsultasi" ctaHref={waHref} ctaBlank={!!num} />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <a className="eyebrow fade-top" href="/layanan.html">
              ← Semua layanan
            </a>
            <h1 className="title-anim" id="prodTitle">
              <ProductName name={p?.name || "Produk"} accent={p?.accent} />
            </h1>
            <p className="lead fade-top" id="prodTagline">
              {p?.tagline || ""}
            </p>
            <a className="btn fade-top" href={waHref} {...waProps}>
              Konsultasi via WhatsApp ↗
            </a>
          </div>
        </section>

        {/* FITUR */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow fade-top">{p?.eyebrow || "Fitur"}</span>
              <h2 className="title-anim">{p?.feature_title || "Yang dapat Anda kelola"}</h2>
            </div>
            <div className="grid" id="featureGrid">
              {feats.map((f: Row) => (
                <article className="card fade-top" key={f.id}>
                  <h3>{f.title}</h3>
                  <p>{f.description || ""}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta">
          <div className="container">
            <h2 className="title-anim">{p?.cta_title || "Butuh penjelasan lebih lanjut?"}</h2>
            <p className="fade-top">{p?.cta_lead || "Kami siap mendiskusikan kebutuhan spesifik usaha Anda."}</p>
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
