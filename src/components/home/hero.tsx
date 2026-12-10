"use client";

import { useState, type CSSProperties } from "react";
import { renderAccent } from "@/lib/format";

type Stats = { services: number; projects: number; clients: number };

export function Hero({ settings, stats }: { settings: Record<string, string>; stats: Stats }) {
  const [playing, setPlaying] = useState(false);

  const shape = settings.hero_image_shape || "circle";
  const radius = shape === "circle" ? "50%" : shape === "rounded" ? "24px" : "0px";
  const size = parseInt(settings.hero_image_size || "", 10);
  const fit = settings.hero_image_fit === "contain" ? "contain" : "cover";
  const heroStyle = {
    "--hero-radius": radius,
    ...(size > 0 ? { "--hero-size": `${size}px` } : {}),
    "--hero-fit": fit,
  } as CSSProperties;

  const videoSize = parseInt(settings.video_size || "", 10);
  const videoStyle = (videoSize > 0 ? { "--video-size": `${videoSize}px` } : {}) as CSSProperties;

  const email = settings.email || "";
  const phone = settings.phone || "";
  const phoneHref = phone ? "tel:" + phone.replace(/[^0-9+]/g, "") : "#";
  const emailHref = email ? "mailto:" + email : "#";
  const ig = String(settings.instagram || "").trim();

  const heroImg = settings.hero_image || "/assets/img/hero.webp";
  const poster = settings.video_poster || "/assets/img/company-profile.jpg";
  const videoId = settings.video_id || "1ipLcpKgLXs";

  const statRows = [
    { v: stats.services, l: "Bidang Layanan" },
    { v: stats.projects, l: "Karya Portofolio" },
    { v: stats.clients, l: "Klien & Mitra" },
  ].filter((r) => r.v > 0);

  return (
    <section className="banner" id="home">
      <div className="lines">
        <span className="line"></span>
        <span className="line"></span>
        <span className="line"></span>
        <span className="line"></span>
        <span className="line"></span>
      </div>
      <div className={`banner-thumb${fit === "contain" ? " is-contain" : ""}`} style={heroStyle}>
        <div className="ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="heroImg" src={heroImg} alt="ARTHFAEL.ID" />
        </div>
      </div>
      <div className="banner-star">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 0 2.6 8.4L23 11l-8.4 2.6L12 22l-2.6-8.4L1 11l8.4-2.6L12 0Z" />
        </svg>
      </div>

      <div className="container">
        <div className="banner__content">
          <h1 className="banner-title title-anim" id="heroTitle" data-hero data-hd="2">
            {renderAccent(settings.home_hero_line1 || "We are *creative*")}
            <br />
            <span className="banner-arrow">
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="square" strokeLinejoin="miter">
                <path d="M32 70 L70 32 M40 32 H70 V62" />
              </svg>
            </span>{" "}
            {settings.home_hero_line2 || "digital solution"}
          </h1>
        </div>
        <div className="banner__inner" data-hero data-hd="3">
          <p className="lead">{settings.hero_subtitle || ""}</p>
          <div className="banner__stats" id="heroStats">
            {statRows.map((r, i) => (
              <div className="stat" key={i}>
                <h5>
                  {r.v}
                  {"+"}
                </h5>
                <p>{r.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="banner-social-text left">
        <a href={emailHref}>{email}</a>
        <a href={phoneHref}>{phone}</a>
      </div>
      <div className="banner-social-text right" id="heroSocial">
        {ig ? (
          <a href={ig} target="_blank" rel="noopener">
            Instagram
          </a>
        ) : null}
      </div>

      <button
        className="banner-video"
        id="showreel"
        style={videoStyle}
        aria-label={playing ? "Video company profile sedang diputar" : "Putar video company profile"}
        onClick={() => setPlaying(true)}
      >
        <div className="vid">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title="Company Profile PT Arthfael Creative Media"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img id="videoPoster" src={poster} alt="Company Profile PT Arthfael Creative Media" loading="lazy" />
              <span className="play">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </>
          )}
        </div>
        <div className="cap">Company Profile — ARTHFAEL</div>
      </button>
    </section>
  );
}
