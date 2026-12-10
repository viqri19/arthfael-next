export function Footer({ settings }: { settings: Record<string, string> }) {
  const s = settings;
  const email = s.email || "";
  const phone = s.phone || "";
  const phoneHref = phone ? "tel:" + phone.replace(/[^0-9+]/g, "") : "#";
  const emailHref = email ? "mailto:" + email : "#";
  const year = new Date().getFullYear();

  const marqueeItems = [0, 1, 2, 3].map((i) => {
    const swap = i % 2 === 1;
    return (
      <div className="item" key={i}>
        <a href="#kontak">
          <span className={swap ? "out" : undefined}>mari bicara</span>{" "}
          <span className={swap ? undefined : "out"}>about us</span>
        </a>
        <span className="arw">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 7l10 10M7 17V7h10" />
          </svg>
        </span>
      </div>
    );
  });

  return (
    <>
      <div className="footer-marquee" aria-hidden="true">
        <div className="track">{marqueeItems}</div>
      </div>

      <footer className="footer">
        <div className="glow"></div>
        <div className="container">
          <div className="row">
            <div>
              <a href="#home" className="brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/logo-landscape-light.webp" alt="ARTHFAEL.ID" />
              </a>
              <p className="about">{s.company_name || "PT Arthfael Creative Media"}</p>
              <p className="about" style={{ marginTop: -10 }}>
                {s.footer_tagline || "Karya visual dan solusi digital untuk brand dan institusi."}
              </p>
              <div className="contact-line">
                <a href={emailHref}>{email}</a>
                <a href={phoneHref}>{phone}</a>
              </div>
            </div>
            <div>
              <h4>Jelajahi</h4>
              <ul>
                <li>
                  <a href="/layanan.html">Layanan</a>
                </li>
                <li>
                  <a href="/portofolio.html">Portofolio</a>
                </li>
                <li>
                  <a href="/tentang.html">Tentang</a>
                </li>
                <li>
                  <a href="/kontak.html">Kontak</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Layanan</h4>
              <ul>
                <li>
                  <a href="/layanan.html">Visual Art</a>
                </li>
                <li>
                  <a href="/layanan.html">Konten Kreator</a>
                </li>
                <li>
                  <a href="/layanan.html">Visual Ads</a>
                </li>
                <li>
                  <a href="/layanan.html">IT Solution</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {year} {s.footer_copyright || "PT Arthfael Creative Media. Seluruh hak cipta dilindungi."}
            </span>
            <span>{s.site_name || "ARTHFAEL.ID"}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
