import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";

const strengths = [
  ["/assets/strength-heritage.svg", "/assets/strength-trend.svg", "01 / Experience", "Established Heritage", "More than three decades of business experience, with roots dating back to the first Toyota dealership in 1991", "3+ Decades of Experience"],
  ["/assets/strength-leaf.svg", "/assets/strength-shield.svg", "02 / Diversification", "Diversified Business", "Experience across the automotive and real estate sectors, supporting a diverse business portfolio", "Cross-sector Experience"],
  ["/assets/strength-globe.svg", "/assets/strength-ring.svg", "03 / Regional Roots", "Regional Expertise", "Strong regional connections and an understanding of the business and property landscape across Khyber Pakhtunkhwa", "Rooted in Khyber Pakhtunkhwa"],
  ["/assets/strength-family.svg", "/assets/strength-shield.svg", "04 / Ownership", "Family Leadership", "Guided by generations of business experience and a shared commitment to growth", "Values-Led Leadership"],
  ["/assets/strength-tools.svg", "/assets/strength-ring.svg", "05 / Execution", "Proven Project Delivery", "The successful completion and handover of Uhad Tower reflects the company's experience in real estate development", "Uhad Tower Delivered"],
  ["/assets/strength-people.svg", "/assets/strength-trust.svg", "06 / Customer Commitment", "Customer-First Approach", "Quality, integrity, and customer satisfaction remain central to the company's approach to business.", "Built on Trust"],
];

const delivery = [
  ["/assets/strength-offices.svg", "Corporate Offices", "Multi-tenant business hubs"],
  ["/assets/strength-home.svg", "Residential Apartments", "Units successfully delivered to owners"],
  ["/assets/strength-complete.svg", "Project Completion", "Successfully completed and handed over"],
  ["/assets/strength-retail.svg", "Commercial Retail", "Expansive open-area shops."],
];

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>
        <span className="stat-label">{label}</span>
        <br />
        {value}
      </span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Developer"
        title={<>Developed by<br /><span>Abbasin</span> Enterprises</>}
        stats={
          <>
            <Stat label="Founded" value="1991 Flagship" />
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <Stat label="Credibility" value="100% on time" />
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <Stat label="Location" value="The Mall Road" />
          </>
        }
      >
        <p className="lede">More than three decades of trust, quality, and long-term value creation, now shaping Cantt Icon – Corporate Square in Peshawar Cantt.</p>
      </PageHero>
      <main>
        <section className="section">
          <div className="wrap legacy">
            <div className="legacy-mark">
              <img src="/assets/abbasin-logo.svg" alt="Abbasin Builders and Developers" />
            </div>
            <div className="legacy-copy">
              <p className="eyebrow">Abbasin Builders &amp; Developers</p>
                        <h2 className="display">A Legacy built on Trust<br />&amp; Delivery</h2>
              <p className="lede">Abbasin Builders &amp; Developers is a Khyber Pakhtunkhwa-based real estate development company with over three decades of industry experience. Its reputation is built on integrity, quality, and customer focus</p>
              <p className="lede">The company is committed to delivering well planned developments through quality construction and thoughtful planning, creating lasting value for its customers</p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Why Abbasin Builders &amp; Developers?</p>
              <h2 className="display">The Strength Behind Cantt Icon</h2>
            </div>
            <div className="strength-grid">
              {strengths.map(([icon, mark, index, title, body, note]) => (
                <article className="compliance strength-card" key={title}>
                  <div>
                    <img src={icon} alt="" width="28" height="28" />
                    <p className="stat-label">{index}</p>
                    <h3>{title}</h3>
                    <p className="lede">{body}</p>
                  </div>
                  <div className="strength-foot">
                    <p className="stat-label">{note}</p>
                    <img src={mark} alt="" width="18" height="18" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Proven Delivery</p>
            <h2 className="display">Uhad Tower: A Completed Landmark</h2>
            <p className="lede tower-copy">Located on Main Jamrud Road, Uhad Tower is a mixed-use development featuring commercial shops, corporate offices, residential apartments, and basement parking, bringing diverse spaces together within one development</p>
            <div className="delivery">
              <figure className="tower">
                <img className="tower-photo" src="/assets/uhad-tower.webp" alt="Uhad Tower on Main Jamrud Road" />
                <div className="tower-fade" />
                <p className="tower-badge"><img src="/assets/check-light.svg" alt="" width="16" height="16" />100% Handed Over &amp; Occupied Since 2021</p>
                <figcaption className="tower-caption">
                  <p className="stat-label">Delievered Milestone</p>
                  <h3>Uhad Tower – Main Jamrud Road</h3>
                </figcaption>
              </figure>
              <div className="delivery-grid">
                {delivery.map(([icon, title, body]) => (
                  <article className="compliance strength-card" key={title}>
                    <img src={icon} alt="" width="28" height="28" />
                    <h3>{title}</h3>
                    <p className="lede">{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="section-dark">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow gold">Our Direction</p>
              <h2 className="display">Vision &amp; Mission</h2>
              <p className="lede">The foundational compass guiding Abbasin Enterprises&apos; enduring commercial and corporate stewardship.</p>
            </div>
            <div className="card-grid">
              <article className="dark-card">
                <p className="kicker">Core Purpose</p>
                <h3 className="mission-title">Our Vision</h3>
                <p>To be a trusted, diversified business group that builds lasting value across industries in Khyber Pakhtunkhwa and beyond.</p>
                <p className="watermark">01</p>
              </article>
              <article className="dark-card">
                <p className="kicker">Active Commitment</p>
                <h3 className="mission-title">Our Mission</h3>
                <p>To lead, innovate, and serve with distinction delivering quality and trust in every sector we operate in.</p>
                <p className="watermark">02</p>
              </article>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap message">
            <h2>A Message from Our Chief Executive</h2>
            <p className="quote">“Trust, once earned, must be honoured every day.”</p>
            <p className="lede">For more than three decades, Abbasin Enterprises has grown through a commitment to genuine quality and service. As we build for the years ahead, we do so with ambition and humility strengthening our teams, expanding our portfolio, and contributing to the communities that have grown alongside us.</p>
            <p className="lede">— Mr. Arif Hameed Afridi<br />CEO Abbasin Enterprises<br />Office of the Group CEO, Peshawar</p>
          </div>
        </section>
        <section className="section" id="visit">
          <div className="wrap"><VisitForm /></div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="cta-band">
              <div>
                <p className="kicker"><img src="/assets/dot.svg" alt="" width="10" height="10" /> Institutional Stewardship</p>
                <h2 className="display">Experience the<br /><span>Abbasin Standard.</span></h2>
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
