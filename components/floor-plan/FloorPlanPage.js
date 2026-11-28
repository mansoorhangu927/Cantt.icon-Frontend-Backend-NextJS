"use client";

import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";
import StatList from "@/components/ui/StatList";
import SectionHead from "@/components/ui/SectionHead";
import { ExploreCta } from "@/components/ui/CtaBand";
import FloorExplorer from "./FloorExplorer";
import SpaceGrid from "./SpaceGrid";
import { heroStats, factStats, spaces } from "./floorData";

export default function FloorPlanPage() {
  const [interest, setInterest] = useState("office");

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
        stats={<StatList items={heroStats} />}
      >
        <p className="lede">Review unit types, floor-wise layouts, and commercial spaces designed for visibility, functionality, and long-term capital value.</p>
      </PageHero>
      <main>
        <FloorExplorer />
        <section className="section floor-prospects">
          <div className="wrap">
            <SectionHead
              className="floor-head is-center"
              eyebrow="Business Prospects"
              title="Premium Retail & Corporate Spaces"
              lede="Discover the spaces, facilities and experiences across every level"
            />
            <SpaceGrid spaces={spaces} onRequest={requestAvailability} />
          </div>
        </section>
        <section className="floor-metrics" aria-label="Project facts">
          <StatList items={factStats} ruleHeight={50} />
        </section>
        <section className="section" id="visit">
          <div className="wrap">
            <VisitForm variant="floor" interest={interest} onInterest={setInterest} />
          </div>
        </section>
        <ExploreCta />
      </main>
      <SiteFooter />
    </>
  );
}
