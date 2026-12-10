import type { Row } from "@/lib/types";

/** Footer ringkas — versi halaman dalam (bukan Beranda). */
export function SimpleFooter({ settings }: { settings: Record<string, string> }) {
  const s = settings;
  const num = String(s.whatsapp || "").replace(/[^0-9]/g, "");
  const waHref = num
    ? `https://wa.me/${num}?text=${encodeURIComponent("Halo Arthfael, saya ingin berkonsultasi.")}`
    : "/kontak.html";
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
            </a>
            <p>{s.footer_tagline || "Studio kreatif dan solusi digital dari Ciwidey, Bandung."}</p>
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
        <div className="footer-bottom">© {new Date().getFullYear()} ARTHFAEL.ID</div>
      </div>
    </footer>
  );
}

export type { Row };
