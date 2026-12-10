import { SubTitle, Star } from "../site/shared";
import { renderAccent } from "@/lib/format";

export function About({ settings }: { settings: Record<string, string> }) {
  const s = settings;
  const img1 = s.about_image || "/assets/img/hero.webp";
  const img2 = s.about_image_2 || "";
  return (
    <section className="section agency" id="tentang">
      <div className="container">
        <div className="row">
          <div className="agency__thumb">
            <div className="t one fade-left">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  id="aboutImg"
                  src={img1}
                  alt="ARTHFAEL.ID"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }}
                />
              </div>
            </div>
            <div className="t two fade-right">
              <div className="ph">
                {img2 ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={img2}
                    alt="ARTHFAEL.ID"
                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }}
                  />
                ) : (
                  <svg id="aboutIcon2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                )}
              </div>
            </div>
            <div className="dot">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="4" cy="4" r="1.6" />
                <circle cx="12" cy="4" r="1.6" />
                <circle cx="20" cy="4" r="1.6" />
                <circle cx="4" cy="12" r="1.6" />
                <circle cx="12" cy="12" r="1.6" />
                <circle cx="20" cy="12" r="1.6" />
                <circle cx="4" cy="20" r="1.6" />
                <circle cx="12" cy="20" r="1.6" />
                <circle cx="20" cy="20" r="1.6" />
              </svg>
            </div>
          </div>
          <div className="agency__content">
            <SubTitle>{s.home_about_eyebrow || "Selamat Datang"}</SubTitle>
            <h2 className="title-anim fade-top">{renderAccent(s.home_about_title || "Studio Kreatif & Teknologi dari Ciwidey")}</h2>
            <div className="paragraph fade-top">
              <p>{s.about || ""}</p>
            </div>
            <div className="pillars fade-top">
              <div className="pillar">
                <h4>Visi</h4>
                <p>{s.vision || ""}</p>
              </div>
              <div className="pillar">
                <h4>Misi</h4>
                <p>{s.mission || ""}</p>
              </div>
            </div>
            <div className="fade-top">
              <a href="#layanan" className="btn btn--secondary">
                Kenali Kami{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="agency__star">
        <Star />
      </div>
    </section>
  );
}
