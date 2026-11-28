"use client";

import { useState } from "react";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";

const floors = [
  { id: "lower", name: "Lower Ground", schematic: "Lower Ground" },
  { id: "ground", name: "Ground Floor", schematic: "Ground Floor" },
  { id: "first", name: "1st Floor", schematic: "Level 1", mark: ["1", "st"] },
  { id: "second", name: "2nd Floor", schematic: "Level 2", mark: ["2", "nd"] },
];

const highlights = [
  ["/assets/floor-food-icon.svg", "Food Court"],
  ["/assets/floor-gaming-icon.svg", "Gaming Zone"],
  ["/assets/floor-dining-icon.svg", "Family Dining"],
];

export default function FloorPlanPage() {
  const [floor, setFloor] = useState("second");
  const [interest, setInterest] = useState("office");
  const active = floors.find((item) => item.id === floor) || floors[3];

  function requestAvailability(value) {
    setInterest(value);
    document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <PageHero
        plain
        statsWide
        eyebrow={<>Floor Plans <img src="/assets/dot.svg" alt="" width="10" height="10" /> Layouts</>}
        title={<>Explore Shops<br />&amp; Office Layouts</>}
        stats={
          <>
            <div className="stat"><img src="/assets/floor-units.svg" alt="" width="50" height="50" /><span>278 Units Available</span></div>
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <div className="stat"><img src="/assets/floor-frontage.svg" alt="" width="50" height="50" /><span>180 Ft. Mall Road Frontage</span></div>
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <div className="stat"><img src="/assets/floor-ceiling.svg" alt="" width="50" height="50" /><span>14 Ft Clear Ceiling Height</span></div>
            <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
            <div className="stat"><img src="/assets/floor-secure.svg" alt="" width="50" height="50" /><span>24/7 Secure Environment</span></div>
          </>
        }
      >
        <p className="lede">Review unit types, floor-wise layouts, and commercial spaces designed for visibility, functionality, and long-term capital value.</p>
      </PageHero>
      <main>
        <section className="section">
          <div className="wrap floor-stack">
            <div className="floor-head">
              <p className="eyebrow">Architectural Layout</p>
              <h2 className="display">Explore Every Floor</h2>
              <p className="lede">Discover the spaces, facilities and experiences across every level</p>
            </div>
            <div className="floor-tabs" role="tablist" aria-label="Floors">
              {floors.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={floor === item.id}
                  onClick={() => setFloor(item.id)}
                >
                  {item.mark ? <>{item.mark[0]}<sup>{item.mark[1]}</sup> Floor</> : item.name}
                </button>
              ))}
            </div>
            <div className="floor-stage">
              <div className="floor-schematic">
                <p><img src="/assets/dot.svg" alt="" width="6" height="6" /> {active.schematic} Architectural Schematic</p>
                <img className="floor-plan-art" src="/assets/floor-schematic.jpg" alt={`${active.schematic} architectural schematic`} width="1400" height="1000" />
                <p className="is-end"><img src="/assets/dot.svg" alt="" width="6" height="6" /> Zone Legend</p>
              </div>
              <article className="floor-detail">
                <div>
                  <p className="floor-kicker">{active.mark ? <>{active.mark[0]}<sup>{active.mark[1]}</sup> Floor</> : active.name}</p>
                  <h3>{floor === "second" ? "Food Court & Gaming Zone" : active.name}</h3>
                  <p>
                    {floor === "second"
                      ? "A dedicated dining & entertainment level at Cantt Icon, designed to bring steady footfall to the project."
                      : "Discover the spaces, facilities and experiences across every level."}
                  </p>
                </div>
                <img className="floor-photo" src="/assets/floor-food.jpg" alt="Food court and gaming zone at Cantt Icon" width="1600" height="900" />
                {floor === "second" ? (
                  <div className="floor-highlights">
                    <h4>Key Highlights</h4>
                    <ul>
                      {highlights.map(([icon, label]) => (
                        <li key={label}><img src={icon} alt="" width="16" height="16" />{label}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <a className="btn" href="/assets/floor-level2-plan.jpg" download>
                  Download {active.mark ? `${active.mark[0]}${active.mark[1]} Floor` : active.name} Plan <img src="/assets/icon-download.svg" alt="" width="12" height="12" />
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="section floor-prospects">
          <div className="wrap">
            <div className="floor-head is-center">
              <p className="eyebrow">Business Prospects</p>
              <h2 className="display">Premium Retail &amp; Corporate Spaces</h2>
              <p className="lede">Discover the spaces, facilities and experiences across every level</p>
            </div>
            <div className="floor-grid">
              <article className="floor-card">
                <div className="space-photo">
                  <img className="cover is-office" src="/assets/floor-offices.jpg" alt="High-speed lifts at Cantt Icon" />
                  <span className="pill">Lower ground to 2nd Floor</span>
                </div>
                <div className="space-body">
                  <div>
                    <h3>Corporate Offices</h3>
                    <p className="intro">Spaces thoughtfully planned to meet diverse business and professional requirements</p>
                  </div>
                  <button className="btn" type="button" onClick={() => requestAvailability("office")}>Request Availability</button>
                </div>
              </article>
              <article className="floor-card">
                <div className="space-photo">
                  <img className="cover" src="/assets/floor-shops.jpg" alt="Cantt Icon grand reception" />
                  <span className="pill">3rd Floor &amp; Above</span>
                </div>
                <div className="space-body">
                  <div>
                    <h3>Commercial Shops</h3>
                    <p className="intro">Retail spaces designed to support a wide range of commercial activities and business ventures</p>
                  </div>
                  <button className="btn" type="button" onClick={() => requestAvailability("shop")}>Request Availability</button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="floor-metrics" aria-label="Project facts">
          <div className="stat"><img src="/assets/floor-units.svg" alt="" width="50" height="50" /><span>278 Units Available</span></div>
          <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="50" />
          <div className="stat"><img src="/assets/overview-handover.svg" alt="" width="50" height="50" /><span>42 Months Handover</span></div>
          <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="50" />
          <div className="stat"><img src="/assets/icon-location.svg" alt="" width="50" height="50" /><span>Peshawar Cantt</span></div>
          <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="50" />
          <div className="stat"><img src="/assets/floor-secure.svg" alt="" width="50" height="50" /><span>24/7 Secure</span></div>
        </section>

        <section className="section" id="visit">
          <div className="wrap">
            <VisitForm variant="floor" interest={interest} onInterest={setInterest} />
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
