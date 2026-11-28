"use client";

import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";
import SectionHead from "@/components/ui/SectionHead";
import { ExploreCta } from "@/components/ui/CtaBand";

const overview = [
  ["overview-units.svg", "Portfolio Composition", "Unit Types", "Shops, Offices & Food Courts", "High-footfall corporate floors"],
  ["overview-payment.svg", "Financial Milestone", "Payment Structure", "25% down payment, 42 installments, 10% on possession", "Evenly balanced cash outflows"],
  ["overview-handover.svg", "Project Status", "Handover Roadmap", "Under construction, expected handover in 42 months", "Scheduled delivery timeline"],
];

const plans = [
  { floor: "Lower Ground", type: "Commercial", space: "Commercial Space", price: "150,000", image: "/assets/pricing/lower-ground.jpg", alt: "Grand reception at Cantt Icon" },
  { floor: "Ground Floor", type: "Commercial", space: "Commercial Space", price: "200,000", image: "/assets/pricing/ground.jpg", alt: "High-speed lifts at Cantt Icon" },
  { floor: "1st Floor", type: "Commercial", space: "Commercial Space", price: "120,000", image: "/assets/pricing/first.jpg", alt: "Community hall at Cantt Icon" },
  { floor: "2nd Floor", type: "Food Courts", space: "Commercial Space", price: "100,000", image: "/assets/pricing/first.jpg", alt: "Community hall prepared for the food court" },
];

const faqs = [
  ["What unit types are available?", "Cantt Icon features high-visibility street-level retail showrooms, second-tier commercial spaces, and customized executive office suites across levels 03 through 08 designed for international corporates and law firms."],
  ["How many total units are available?", "The development holds 278 premium units, split across lower-level flagship retail showrooms and corporate suites on the upper floors."],
  ["When is the expected possession handover?", "Possession is scheduled within 42 months, after structural completion, comprehensive MEP testing, and occupancy clearances."],
  ["Can I visit the site before booking?", "Yes. Use the form below to book a site visit at the sales office, 28 The Mall, Peshawar Cantt, before you reserve a unit."],
];

export default function PaymentPage() {
  const [type, setType] = useState("All Types");
  const [floor, setFloor] = useState("All Floors");
  const [openFaq, setOpenFaq] = useState(0);
  const visible = plans.filter((plan) => (type === "All Types" || plan.type === type) && (floor === "All Floors" || plan.floor === floor));

  return (
    <>
      <PageHero
        image="/assets/payment-hero.webp"
        eyebrow="Payment Plan"
        title={<>Flexible Payment <span>Options</span> for Shops &amp; Offices</>}
        media={
          <aside className="plan-card">
            <p><img src="/assets/check-light.svg" alt="" width="16" height="16" /> Cantonment Approved</p>
            <strong>42 Months</strong>
            <span>Construction-linked milestone disbursement schedule backed by institutional corporate oversight.</span>
            <i />
            <em>Phase 01 Active</em>
          </aside>
        }
      >
        <p className="lede">Own a premier commercial space at Cantt Icon – Corporate Square with a structured installment plan designed for executive ease, predictable capitalization, and total investor confidence.</p>
      </PageHero>
      <main>
        <section className="section">
          <div className="wrap">
            <SectionHead
              className="block-head overview-intro"
              eyebrow="Payment Overview"
              title="Simple, Clear, Predictable"
              lede="An institutional-grade investment framework engineered for effortless enterprise planning and reliable asset possession."
            />
            <div className="overview-grid">
              {overview.map(([icon, label, title, body, note]) => (
                <article className="overview-card" key={title}>
                  <img src={`/assets/${icon}`} alt="" width="28" height="28" />
                  <p className="stat-label">{label}</p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <footer>
                    <span>{note}</span>
                    <img src="/assets/overview-handover.svg" alt="" width="18" height="18" />
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="pricing-head">
              <SectionHead
                className="block-head"
                title="Pricing Plan"
                lede="Explore our floor-wise pricing for Commercial Spaces & Food Court"
              />
              <a className="btn" href="/brochure/Cantt%20Icon%20Price%20List%20final.pdf" download="Cantt Icon Price List final.pdf">
                <img src="/assets/icon-download.svg" alt="" width="18" height="18" /> Download Pricing Pdf
              </a>
            </div>
            <div className="pricing-filters">
              <label>
                Space Type
                <select value={type} onChange={(event) => setType(event.target.value)}>
                  <option>All Types</option>
                  <option>Commercial</option>
                  <option>Food Courts</option>
                </select>
              </label>
              <label>
                Floor
                <select value={floor} onChange={(event) => setFloor(event.target.value)}>
                  <option>All Floors</option>
                  {plans.map((plan) => <option key={plan.floor}>{plan.floor}</option>)}
                </select>
              </label>
            </div>
            <div className="pricing-grid">
              {visible.map((plan) => (
                <article className="price-card" key={plan.floor}>
                  <div className="price-photo">
                    <img src={plan.image} alt={plan.alt} />
                    <span>{plan.type}</span>
                  </div>
                  <h3>{plan.floor}</h3>
                  <p>{plan.space}</p>
                  <strong>PKR {plan.price} <small>/ Per Sq Ft</small></strong>
                </article>
              ))}
            </div>
            {visible.length === 0 ? <p className="lede">No spaces match these filters.</p> : null}
          </div>
        </section>
        <section className="pricing-stats" aria-label="Payment summary">
          <p><strong>25%</strong> <span>Down Payment</span></p>
          <p><strong>42</strong> <span>Total Installments</span></p>
          <p><strong>10%</strong> <span>Secure Possession</span></p>
        </section>
        <section className="section">
          <div className="wrap">
            <SectionHead eyebrow="Clarity & Governance" title="Frequently Asked Questions" />
            <div className="faq-list">
              {faqs.map(([question, answer], index) => {
                const open = openFaq === index;
                return (
                  <article className={open ? "faq-item is-open" : "faq-item"} key={question}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : index)}>
                      {question}
                      <span aria-hidden="true">{open ? "–" : "+"}</span>
                    </button>
                    {open ? <p>{answer}</p> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap"><VisitForm /></div>
        </section>
        <ExploreCta />
      </main>
      <SiteFooter />
    </>
  );
}
