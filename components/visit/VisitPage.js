import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";

export default function VisitPage() {
  return (
    <>
      <header className="light-page">
        <SiteNav />
      </header>
      <main>
        <section className="section visit-intro">
          <div className="wrap">
            <div className="block-head center">
              <p className="eyebrow">Book a Site Visit</p>
              <h1 className="display xl">Experience Cantt Icon - Corporate Square</h1>
              <p className="lede">Visit the prestigious project site on 28 the Mall Road, explore the strategic location &amp; meet with our senior advisors</p>
            </div>
            <div className="visit-stats">
              <div className="stat">
                <img src="/assets/visit-founded.svg" alt="" width="50" height="50" />
                <span><span className="stat-label">Founded</span><br />1991 Flagship</span>
              </div>
              <div className="stat">
                <img src="/assets/visit-time.svg" alt="" width="50" height="50" />
                <span><span className="stat-label">Credibility</span><br />100% on time</span>
              </div>
              <div className="stat">
                <img src="/assets/visit-location.svg" alt="" width="50" height="50" />
                <span><span className="stat-label">Location</span><br />The Mall Road</span>
              </div>
            </div>
            <VisitForm layout="page" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
