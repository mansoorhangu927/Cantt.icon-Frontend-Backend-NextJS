import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteMap from "@/components/location/SiteMap";

const cards = [
  ["Circulation", "High Speed Elevators", "Fast, convenient vertical movement across the development with synchronized destination dispatch logic.", "/assets/amenity-1.svg"],
  ["Retail Flow", "Escalators", "Smooth access between retail and commercial levels, maximizing customer transition across shopping tiers..", "/assets/amenity-2.svg"],
  ["Signature Feature", "Capsule Lift", "A premium, modern lift experience offering panoramic atrium viewpoints for executive visitors and patrons.", "/assets/amenity-3.svg"],
  ["Protection", "24/7 Security", "Continuous security presence ensuring an ironclad, tranquil business environment day and night.", "/assets/amenity-4.svg"],
  ["Surveillance", "CCTV Surveillance", "Comprehensive monitoring across public corridors, parking tiers, and perimeter commercial portals.", "/assets/amenity-5.svg"],
  ["Continuity", "Backup Power", "Reliable zero-lag backup power to support uninterrupted banking, transactions, and office workstations.", "/assets/amenity-6.svg"],
  ["Commerce", "Premium Retail", "High-visibility commercial spaces designed for prominent brand flagships, luxury jewelers, and dining.", "/assets/amenity-7.svg"],
  ["Workplace", "Corporate Offices", "State-of-the-art office suites accommodating legal firms, consulting practices, and corporate enterprises.", "/assets/amenity-8.svg"],
];

function Stat({ icon, label, value }) {
  return (
    <div className="stat">
      <img src={icon} alt="" width="50" height="50" />
      <span>
        <span className="stat-label">{label}</span>
        <br />
        {value}
      </span>
    </div>
  );
}

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        plain
        eyebrow="About the Developer"
        title={<>Designed For<br /><span>Modern Business</span></>}
        media={<img className="hero-side" src="/assets/amenities-hero.webp" alt="Cantt Icon commercial interior" />}
        stats={
          <>
            <Stat icon="/assets/amenity-power.svg" label="24/7 Power" value="Generator grid" />
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <Stat icon="/assets/amenity-safety.svg" label="Dual Safety" value="NFPA Certified" />
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <Stat icon="/assets/amenity-time.svg" label="42 Months" value="Handover Timeline" />
          </>
        }
      >
        <p className="lede">Premium infrastructure, secure surroundings, and thoughtful amenities engineered specifically for high-volume retail ventures, prestigious corporate headquarters, and forward-looking institutional investors.</p>
      </PageHero>
      <main>
        <section className="section">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Infrastructure Standards</p>
              <h2 className="display">Engineered for Flawless Operations</h2>
              <p className="lede">Every detail is planned to support a secure, comfortable, and professional business environment.</p>
            </div>
            <div className="amenity-grid">
              {cards.map(([label, title, body, icon]) => (
                <article className="compliance" key={title}>
                  <img src={icon} alt="" width="60" height="60" />
                  <p className="stat-label">{label}</p>
                  <h3>{title}</h3>
                  <p className="lede">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section" id="location">
          <div className="wrap">
            <div className="location-head">
              <div>
                <p className="eyebrow">Location</p>
                <h2 className="display">At the City&apos;s Commercial Centre</h2>
                <p className="lede">Located on The Mall Road, Cantt Icon Corporate  Square offers a prominent business address with  convenient access to Peshawar&apos;s key commercial and institutional districts</p>
              </div>
              <a className="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&query=28+The+Mall+Peshawar+Cantt" target="_blank" rel="noopener noreferrer">
                View Location on Google Maps <img src="/assets/icon-external.svg" alt="" width="14" height="14" />
              </a>
            </div>
            <SiteMap />
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="cta-band">
              <div>
                <p className="kicker">Institutional Stewardship</p>
                <h2 className="display">Experience the <span>Abbasin</span> Standard</h2>
                <p>Book a site visit to explore Cantt Icon – Corporate Square and learn more about available shops, offices, and investment opportunities.</p>
              </div>
              <Link className="btn" href="/visit">
                Book a Site Visit <img src="/assets/arrow-sm.svg" alt="" width="12" height="12" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
