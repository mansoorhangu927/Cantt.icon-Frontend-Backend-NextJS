import PageHero from "@/components/layout/PageHero";
import SiteFooter from "@/components/layout/SiteFooter";
import VisitForm from "@/components/visit/VisitForm";

const inventory = [
  ["Unit Types", "Commercial Shops & Offices", "Ground floor luxury retail anchors with expansive glass frontage, alongside executive corporate floor plates."],
  ["Total Inventory", "278 Premium Units", "Carefully balanced split across lower-level flagship retail showrooms and corporate suites on upper floors."],
  ["Development Status", "Under Construction", "Deep excavation and subterranean foundation piling completed. Rapid structural framing underway on site."],
];

const steps = [
  ["STEP 01", "Booking Amount", "Confirm your preferred suite or retail lot with a nominal down payment and secure prime unit allocation."],
  ["STEP 02", "Installment Plan", "Structured quarterly installments spread across active construction, linked directly to verified civil stages."],
  ["STEP 03", "Handover", "Scheduled within 42 months upon structural completion, comprehensive MEP testing, and occupancy clearances."],
  ["STEP 04", "Final Settlement", "Complete the final residual disbursement as per mutual covenant and receive official registry documents."],
];

export default function PaymentPage() {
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
            <div className="block-head center">
              <p className="eyebrow">Commercial Inventory</p>
              <h2 className="display">The Strength Behind Cantt Icon</h2>
            </div>
            <div className="compliance-grid">
              {inventory.map(([label, title, body]) => (
                <article className="compliance" key={label}>
                  <p className="stat-label">{label}</p>
                  <h3>{title}</h3>
                  <p className="lede">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-dark">
          <div className="wrap">
            <div className="block-head">
              <p className="eyebrow gold">Payment Structure</p>
              <h2 className="display">Simple &amp; Transparent Installments</h2>
              <p className="lede">Milestone disbursements systematically aligned with tangible construction progress across the 42-month lifecycle.</p>
            </div>
            <div className="card-grid steps">
              {steps.map(([step, title, body]) => (
                <article className="dark-card" key={step}>
                  <p className="kicker">{step}</p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap"><VisitForm /></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
