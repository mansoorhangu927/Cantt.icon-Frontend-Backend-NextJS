"use client";

import { useRef, useState } from "react";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";
import SiteMap from "@/components/location/SiteMap";

export default function HomePage() {
  const [interest, setInterest] = useState("shop");
  const [plan, setPlan] = useState("shops");
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  function showToast(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 4000);
  }

  function requestAvailability(value) {
    setInterest(value);
    document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("fullName")?.focus();
  }

  return (
    <>
      <header className="hero" id="overview">
        <img className="hero-media" src="/assets/hero.webp" alt="" />
        <div className="hero-shade" />
        <div className="hero-fade" />
        <div className="hero-top" />
        <SiteNav />
        <div className="hero-copy">
          <p className="kicker">
            Under Construction <img src="/assets/dot.svg" alt="" width="10" height="10" /> Peshawar Cantt.
          </p>
          <h1>
            An Address That
            <br />
            <span>Speaks</span> for Your
            <br />
            Business
          </h1>
          <p className="lede">A prime business destination in Peshawar Cantt, bringing retail and corporate spaces together</p>
          <div className="cta-row">
            <a className="btn" href="#visit">
              Book a Site Visit <img src="/assets/arrow.svg" alt="" width="14" height="14" />
            </a>
            <a className="btn btn-ghost light" href="#overview" onClick={(event) => event.preventDefault()}>View Payment Plan</a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-icon"><img src="/assets/icon-units.svg" alt="" width="50" height="50" /></span>
            <span>278 Units Available</span>
          </div>
          <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
          <div className="stat">
            <span className="stat-icon"><img src="/assets/icon-handover.svg" alt="" width="37" height="37" /></span>
            <span>42 Months Guaranteed Handover</span>
          </div>
          <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
          <div className="stat">
            <span className="stat-icon"><img src="/assets/icon-location.svg" alt="" width="30" height="37" /></span>
            <span>Peshawar<br />Cantt</span>
          </div>
          <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height="123" />
          <div className="stat">
            <span className="stat-icon"><img src="/assets/icon-secure.svg" alt="" width="50" height="50" /></span>
            <span>24/7 Secure Environment</span>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="project">
          <div className="wrap project">
            <div className="project-copy">
              <p className="eyebrow">The Project</p>
              <h2 className="display">A prominent commercial address in Peshawar Cantt</h2>
              <p className="lede">Cantt Icon Corporate Square is a Ground + 6 floors commercial and corporate development located at 28th, The Mall Road, Peshawar Cantt.</p>
              <p className="lede">The project brings together commercial shops and corporate offices, offering businesses a prominent address in one of Peshawar&apos;s established locations, with modern facilities and convenient access.</p>
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => {
                  showToast("Brochure request noted. Our team will share the project brochure with you.");
                  document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <img src="/assets/icon-download.svg" alt="" width="24" height="24" />
                Request Project Brochure
              </button>
            </div>
            <div className="project-visual">
              <img src="/assets/logo.png" alt="Cantt Icon at The Mall, Peshawar Cantt" />
            </div>
          </div>
        </section>
{/* 
        <section className="section-dark" id="why">
          <div className="wrap">
            <div className="why-head center">
              <p className="eyebrow gold">Why Cantt Icon?</p>
              <h2 className="display">Strategically Located.<br />Designed for Business.</h2>
              <p className="lede">Five key features that define the Cantt Icon experience</p>
            </div>
            <div className="card-grid">
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-01.svg" alt="" width="37" height="32" /></div>
                <h3>Prime Cantt Location</h3>
                <p>Positioned on The Mall Road, within Peshawar’s established commercial and institutional corridor.</p>
                <p className="watermark">01</p>
              </article>
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-02.svg" alt="" width="30" height="30" /></div>
                <h3>Retail &amp; Corporate Spaces</h3>
                <p>Purposefully designed retail and corporate spaces, catering to a diverse range of business needs</p>
                <p className="watermark">02</p>
              </article>
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-05.svg" alt="" width="30" height="30" /></div>
                <h3>Strong Connectivity</h3>
                <p>In proximity to CMH, Saddar Bazaar, two BRT stations, FG Girls College, and the Army Security Check Post</p>
                <p className="watermark">03</p>
              </article>
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-06.svg" alt="" width="30" height="30" /></div>
                <h3>Trusted Developer</h3>
                <p>Developed by Abbasin Builders and Developers, backed by over three decades of industry experience</p>
                <p className="watermark">04</p>
              </article>
            </div>
          </div>
        </section> */}

        {/* <section className="section" id="location">
          <div className="wrap">
            <div className="location-head">
              <p className="eyebrow">Location</p>
              <h2 className="display">At the City&apos;s Commercial Centre</h2>
              <div className="location-row">
                <p className="lede">Located on The Mall Road, Cantt Icon Corporate Square offers a prominent business address with convenient access to Peshawar&apos;s key commercial and institutional districts</p>
                <a className="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&query=28+The+Mall+Peshawar+Cantt" target="_blank" rel="noopener noreferrer">
                  View Location on Google Maps
                  <img src="/assets/icon-external.svg" alt="" width="16" height="16" />
                </a>
              </div>
            </div>
            <SiteMap />
          </div>
        </section>

        <section className="spaces" id="spaces">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Business Prospects</p>
              <h2 className="display">Premium Retail &amp; Corporate Spaces</h2>
              <p className="lede">Explore retail and corporate spaces designed to meet diverse business needs</p>
            </div>
            <div className="space-grid">
              <article className="space-card">
                <div className="space-photo">
                  <img className="cover" src="/assets/office.webp" alt="Corporate office interior" />
                  <span className="pill">Lower ground to 2nd Floor</span>
                </div>
                <div className="space-body">
                  <div>
                    <h3>Corporate Offices</h3>
                    <p className="intro">Professional workspaces for businesses, consultants, corporate tenants, and service firms.</p>
                  </div>
                  <ul className="checks">
                    <li><img src="/assets/check-a.svg" alt="" width="15" height="15" />Quiet executive ambiance with sound-attenuated partitions</li>
                    <li><img src="/assets/check-b.svg" alt="" width="15" height="15" />High-speed capsule elevators and private access for corporate offices</li>
                    <li><img src="/assets/check-b.svg" alt="" width="15" height="15" />Flexible floor plates suited for single suites / multi-suite firms</li>
                  </ul>
                  <button className="btn" type="button" onClick={() => requestAvailability("office")}>Request Availability</button>
                </div>
              </article>
              <article className="space-card">
                <div className="space-photo">
                  <img className="shop" src="/assets/shop.webp" alt="Commercial shop interior" />
                  <span className="pill">3rd Floor &amp; Above</span>
                </div>
                <div className="space-body">
                  <div>
                    <h3>Commercial Shops</h3>
                    <p className="intro">Commercial spaces designed for visibility, footfall, and premium retail presentation along The Mall Road.</p>
                  </div>
                  <ul className="checks">
                    <li><img src="/assets/check-a.svg" alt="" width="15" height="15" />Offers expansive, uninterrupted glass frontage to maximize storefront visibility</li>
                    <li><img src="/assets/check-b.svg" alt="" width="15" height="15" />Provides convenient and seamless escalator connectivity from the main entrance lobby</li>
                    <li><img src="/assets/check-b.svg" alt="" width="15" height="15" />Equipped with dedicated utility ducts and high-efficiency climate control systems</li>
                  </ul>
                  <button className="btn" type="button" onClick={() => requestAvailability("shop")}>Request Availability</button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section-dark" id="amenities">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow gold">Amenities</p>
              <h2 className="display">Convenience in Every Detail</h2>
              <p className="lede">A range of modern amenities designed to enhance everyday convenience, comfort, and security</p>
            </div>
            <div className="card-grid">
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-07.svg" alt="" width="30" height="30" /></div>
                <h3>Vertical Mobility</h3>
                <p>High-speed elevators, escalators, and an architectural capsule lift for smooth vertical circulation.</p>
              </article>
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-security.svg" alt="" width="30" height="30" /></div>
                <h3>Security &amp; Safety</h3>
                <p>24/7 security personnel, comprehensive CCTV surveillance, gated entry, guard room, and certified firefighting systems.</p>
              </article>
            </div>
            <div className="card-grid three amenity-more">
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-power.svg" alt="" width="24" height="27" /></div>
                <h3>Reliable Utilities</h3>
                <p>100% backup power generation and dedicated feeder line ensuring uninterrupted commercial continuity.</p>
              </article>
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-06.svg" alt="" width="30" height="30" /></div>
                <h3>Premium Retail</h3>
                <p>Commercial spaces designed for visibility, footfall, and premium retail presentation along The Mall Road.</p>
              </article>
              <article className="dark-card">
                <div className="icon-tile"><img src="/assets/icon-05.svg" alt="" width="30" height="30" /></div>
                <h3>Central Access</h3>
                <p>A connected Cantt location with seamless access to major commercial, financial, and institutional landmarks.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="floor-plan">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Master Plan</p>
              <h2 className="display">A Closer Look at the Floor Plans</h2>
              <p className="lede">Explore the floor plans, unit distribution, and spatial arrangement across the building</p>
            </div>
            <div className="plan-switch" role="tablist">
              <button className="btn" type="button" role="tab" aria-pressed={plan === "shops"} onClick={() => setPlan("shops")}>
                Commercial Shops (LG - 2nd)
              </button>
              <button className="btn" type="button" role="tab" aria-pressed={plan === "offices"} onClick={() => setPlan("offices")}>
                Corporate Offices (3rd - 6th)
              </button>
            </div>
            <img
              className="floor"
              src="/assets/floorplan.webp"
              alt={plan === "shops"
                ? "Floor plan for commercial shops, lower ground to second floor"
                : "Floor plan for corporate offices, third to sixth floor"}
              width="1160"
              height="632"
            />
          </div>
        </section>

        <section className="section" id="developer">
          <div className="wrap developer">
            <div className="developer-copy">
              <p className="eyebrow">The Developer</p>
              <h2 className="display">A Legacy built on Trust &amp; Delivery</h2>
              <p className="lede">Abbasin Enterprises is a diversified business group with interests in automotive and real estate. Rooted in Khyber Pakhtunkhwa and led by the Abbasin family, the group has grown from its automotive heritage into a multi-sector enterprise and a trusted name in Pakistan’s business landscape.</p>
              <p className="lede">Prime Cantt Location. Positioned on The Mall Road, within Peshawar’s established commercial and institutional corridor.</p>
            </div>
            <figure className="tower">
              <img className="tower-photo" src="/assets/uhad-tower.webp" alt="Uhad Tower on Main Jamrud Road" />
              <div className="tower-fade" />
              <figcaption className="tower-caption">
                <p><img src="/assets/check-light.svg" alt="" width="16" height="16" /> Delievered Milestone</p>
                <h3>Uhad Tower – Main Jamrud Road</h3>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="approvals">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Regulatory Approvals</p>
              <h2 className="display">Approved Foundations for Confident Investment</h2>
              <p className="lede">Official approvals and adherence to applicable standards guide every phase of development</p>
            </div>
            <div className="compliance-grid">
              <article className="compliance">
                <img src="/assets/icon-noc.svg" alt="" width="60" height="60" />
                <div>
                  <h3>Cantonment NOC</h3>
                  <p className="lede">Regulatory security clearance obtained</p>
                </div>
                <span className="badge"><img src="/assets/check-green.svg" alt="" width="16" height="16" />Obtained</span>
              </article>
              <article className="compliance">
                <img src="/assets/icon-aviation.svg" alt="" width="60" height="60" />
                <div>
                  <h3>Civil Aviation NOC</h3>
                  <p className="lede">Height and airspace clearance granted</p>
                </div>
                <span className="badge"><img src="/assets/check-green.svg" alt="" width="16" height="16" />Obtained</span>
              </article>
              <article className="compliance">
                <img src="/assets/icon-environment.svg" alt="" width="60" height="60" />
                <div>
                  <h3>Environmental NOC</h3>
                  <p className="lede">Ecological impact approval verified</p>
                </div>
                <span className="badge"><img src="/assets/check-green.svg" alt="" width="16" height="16" />Obtained</span>
              </article>
            </div>
          </div>
        </section> */}

        {/* <section className="section" id="visit">
          <div className="wrap">
            <VisitForm interest={interest} onInterest={setInterest} />
          </div>
        </section> */}
      </main>
      <SiteFooter />
      <div className="toast" hidden={!toast} role="status">{toast}</div>
    </>
  );
}
