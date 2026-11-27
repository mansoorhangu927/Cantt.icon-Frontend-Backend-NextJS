"use client";

import { useEffect, useRef, useState } from "react";
import { addEnquiry } from "@/lib/enquiries";

const interestLabels = {
  shop: "Commercial Shop",
  office: "Corporate Office",
  both: "Multiple / Both",
};

export default function VisitForm({ interest: controlledInterest, onInterest }) {
  const [localInterest, setLocalInterest] = useState("shop");
  const [toast, setToast] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    setVisitDate(new Date().toLocaleDateString("en-CA"));
  }, []);
  const interest = controlledInterest ?? localInterest;

  function setInterest(value) {
    if (onInterest) onInterest(value);
    else setLocalInterest(value);
  }

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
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
      setToast("The enquiry could not be saved. Please try again.");
      return;
    }
    setToast("Your site visit enquiry has been received. Our team will contact you shortly.");
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 4000);
    form.reset();
    setVisitDate(new Date().toLocaleDateString("en-CA"));
    setInterest("shop");
  }

  return (
    <div className="contact-shell">
      <div className="contact-info">
        <div className="contact-intro">
          <h2>Book Your Site Visit</h2>
          <p className="lede">Let&apos;s help you find a space that fits your vision. Connect with our team to explore the available shops, offices, and investment opportunities at Cantt Icon Corporate Square</p>
        </div>
        <div className="facts">
          <div className="fact">
            <h3><span className="pin"><img src="/assets/icon-pin-mark.svg" alt="" width="14" height="16" /></span>Sales Office</h3>
            <p>Cantt Icon Site Office, 28 The Mall, Peshawar Cantt</p>
          </div>
          <div className="fact">
            <h3><span className="pin"><img src="/assets/icon-phone.svg" alt="" width="16" height="16" /></span>Phone Support</h3>
            <p>0300-0999981 · 0300-0999981-81</p>
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={onSubmit}>
        <div className="form-intro">
          <p className="touch">Get in Touch</p>
          <h2>Book Your Site Visit.</h2>
          <p className="lede">Let&apos;s help you find a space that fits your vision. Connect with our team to explore the available shops, offices, and investment opportunities at Cantt Icon Corporate Square</p>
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
            <label htmlFor="interest">Interested in*</label>
            <div className="select">
              <select id="interest" name="interest" required value={interest} onChange={(event) => setInterest(event.target.value)}>
                <option value="shop">Retail Shop</option>
                <option value="office">Corporate Office</option>
                <option value="both">Multiple / Both</option>
              </select>
              <img src="/assets/icon-chevron.svg" alt="" width="14" height="14" />
            </div>
          </div>
          <div className="split">
            <div className="field grow">
              <label htmlFor="visitDate">Preferred Date*</label>
              <div className="select">
                <input id="visitDate" name="visitDate" type="date" required value={visitDate} onChange={(event) => setVisitDate(event.target.value)} />
                <img src="/assets/icon-calendar.svg" alt="" width="12" height="12" />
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
                <option value="">PKR</option>
                <option>Under PKR 5,000,000</option>
                <option>PKR 5,000,000 – 15,000,000</option>
                <option>Above PKR 15,000,000</option>
              </select>
              <img src="/assets/icon-chevron.svg" alt="" width="14" height="14" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" placeholder="Tell us about your requirements.." />
          </div>
        </div>
        <button className="btn" type="submit">Submit Enquiry</button>
      </form>
      <div className="socials">
        <p>Connect on Social Channels</p>
        <div className="social-row">
          <a className="social" href="https://www.facebook.com/cantticon" target="_blank" rel="noopener noreferrer">
            <img src="/assets/icon-facebook.svg" alt="" width="14" height="14" />Facebook
          </a>
          <a className="social" href="https://www.instagram.com/cantticon/" target="_blank" rel="noopener noreferrer">
            <img src="/assets/icon-instagram.svg" alt="" width="14" height="14" />Instagram
          </a>
          <a className="social" href="https://share.google/aeLiYrVCTvZh8AeRS" target="_blank" rel="noopener noreferrer">
            <img src="/assets/icon-google.svg" alt="" width="14" height="14" />Google
          </a>
          <a className="social" href="https://wa.me/923000999981" target="_blank" rel="noopener noreferrer">
            <img src="/assets/icon-whatsapp.svg" alt="" width="16" height="16" />WhatsApp
          </a>
        </div>
      </div>
      <div className="toast" hidden={!toast} role="status">{toast}</div>
    </div>
  );
}
