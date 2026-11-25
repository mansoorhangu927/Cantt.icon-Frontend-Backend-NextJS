"use client";

import { useState } from "react";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";

export default function FloorPlanPage() {
  const [plan, setPlan] = useState("shops");

  return (
    <>
      <PageHero
        plain
        statsWide
        eyebrow={<>Floor Plans <img src="/assets/dot.svg" alt="" width="10" height="10" /> Layouts</>}
        title={<>Explore Shops<br />&amp; Office Layouts<span>.</span></>}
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
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Master Plan</p>
              <h2 className="display">A Closer Look at the Floor Plans</h2>
              <p className="lede">Explore the floor plans, unit distribution, and  spatial arrangement across the building</p>
            </div>
            <div className="plan-switch" role="tablist">
              <button className="btn" type="button" aria-pressed={plan === "shops"} onClick={() => setPlan("shops")}>Commercial Shops (LG - 2nd)</button>
              <button className="btn" type="button" aria-pressed={plan === "offices"} onClick={() => setPlan("offices")}>Corporate Offices (3rd - 6th)</button>
            </div>
            <img
              className="floor"
              src="/assets/floor-master.webp"
              alt={plan === "shops" ? "Floor plan for commercial shops, lower ground to second floor" : "Floor plan for corporate offices, third to sixth floor"}
              width="1160"
              height="632"
            />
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
                <h2 className="display">Experience the <span>Abbasin</span> Standard<span>.</span></h2>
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
