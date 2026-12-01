"use client";

import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";
import SectionHead from "@/components/ui/SectionHead";
import { ExploreCta } from "@/components/ui/CtaBand";
import PricingPlanSection from "./PricingPlanSection";

const overview = [
  ["overview-units.svg", "Portfolio Composition", "Unit Types", "Shops, Offices & Food Courts", "High-footfall corporate floors"],
  ["overview-payment.svg", "Financial Milestone", "Payment Structure", "25% down payment, 42 installments, 10% on possession", "Evenly balanced cash outflows"],
  ["overview-handover.svg", "Project Status", "Handover Roadmap", "Under construction, expected handover in 42 months", "Scheduled delivery timeline"],
];

const faqs = [
  ["What unit types are available?", "Cantt Icon features high-visibility street-level retail showrooms, second-tier commercial spaces, and customized executive office suites across levels 03 through 08 designed for international corporates and law firms."],
  ["How many total units are available?", "The development holds 278 premium units, split across lower-level flagship retail showrooms and corporate suites on the upper floors."],
  ["When is the expected possession handover?", "Possession is scheduled within 42 months, after structural completion, comprehensive MEP testing, and occupancy clearances."],
  ["Can I visit the site before booking?", "Yes. Use the form below to book a site visit at the sales office, 28 The Mall, Peshawar Cantt, before you reserve a unit."],
];

export default function PaymentPage() {
  const [openFaq, setOpenFaq] = useState(0);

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
        <PricingPlanSection />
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
