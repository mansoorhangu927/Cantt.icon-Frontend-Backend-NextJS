import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteMap, { MAP_URL } from "@/components/location/SiteMap";

const cards = [
  ["High-Speed Elevators, Capsule Lift & Escalators", "Provides quick and convenient access between floors.", "/assets/amenity-1.svg"],
  ["24/7 Security & On-Site Guard Room", "Security personnel help maintain a secure environment around the clock.", "/assets/amenity-4.svg"],
  ["CCTV Surveillance", "Continuous monitoring helps enhance building security.", "/assets/amenity-5.svg"],
  ["Backup Power Supply", "Helps maintain essential operations during power outages.", "/assets/amenity-6.svg"],
  ["Dedicated Feeder Line", "Supports a more reliable electricity supply to the building.", "/assets/amenity-feeder.svg"],
  ["Fire Safety Systems", "Modern fire safety provisions help protect the building and its occupants.", "/assets/amenity-fire.svg"],
  ["Emergency Response Systems", "Support preparedness for emergencies throughout the building.", "/assets/amenity-emergency.svg"],
  ["On-Site Parking", "Provides convenient parking for visitors.", "/assets/amenity-parking.svg"],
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
        eyebrow="The Cantt Icon Experience"
        title={<>More Than Just a<br /><span>Business Address</span></>}
        media={<img className="hero-side" src="/assets/amenities-lifts.jpg" alt="High-speed lifts at Cantt Icon" />}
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
        <p className="lede">A thoughtfully planned commercial environment, complemented by modern facilities that support the everyday needs of businesses and visitors.</p>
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
              {cards.map(([title, body, icon]) => (
                <article className="compliance" key={title}>
                  <img src={icon} alt="" width="24" height="24" />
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
              <p className="eyebrow">Location</p>
              <h2 className="display">At the City&apos;s Commercial Centre</h2>
              <div className="location-row">
                <p className="lede">Located on The Mall Road, Cantt Icon Corporate Square offers a prominent business address with convenient access to Peshawar&apos;s key commercial and institutional districts</p>
                <a className="btn btn-ghost" href={MAP_URL} target="_blank" rel="noopener noreferrer">
                  View Location on Google Maps <img src="/assets/icon-external.svg" alt="" width="14" height="14" />
                </a>
              </div>
            </div>
            <SiteMap />
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="cta-band cta-center">
              <div>
                <p className="kicker"><img src="/assets/dot.svg" alt="" width="10" height="10" /> Invest with Certainty</p>
                <h2 className="display">Ready to Explore Your Commercial Opportunity?</h2>
                <p>Schedule an on-site walkthrough with our sales team to review floor layouts and reserve your preferred space.</p>
              </div>
              <div className="cta-actions">
                <Link className="btn" href="/visit">
                  Book a Site Visit <img src="/assets/arrow-sm.svg" alt="" width="12" height="12" />
                </Link>
                <a className="btn btn-line" href="tel:03000999981">
                  <img src="/assets/footer-call.svg" alt="" width="16" height="16" /> Call: 0300-0999981
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
