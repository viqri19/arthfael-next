"use client";

import { useEffect, useRef, useState } from "react";

const NAV = [
  ["Beranda", "/"],
  ["Layanan", "/layanan.html"],
  ["Portofolio", "/portofolio.html"],
  ["Tentang", "/tentang.html"],
  ["Kontak", "/kontak.html"],
] as const;

/* ------------------------------------------------------------------ Header */
export function Header({
  active = "/",
  instagram,
  ctaLabel = "Mulai Proyek",
  ctaHref = "/kontak.html",
  ctaBlank = false,
}: {
  active?: string;
  instagram?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaBlank?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const ig = String(instagram || "").trim();

  return (
    <>
      <header className={`header${scrolled ? " scrolled" : ""}`} id="header">
        <div className="container nav">
          <a href="/" className="navbar__logo" aria-label="Arthfael beranda">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
          </a>
          <div className="navbar__options">
            <nav className="nav-desktop" aria-label="Navigasi utama">
              {NAV.map(([label, href]) => (
                <a key={href} href={href} className={href === active ? "active" : undefined}>
                  {label}
                </a>
              ))}
            </nav>
            <button className="menu-btn" id="menuBtn" aria-label="Buka menu" onClick={() => setOpen(true)}>
              <i></i>
              <i></i>
              <i></i>
            </button>
          </div>
        </div>
      </header>

      <div className={`offcanvas${open ? " open" : ""}`} id="offcanvas">
        <div className="offcanvas__top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
          <button className="offcanvas__close" id="offcanvasClose" aria-label="Tutup menu" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="offcanvas__links">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="offcanvas__bottom">
          <a
            href={ctaHref}
            className="btn btn--primary"
            onClick={() => setOpen(false)}
            {...(ctaBlank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {ctaLabel}
          </a>
          <div className="offcanvas__social" id="ocSocial">
            {ig ? (
              <a href={ig} target="_blank" rel="noopener">
                Instagram
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------- SimplePreloader */
/** Preloader ringkas (spinner) — dipakai halaman dalam seperti Portofolio. */
export function SimplePreloader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const pre = document.getElementById("preloader");
    if (!pre) return;
    let hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      pre.classList.add("done");
      setTimeout(() => {
        pre.style.display = "none";
      }, 700);
    };
    const onLoad = () => setTimeout(hide, 500);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    const safe = setTimeout(hide, 2600);
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(safe);
    };
  }, []);
  if (gone) return null;
  return (
    <div id="preloader">
      <div className="loader-ring"></div>
    </div>
  );
}

/* ---------------------------------------------------------------- Preloader */
export function Preloader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const pre = document.getElementById("preloader");
    if (!pre) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("arthfael_intro") === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      // Jangan hapus node manual (pre.remove()) — React juga akan meng-unmount
      // node ini saat setGone(true), sehingga removeChild gagal ("node is not a
      // child of this node") dan memicu layar "This page couldn't load" saat refresh.
      // Cukup sembunyikan; biarkan React yang membersihkan DOM-nya.
      pre.style.display = "none";
      setGone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minMs = reduced ? 350 : 950;
    const start = Date.now();
    let hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      try {
        sessionStorage.setItem("arthfael_intro", "1");
      } catch {
        /* ignore */
      }
      pre.classList.add("done");
      document.body.style.overflow = "";
      setTimeout(() => {
        pre.style.display = "none";
      }, 700);
    };
    const onLoad = () => setTimeout(hide, Math.max(0, minMs - (Date.now() - start)));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    const safe = setTimeout(hide, 3200);
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(safe);
    };
  }, []);
  if (gone) return null;
  return (
    <div id="preloader">
      <div className="pl-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pl-logo" src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
        <div className="pl-bar">
          <span></span>
        </div>
        <div className="pl-label">Memuat</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Cursor */
export function Cursor() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(hover:none)").matches || window.innerWidth < 992) return;
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let ox = mx;
    let oy = my;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      i.style.transform = `translate(${mx}px,${my}px)`;
      document.body.classList.add("cursor-on");
    };
    window.addEventListener("mousemove", onMove);
    const loop = () => {
      ox += (mx - ox) * 0.16;
      oy += (my - oy) * 0.16;
      o.style.transform = `translate(${ox}px,${oy}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const enter = () => o.classList.add("hover");
    const leave = () => o.classList.remove("hover");
    const hoverEls = document.querySelectorAll("a,button,.pf,.member,.offer__single,.slide-btn");
    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
    const dragEls = document.querySelectorAll(".portfolio__grid,.testi-slider");
    const dragIn = () => o.classList.add("drag");
    const dragOut = () => o.classList.remove("drag");
    dragEls.forEach((el) => {
      el.addEventListener("mouseenter", dragIn);
      el.addEventListener("mouseleave", dragOut);
    });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div className="mouseCursor cursor-outer" id="cursorOuter" ref={outer}></div>
      <div className="mouseCursor cursor-inner" id="cursorInner" ref={inner}>
        <span>Drag</span>
      </div>
    </>
  );
}

/* ----------------------------------------------------------------- BackToTop */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`to-top${show ? " show" : ""}`}
      id="toTop"
      aria-label="Ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
