"use client";

import { useState } from "react";
import SectionHead from "@/components/ui/SectionHead";
import { floors, highlights, floorMark } from "./floorData";

export default function FloorExplorer({
  id,
  headClassName = "floor-head",
  eyebrow = "Architectural Layout",
  title = "Explore Every Floor",
  lede = "Discover the spaces, facilities and experiences across every level",
}) {
  const [floorId, setFloorId] = useState("second");
  const active = floors.find((item) => item.id === floorId) || floors[3];
  const downloadName = active.mark ? `${active.mark[0]}${active.mark[1]} Floor` : active.name;

  return (
    <section className="section" id={id}>
      <div className="wrap floor-stack">
        <SectionHead
          className={headClassName}
          eyebrow={eyebrow}
          title={title}
          lede={lede}
        />
        <div className="floor-tabs" role="tablist" aria-label="Floors">
          {floors.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={floorId === item.id}
              onClick={() => setFloorId(item.id)}
            >
              {floorMark(item)}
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
              <p className="floor-kicker">{floorMark(active)}</p>
              <h3>{floorId === "second" ? "Food Court & Gaming Zone" : active.name}</h3>
              <p>
                {floorId === "second"
                  ? "A dedicated dining & entertainment level at Cantt Icon, designed to bring steady footfall to the project."
                  : "Discover the spaces, facilities and experiences across every level."}
              </p>
            </div>
            <img className="floor-photo" src="/assets/floor-food.jpg" alt="Food court and gaming zone at Cantt Icon" width="1600" height="900" />
            {floorId === "second" ? (
              <div className="floor-highlights">
                <h4>Key Highlights</h4>
                <ul>
                  {highlights.map((item) => (
                    <li key={item.label}><img src={item.icon} alt="" width="16" height="16" />{item.label}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <a className="btn" href="/assets/floor-level2-plan.jpg" download>
              Download {downloadName} Plan <img src="/assets/icon-download.svg" alt="" width="12" height="12" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
