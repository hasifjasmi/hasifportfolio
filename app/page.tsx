import { ArrowUpRight, Building2, MapPin, Phone, UserRound } from "lucide-react";

const phoneNumber = "01139313123";

export default function Home() {
  return (
    <main className="card-page">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <article
        className="business-card"
        aria-label="Digital business card for Jasmi Apindi bin Shamsuri"
      >
        <div className="card-grid" aria-hidden="true" />
        <div className="magenta-panel" aria-hidden="true" />
        <div className="black-corner" aria-hidden="true" />
        <div className="white-slash slash-one" aria-hidden="true" />
        <div className="white-slash slash-two" aria-hidden="true" />

        <header className="brand-block">
          <div className="brand-mark" aria-hidden="true">
            <span>PP</span>
          </div>
          <div>
            <p className="brand-name">Perniagaan</p>
            <p className="brand-name brand-name-strong">Perimbun</p>
          </div>
        </header>

        <section className="identity-block">
          <h1>Jasmi Apindi</h1>
          <div className="title-line">
            <span />
            <p>Manager</p>
          </div>
        </section>

        <section className="details-block">
          <div className="detail-row">
            <UserRound aria-hidden="true" />
            <div>
              <p className="detail-label">Company</p>
              <p>Perniagaan Perimbun</p>
            </div>
          </div>

          <div className="detail-row">
            <Building2 aria-hidden="true" />
            <div>
              <p className="detail-label">Registration No.</p>
              <p>200303102545 (001426711-T)</p>
            </div>
          </div>

          <div className="detail-row address-row">
            <MapPin aria-hidden="true" />
            <div>
              <p className="detail-label">Address</p>
              <address>
                10, Jalan Desa Permai 3, Taman Desa Permai,
                <br className="desktop-break" />
                Bandar Sungai Long, 43000 Kajang, Selangor
              </address>
            </div>
          </div>
        </section>

        <a
          className="call-button"
          href={`tel:${phoneNumber}`}
          aria-label={`Call Jasmi at ${phoneNumber}`}
        >
          <span className="call-icon">
            <Phone aria-hidden="true" />
          </span>
          <span>
            <small>Call me directly</small>
            <strong>011 3931 3123</strong>
          </span>
          <span className="call-arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </a>

        <p className="registration-stamp">
          EST. 2003 <span>•</span> KAJANG
        </p>
      </article>

      <p className="tap-hint">
        <Phone aria-hidden="true" /> Tap the number to call
      </p>
    </main>
  );
}
