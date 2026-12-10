"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ICONS } from "@/lib/icons";
import { rescan } from "@/lib/motion";
import type { Row } from "@/lib/types";

function ProjectCard({ p }: { p: Row }) {
  const featured = Number(p.featured) === 1;
  const icon =
    p.category === "Aplikasi" ? "code" : p.category === "Konten" ? "camera" : p.category === "Visual" ? "palette" : "megaphone";
  let host = "";
  if (p.image) {
    try {
      host = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : "";
    } catch {
      host = "";
    }
  }
  return (
    <a className="pf fade-top" href={`/proyek.html?id=${encodeURIComponent(p.id)}`}>
      {p.image ? (
        <div className="media media--browser">
          <div className="browser">
            <div className="browser__bar">
              <span className="bd bd1"></span>
              <span className="bd bd2"></span>
              <span className="bd bd3"></span>
              <span className="browser__url">{host || "preview"}</span>
            </div>
            <div className="browser__view">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.title} loading="lazy" />
            </div>
          </div>
        </div>
      ) : (
        <div className="media">
          <span className="ph" dangerouslySetInnerHTML={{ __html: ICONS[icon] }} />
        </div>
      )}
      <div className="overlay"></div>
      {featured ? <span className="badge">Unggulan</span> : null}
      <div className="content">
        <h4>{p.title}</h4>
        <span className="arr" dangerouslySetInnerHTML={{ __html: ICONS.up }} />
      </div>
    </a>
  );
}

export function Portfolio({ projects }: { projects: Row[] }) {
  const cats = useMemo(
    () => ["Semua", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    [projects]
  );
  const [cat, setCat] = useState("Semua");
  const gridRef = useRef<HTMLDivElement>(null);
  const list = cat === "Semua" ? projects : projects.filter((p) => p.category === cat);

  useEffect(() => {
    if (gridRef.current) rescan(gridRef.current);
  }, [cat]);

  return (
    <section className="section portfolio" id="portofolio">
      <div className="container">
        <div className="filters" id="filters">
          {cats.map((c) => (
            <button key={c} className={`filter-btn${c === cat ? " active" : ""}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="portfolio__grid" id="workGrid" ref={gridRef}>
          {list.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
          <div className="pf pf--alt fade-top">
            <div className="alt-in">
              <div className="dots">
                {Array.from({ length: 8 }).map((_, i) => (
                  <i key={i}></i>
                ))}
              </div>
              <h4>
                Punya Proyek
                <br />
                Serupa?
              </h4>
              <a href="/kontak.html" className="arr" dangerouslySetInnerHTML={{ __html: ICONS.up }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
