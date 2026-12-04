"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { addEnquiry } from "@/lib/enquiries";

const interestLabels = {
  shop: "Commercial Shop",
  office: "Corporate Office",
  both: "Multiple / Both",
};

const pageInterests = [
  ["office", "Corporate Offices"],
  ["shop", "Commercial Shops"],
  ["both", "Multiple / Both"],
];

const choiceIcons = {
  office: "/assets/icon-office.svg",
  shop: "/assets/icon-shop.svg",
  both: "/assets/icon-both.svg",
};

const socialChannels = [
  {
    id: "facebook",
    name: "Facebook",
    handle: "@cantticon",
    href: "https://www.facebook.com/cantticon",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path fill="#fff" d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@cantticon",
    href: "https://www.instagram.com/cantticon/",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path fill="#fff" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Corporate Square",
    href: "https://www.linkedin.com/company/cantt-icon-corporate-square",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path fill="#fff" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    handle: "0300-0999981",
    href: "https://wa.me/923000999981",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path fill="#fff" d="M20.52 3.48A11.86 11.86 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.3-1.65a11.9 11.9 0 005.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.36-8.43zM12.05 21.8h-.01a9.9 9.9 0 01-5.03-1.38l-.36-.21-3.74.98.1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
      </svg>
    ),
  },
];

