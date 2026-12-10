"use client";

import { useEffect, useRef, useState } from "react";
import { initials } from "@/lib/icons";
import type { Row } from "@/lib/types";

function Stars({ rating }: { rating: number }) {
  const n = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
  return (
    <span className="testi-stars" aria-label={`${n} dari 5`}>
      {[1, 2, 3, 4, 5].map((k) => (
        <svg key={k} viewBox="0 0 24 24" fill="currentColor" className={k <= n ? "" : "star--off"}>
          <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2Z" />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials({ testimonials }: { testimonials: Row[] }) {
  const [idx, setIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const count = testimonials.length;
  const go = (n: number) => setIdx((prev) => ((n % count) + count) % count);

  const startAuto = () => {
    stopAuto();
    if (count > 1) timer.current = setInterval(() => setIdx((p) => (p + 1) % count), 5000);
  };
  const stopAuto = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  useEffect(() => {
    startAuto();
    return stopAuto;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return (
    <section className="section testimonial" id="testimoni">
      <div className="container">
        <div className="testi-slider" id="testiSlides">
          {count === 0 ? (
            <div className="testi-slide active">
              <div className="thumb">
                <span className="init">A</span>
              </div>
              <div>
                <div className="testi-quote-ic">&#8220;</div>
                <blockquote>Testimoni klien segera hadir.</blockquote>
              </div>
            </div>
          ) : (
            testimonials.map((t, i) => {
              const isGoogle = t.source === "google";
              return (
                <div className={`testi-slide${i === idx ? " active" : ""}`} key={t.id}>
                  <div className="thumb">
                    {t.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.photo} alt={t.client_name} />
                    ) : (
                      <span className="init">{initials(t.client_name)}</span>
                    )}
                  </div>
                  <div>
                    <div className="testi-meta">
                      <Stars rating={t.rating} />
                      {isGoogle ? (
                        <span className="testi-badge-google">
                          Ulasan <b>Google</b>
                        </span>
                      ) : null}
                    </div>
                    <div className="testi-quote-ic">&#8220;</div>
                    <blockquote>{t.quote || ""}</blockquote>
                    <div className="testi-person">
                      <h5>{t.client_name}</h5>
                      <p>
                        {t.role || ""}
                        {t.review_date ? ` · ${t.review_date}` : ""}
                      </p>
                      {isGoogle && t.source_url ? (
                        <a className="testi-source-link" href={t.source_url} target="_blank" rel="noopener">
                          Lihat di Google{" "}
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17 17 7M7 7h10v10" />
                          </svg>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {count > 0 ? (
          <div className="slide-group">
            <button
              className="slide-btn"
              aria-label="Sebelumnya"
              onClick={() => {
                stopAuto();
                go(idx - 1);
                startAuto();
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              className="slide-btn"
              aria-label="Berikutnya"
              onClick={() => {
                stopAuto();
                go(idx + 1);
                startAuto();
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
