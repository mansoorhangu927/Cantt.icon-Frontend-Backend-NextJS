import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";

const strengths = [
  ["01 / Foundation", "Established Heritage", "More than three decades of operating experience since the first Toyota dealership in 1991.", "3+ Decades"],
  ["02 / Robustness", "Diversified Stability", "Operations across automotive and real estate support long-term resilience.", "Cross-sector Balance"],
  ["03 / Governance", "Regional Expertise", "Deep relationships and market knowledge across Khyber Pakhtunkhwa.", "Cantt by Law Compliant"],
  ["04 / Ownership", "Family Leadership", "Long-term, values-led decision-making under the Abbasin family.", "Direct Principal Access"],
  ["05 / Execution", "Proven Real Estate", "Uhad Tower is a completed and handed-over mixed-use development.", "Full cycle control"],
  ["06 / Relationship", "Customer First Approach", "Quality, integrity, and customer satisfaction remain central to the group’s approach.", "Milestone Schedules"],
];

const delivery = [
  ["Corporate Offices", "Multi-tenant business hubs"],
  ["Residential Suites", "Fully handed over apartments"],
  ["Completed & Handover", "Outstanding handovers"],
  ["Commercial Retail", "Expansive open-area shops."],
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
          <div className="wrap project">
            <div className="project-visual about-portrait">
              <img src="/assets/about-portrait.webp" alt="Abbasin Enterprises" />
            </div>
            <div className="project-copy">
              <p className="eyebrow">The Developer</p>
              <h2 className="display">A Legacy built on Trust &amp; Delivery</h2>
              <p className="lede">Abbasin Enterprises is a diversified business group with interests in automotive and real estate. Rooted in Khyber Pakhtunkhwa and led by the Abbasin family, the group has grown from its automotive heritage into a multi-sector enterprise and a trusted name in Pakistan’s business landscape.</p>
              <p className="lede">For more than three decades, Abbasin Enterprises has grown through a commitment to genuine quality, ethical dealing, and respect for every customer, partner, and colleague.</p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Why Abbasin Enterprises?</p>
              <h2 className="display">The Strength Behind Cantt Icon</h2>
            </div>
            <div className="strength-grid">
              {strengths.map(([index, title, body, note]) => (
                <article className="compliance" key={title}>
                  <div>
                    <p className="stat-label">{index}</p>
                    <h3>{title}</h3>
                    <p className="lede">{body}</p>
                  </div>
                  <p className="stat-label">{note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Proven Delivery</p>
            <h2 className="display">Uhad Tower: A Completed Landmark</h2>
            <p className="lede tower-copy">Uhad Tower is a landmark mixed-use development on Main Jamrud Road, combining retail, corporate offices, residential apartments, and dedicated basement parking within one structure.</p>
            <div className="delivery">
              <figure className="tower">
                <img className="tower-photo" src="/assets/uhad-tower.webp" alt="Uhad Tower on Main Jamrud Road" />
                <div className="tower-fade" />
                <figcaption className="tower-caption">
                  <p><img src="/assets/check-light.svg" alt="" width="16" height="16" />100% Handed Over &amp; Occupied Since 2021</p>
                  <p className="stat-label">Delievered Milestone</p>
                  <h3>Uhad Tower – Main Jamrud Road</h3>
                </figcaption>
              </figure>
              <div className="delivery-grid">
                {delivery.map(([title, body]) => (
                  <article className="compliance" key={title}>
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
      </main>
      <SiteFooter />
    </>
  );
}