export default function VisitForm({ interest: controlledInterest, onInterest, layout, variant }) {
  const page = layout === "page";
  const floor = variant === "floor";
  const choices = page || floor;
  const [localInterest, setLocalInterest] = useState(page || floor ? "office" : "shop");
  const [modal, setModal] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [today, setToday] = useState("");
  const [visitDate, setVisitDate] = useState("");

  useEffect(() => {
    const currentDate = new Date().toLocaleDateString("en-CA");
    setToday(currentDate);
    setVisitDate(currentDate);
  }, []);

  useEffect(() => {
    if (!modal) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  const interest = controlledInterest ?? localInterest;

  function setInterest(value) {
    if (onInterest) onInterest(value);
    else setLocalInterest(value);
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    try {
      await addEnquiry({
        name: data.get("fullName"),
        phone: data.get("phone"),
        email: data.get("email"),
        interest: interestLabels[data.get("interest")] || "Commercial Shop",
        budget: data.get("budget"),
        date: data.get("visitDate"),
        time: data.get("visitTime"),
        message: data.get("message"),
        source: "Website",
      });
    } catch {
      setSubmitting(false);
      setModal({
        type: "error",
        title: "Submission Failed",
        message: "The enquiry could not be saved. Please try again.",
      });
      return;
    }
    setSubmitting(false);
    setModal({
      type: "success",
      title: page ? "Site Visit Request Received!" : "Enquiry Submitted!",
      message: "Your site visit enquiry has been received. Our team will contact you shortly.",
    });
    form.reset();
    const currentDate = new Date().toLocaleDateString("en-CA");
    setToday(currentDate);
    setVisitDate(currentDate);
    setInterest(page || floor ? "office" : "shop");
  }

  return (
    <div className={page ? "contact-shell visit-shell" : "contact-shell"}>
      <div className="contact-info">
        {page ? (
          <div className="visit-why">
            <p className="eyebrow">Why Visit Us?</p>
            <h2>See the Opportunity in Person</h2>
            <p className="lede">Our sales team will guide you through the development, explain available options, and help you choose a space that fits your business or investment goals.</p>
            <figure className="visit-photo">
              <img src="/assets/hero.webp" alt="Cantt Icon lobby at 28 The Mall Road" />
              <figcaption>
                <strong>28 The Mall Road</strong>
                <span>Peshawar Cantt</span>
              </figcaption>
            </figure>
          </div>
        ) : (
          <div className="contact-intro">
            <h2>{floor ? "Request Floor Plans & Pricing" : "Book Your Site Visit"}</h2>
            <p className="lede">{floor
              ? "Speak directly with the Cantt Icon commercial sales desk for the latest floor-wise availability, tailored unit sizes, downloadable blueprint packs, and official installment structures."
              : "Let\u2019s help you find a space that fits your vision. Connect with our team to explore the available shops, offices, and investment opportunities at Cantt Icon Corporate Square"}</p>
          </div>
        )}
        <div className="facts">
          <div className="fact">
            <h3><span className="pin"><img src="/assets/icon-pin-mark.svg" alt="" width="14" height="16" /></span>{floor ? "Project Location" : "Sales Office"}</h3>
            <p>Cantt Icon Site Office, 28 The Mall, Peshawar Cantt</p>
          </div>
          <div className="fact">
            <h3><span className="pin"><img src="/assets/icon-phone.svg" alt="" width="16" height="16" /></span>{floor ? "Direct Sales Line" : "Phone Support"}</h3>
            <p>0300-0999981 · 0300-0999982</p>
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={onSubmit}>
        <div className="form-intro">
          {page ? (
            <>
              <p className="touch">Book your site visit</p>
              <h2>Schedule Your Site Visit</h2>
              <p className="lede">Select your preferred schedule and our executive client manager will reserve an exclusive preview slot for you.</p>
            </>
          ) : floor ? (
            <>
              <h2>Request Floor Plans &amp; Pricing</h2>
              <p className="lede">Speak directly with the Cantt Icon commercial sales desk for the latest floor-wise availability, tailored unit sizes, downloadable blueprint packs, and official installment structures.</p>
            </>
          ) : (
            <>
              <p className="touch">Get in Touch</p>
              <h2>Book Your Site Visit.</h2>
              <p className="lede">Let&apos;s help you find a space that fits your vision. Connect with our team to explore the available shops, offices, and investment opportunities at Cantt Icon Corporate Square</p>
            </>
          )}
        </div>
        <div className="fields">
          <div className="split">
            <div className="field grow">
              <label htmlFor="fullName">Full Name*</label>
              <input id="fullName" name="fullName" required placeholder="Full Name" />
            </div>
            <div className="field grow">
              <label htmlFor="phone">Phone Number*</label>
              <input id="phone" name="phone" type="tel" required placeholder="03xx-xxxx-xxx" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="email">Email Address*</label>
            <input id="email" name="email" type="email" required placeholder="name@domain.com" />
          </div>
          <div className="field">
            <label htmlFor={choices ? undefined : "interest"}>Interested in*</label>
            {choices ? (
              <>
                <input type="hidden" name="interest" value={interest} />
                <div className="choices" role="group" aria-label="Interested in">
                  {pageInterests.map(([value, label]) => (
                    <button key={value} className={interest === value ? "choice is-selected" : "choice"} type="button" onClick={() => setInterest(value)}>
                      {floor ? <img src={choiceIcons[value]} alt="" width="14" height="14" /> : null}
                      {label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="select">
                <select id="interest" name="interest" required value={interest} onChange={(event) => setInterest(event.target.value)}>
                  <option value="shop">Commercial Shops</option>
                  <option value="office">Corporate Offices</option>
                  <option value="both">Multiple / Both</option>
                </select>
                <img src="/assets/icon-chevron.svg" alt="" width="14" height="14" />
              </div>
            )}
          </div>
          <div className="split">
            <div className="field grow">
              <label htmlFor="visitDate">Preferred Date*</label>
              <div className="select">
                <input
                  id="visitDate"
                  name="visitDate"
                  type="date"
                  min={today || undefined}
                  required
                  value={visitDate}
                  onChange={(event) => setVisitDate(event.target.value)}
                />
                <img src="/assets/icon-calendar.svg" alt="" width="14" height="14" />
              </div>
            </div>
            <div className="field grow">
              <label htmlFor="visitTime">Preferred Time Window*</label>
              <div className="select">
                <select id="visitTime" name="visitTime" required defaultValue="Afternoon (11:00 - 4:00 PM)">
                  <option>Morning (9:00 - 11:00 AM)</option>
                  <option>Afternoon (11:00 - 4:00 PM)</option>
                  <option>Evening (4:00 - 7:00 PM)</option>
                </select>
                <img src="/assets/icon-chevron.svg" alt="" width="14" height="14" />
              </div>
            </div>
          </div>
          <div className="field">
            <label htmlFor="budget">Budget Range</label>
            <div className="select">
              <select id="budget" name="budget" defaultValue="">
                <option value="">Select Budget Range (PKR)</option>
                <option>Under PKR 5,000,000</option>
                <option>PKR 5,000,000 – 15,000,000</option>
                <option>PKR 15,000,000 – 25,000,000</option>
                <option>PKR 25,000,000 – 50,000,000</option>
                <option>PKR 50,000,000 – 100,000,000</option>
                <option>Above PKR 100,000,000</option>
              </select>
              <img src="/assets/icon-chevron.svg" alt="" width="14" height="14" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" placeholder={page || floor ? "Tell us if you require floor blueprints, specific square footage, or multiple visitor parking spaces..." : "Tell us about your requirements.."} />
          </div>
        </div>
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : page ? "Confirm Site Visit Request" : "Submit Enquiry"}
        </button>
      </form>
      {floor ? (
        <div className="socials">
          <p>Official Representation</p>
          <p className="rep-name">Abbasin Builders &amp; Developers Corporate Desk</p>
        </div>
      ) : page ? null : <div className="socials">
        <div className="socials-head">
          <p className="socials-title">Connect on Social Channels</p>
          <span className="socials-sub">Official updates &amp; direct desk</span>
        </div>
        <div className="social-row">
          {socialChannels.map((channel) => (
            <a
              key={channel.id}
              className={`social social-${channel.id}`}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="social-mark" aria-hidden="true">
                {channel.icon}
              </span>
              <span className="social-copy">
                <span className="social-name">{channel.name}</span>
                <span className="social-handle">{channel.handle}</span>
              </span>
              <span className="social-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>}
      {modal && typeof document !== "undefined"
        ? createPortal(
            <div className="visit-modal-backdrop" onClick={() => setModal(null)}>
              <div
                className="visit-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="visitModalTitle"
                onClick={(event) => event.stopPropagation()}
              >
                <div className={`visit-modal-icon${modal.type === "error" ? " is-error" : ""}`} aria-hidden="true">
                  {modal.type === "error" ? (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ) : (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <h3 id="visitModalTitle">{modal.title}</h3>
                <p>{modal.message}</p>
                <button type="button" className="btn" onClick={() => setModal(null)}>
                  Done
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
