import { SubTitle, Star, ArrowUp } from "../site/shared";
import { renderAccent } from "@/lib/format";
import type { Row } from "@/lib/types";

export function Offer({ settings, services }: { settings: Record<string, string>; services: Row[] }) {
  return (
    <section className="section offer" id="layanan">
      <div className="container">
        <div className="row">
          <div className="offer__content">
            <SubTitle>{settings.home_offer_eyebrow || "Apa Yang Kami Tawarkan"}</SubTitle>
            <h2 className="title-anim fade-top">{renderAccent(settings.home_offer_title || "Memberi Ide Besar untuk Bisnis Anda")}</h2>
            <p className="fade-top">
              Dari karya visual hingga sistem digital — kami menangani kebutuhan kreatif dan teknologi dalam satu tim yang terpadu.
            </p>
            <div className="fade-top" style={{ marginTop: 26 }}>
              <a href="/layanan.html" className="btn btn--secondary">
                Semua Layanan{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="offer__cta" id="offerList">
            {services.map((s, i) => (
              <div className="offer__single fade-top" key={s.id}>
                <span className="num">
                  {String(i + 1).padStart(2, "0")} <ArrowUp />
                </span>
                <h2>
                  <span>{s.title}</span>
                  <span className="up">
                    <ArrowUp />
                  </span>
                </h2>
                <div className="desc">{s.description || ""}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="offer__star">
        <Star />
      </div>
    </section>
  );
}
