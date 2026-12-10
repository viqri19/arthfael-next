"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { solIcon } from "@/lib/icons";
import type { Row } from "@/lib/types";

function solIconHtml(s: Row): string {
  if (s && s.icon_image) {
    const url = String(s.icon_image).replace(/"/g, "%22");
    return `<img src="${url}" alt="${String(s.title || "").replace(/"/g, "&quot;")}" loading="lazy"/>`;
  }
  return solIcon(s && s.icon);
}

type Slide = { image: string; caption: string };

export function Solution({
  settings,
  solutions,
  solutionImages,
}: {
  settings: Record<string, string>;
  solutions: Row[];
  solutionImages: Row[];
}) {
  const items = useMemo(() => (solutions || []).filter((s) => s && s.title), [solutions]);
  const [selected, setSelected] = useState(0);
  const [slide, setSlide] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  const num = String(settings.whatsapp || "").replace(/[^0-9]/g, "");

  const gal = useMemo(() => {
    const g: Record<string, Row[]> = {};
    (solutionImages || []).forEach((im) => {
      const k = String(im.solution_id);
      (g[k] = g[k] || []).push(im);
    });
    Object.keys(g).forEach((k) =>
      g[k].sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || a.id - b.id)
    );
    return g;
  }, [solutionImages]);

  const slidesFor = (s: Row): Slide[] => {
    const arr: Slide[] = [];
    if (s.image) arr.push({ image: s.image, caption: "" });
    (gal[String(s.id)] || []).forEach((im) => {
      if (im.image) arr.push({ image: im.image, caption: im.caption || "" });
    });
    return arr.slice(0, 8);
  };

  const active = items[selected] || {};
  const slides = useMemo(() => (items[selected] ? slidesFor(items[selected]) : []), [selected, items, gal]);

  // reset slide & putar ulang animasi swap saat solusi berubah
  useEffect(() => {
    setSlide(0);
    const el = detailRef.current;
    if (el) {
      el.classList.remove("swap");
      void el.offsetWidth;
      el.classList.add("swap");
    }
  }, [selected]);

  if (!items.length) return null;

  const cur = slides.length ? (slide + slides.length) % slides.length : 0;
  const multi = slides.length > 1;
  const caption = slides[cur]?.caption || "";

  const waFor = (s: Row) => {
    const msg = s.wa_message || `Halo Arthfael, saya ingin bertanya tentang ${s.title}.`;
    return num ? `https://wa.me/${num}?text=${encodeURIComponent(msg)}` : "/kontak.html";
  };
  const waHref = waFor(active);
  const waTarget = waHref.indexOf("wa.me") > -1 ? { target: "_blank", rel: "noopener" } : {};

  return (
    <section className="section solution" id="solusi">
      <div className="container">
        <div className="row">
          <div>
            <span className="sub-title fade-top">
              <span>{settings.home_feature_eyebrow || "Solusi Unggulan"}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </span>
            <h2 className="title-anim fade-top">{settings.home_feature_title || "Aplikasi Manajemen Wisata Terintegrasi"}</h2>
            <p className="desc fade-top">{settings.home_feature_desc || ""}</p>
            <div className="feature-list" id="solutionList">
              {items.map((s, i) => (
                <button
                  type="button"
                  key={s.id}
                  className={`feature-item fade-top${i === selected ? " is-active" : ""}`}
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                >
                  <span className="feature-ic" dangerouslySetInnerHTML={{ __html: solIconHtml(s) }} />
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.subtitle || ""}</p>
                  </div>
                </button>
              ))}
            </div>
            <a href="/kontak.html" className="btn btn--primary fade-top">
              Konsultasi Solusi{" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <div className="fade-right">
            <div className="sol-detail" id="solutionDetail" ref={detailRef}>
              <div className="sol-detail__media">
                {slides.length ? (
                  <>
                    <div className="sol-car__viewport" id="solCarousel">
                      {slides.map((g, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={i}
                          className={`sol-slide${i === cur ? " is-active" : ""}`}
                          src={g.image}
                          alt={active.title}
                          loading="lazy"
                        />
                      ))}
                    </div>
                    {multi ? (
                      <>
                        <button type="button" className="sol-car__nav prev" aria-label="Gambar sebelumnya" onClick={() => setSlide(cur - 1)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 18l-6-6 6-6" />
                          </svg>
                        </button>
                        <button type="button" className="sol-car__nav next" aria-label="Gambar berikutnya" onClick={() => setSlide(cur + 1)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </button>
                      </>
                    ) : null}
                    {caption ? <div className="sol-car__caption">{caption}</div> : null}
                  </>
                ) : (
                  <span className="sol-detail__ph" dangerouslySetInnerHTML={{ __html: solIconHtml(active) }} />
                )}
              </div>
              {multi ? (
                <div className="sol-car__dots">
                  {slides.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      className={`sol-dot${i === cur ? " is-active" : ""}`}
                      aria-label={`Gambar ${i + 1}`}
                      onClick={() => setSlide(i)}
                    />
                  ))}
                </div>
              ) : null}
              <div className="sol-detail__body">
                <h3>{active.title}</h3>
                <p>{active.detail || active.subtitle || ""}</p>
                <div className="sol-detail__actions">
                  {active.link_url ? (
                    <a className="btn btn--secondary" href={active.link_url}>
                      Lihat detail{" "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  ) : null}
                  <a className="btn btn--primary" href={waHref} {...waTarget}>
                    WhatsApp{" "}
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
