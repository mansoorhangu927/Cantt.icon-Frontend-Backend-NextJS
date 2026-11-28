import Link from "next/link";

const VISIT = "/visit";
const PHONE = "tel:03000999981";

function VisitLink() {
  return (
    <Link className="btn" href={VISIT}>
      Book a Site Visit <img src="/assets/arrow-sm.svg" alt="" width="12" height="12" />
    </Link>
  );
}

export default function CtaBand({ kicker, title, text, centered = false, showCall = false }) {
  return (
    <div className={centered ? "cta-band cta-center" : "cta-band"}>
      <div>
        <p className="kicker"><img src="/assets/dot.svg" alt="" width="10" height="10" /> {kicker}</p>
        <h2 className="display">{title}</h2>
        {text ? <p>{text}</p> : null}
      </div>
      {showCall ? (
        <div className="cta-actions">
          <VisitLink />
          <a className="btn btn-line" href={PHONE}>
            <img src="/assets/footer-call.svg" alt="" width="16" height="16" /> Call: 0300-0999981
          </a>
        </div>
      ) : (
        <VisitLink />
      )}
    </div>
  );
}

export function ExploreCta() {
  return (
    <section className="section">
      <div className="wrap">
        <CtaBand
          centered
          showCall
          kicker="Invest with Certainty"
          title="Ready to Explore Your Commercial Opportunity?"
          text="Schedule an on-site walkthrough with our sales team to review floor layouts and reserve your preferred space."
        />
      </div>
    </section>
  );
}
