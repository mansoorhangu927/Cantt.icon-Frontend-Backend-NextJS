"use client";

import { useState } from "react";
import SectionHead from "@/components/ui/SectionHead";

export const pricingPlans = [
  { floor: "Lower Ground", type: "Commercial", space: "Commercial Space", price: "150,000", image: "/assets/pricing/lower-ground.jpg", alt: "Grand reception at Cantt Icon" },
  { floor: "Ground Floor", type: "Commercial", space: "Commercial Space", price: "200,000", image: "/assets/pricing/ground.jpg", alt: "High-speed lifts at Cantt Icon" },
  { floor: "1st Floor", type: "Commercial", space: "Commercial Space", price: "120,000", image: "/assets/pricing/first.jpg", alt: "Community hall at Cantt Icon" },
  { floor: "2nd Floor", type: "Food Courts", space: "Commercial Space", price: "100,000", image: "/assets/pricing/first.jpg", alt: "Community hall prepared for the food court" },
];

export default function PricingPlanSection({
  id,
  eyebrow,
  title = "Pricing Plan",
  lede = "Explore our floor-wise pricing for Commercial Spaces & Food Court",
  showStats = true,
}) {
  const [type, setType] = useState("All Types");
  const [floor, setFloor] = useState("All Floors");
  const visible = pricingPlans.filter(
    (plan) => (type === "All Types" || plan.type === type) && (floor === "All Floors" || plan.floor === floor),
  );

  return (
    <>
      <section className="section" id={id}>
        <div className="wrap">
          <div className="pricing-head">
            <SectionHead
              className="block-head"
              eyebrow={eyebrow}
              title={title}
              lede={lede}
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
                {pricingPlans.map((plan) => <option key={plan.floor}>{plan.floor}</option>)}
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
      {showStats ? (
        <section className="pricing-stats" aria-label="Payment summary">
          <p><strong>25%</strong> <span>Down Payment</span></p>
          <p><strong>42</strong> <span>Total Installments</span></p>
          <p><strong>10%</strong> <span>Secure Possession</span></p>
        </section>
      ) : null}
    </>
  );
}
