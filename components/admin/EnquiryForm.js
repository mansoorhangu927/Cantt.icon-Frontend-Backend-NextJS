"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { addEnquiry, STATUSES } from "@/lib/enquiries";

export default function EnquiryForm() {
  const router = useRouter();

  async function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const created = await addEnquiry({
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      interest: data.get("interest"),
      budget: data.get("budget"),
      source: data.get("source"),
      status: data.get("status"),
      date: data.get("date"),
      time: data.get("time"),
      message: data.get("message"),
    });
    router.push(`/admin/enquiries/${created.id}`);
  }

  return (
    <AdminShell
      title="Add Enquiries"
      lede="Record a walk-in, phone or WhatsApp enquiry so it appears alongside website requests."
      action={<Link className="admin-back" href="/admin/enquiries"><img src="/assets/admin-back.svg" alt="" width="16" height="16" /> Back to Enquiries</Link>}
    >
      <form className="admin-form" onSubmit={onSubmit}>
        <div className="admin-form-grid">
          <label>Full Name*<input name="name" required placeholder="Full Name" /></label>
          <label>Phone Number*<input name="phone" required placeholder="03xx-xxxx-xxx" /></label>
          <label className="span-2">Email Address*<input name="email" type="email" required placeholder="name@domain.com" /></label>
          <fieldset>
            <legend>Interested in*</legend>
            <div>
              {["Corporate Office", "Commercial Shop", "Multiple / Both"].map((item) => (
                <label key={item}><input type="radio" name="interest" value={item} required defaultChecked={item === "Corporate Office"} /> {item}</label>
              ))}
            </div>
          </fieldset>
          <label>Budget Range
            <select name="budget" defaultValue="Not discussed">
              <option>Not discussed</option>
              <option>PKR 10 - 25M</option>
              <option>PKR 20 - 25M</option>
              <option>Above PKR 25M</option>
            </select>
          </label>
          <label>Source
            <select name="source" defaultValue="Walk - in (Site Office)">
              <option>Walk - in (Site Office)</option>
              <option>Phone</option>
              <option>WhatsApp</option>
              <option>Website</option>
            </select>
          </label>
          <label>Status
            <select name="status" defaultValue="New">{STATUSES.map((item) => <option key={item}>{item}</option>)}</select>
          </label>
          <label>Preferred Date*<input name="date" type="date" required defaultValue="2026-11-19" /></label>
          <label>Preferred Time Window*
            <select name="time" defaultValue="Afternoon (11:00 - 4:00 PM)">
              <option>Morning (9:00 - 11:00 AM)</option>
              <option>Afternoon (11:00 - 4:00 PM)</option>
              <option>Evening (4:00 - 7:00 PM)</option>
            </select>
          </label>
          <label className="span-2">Message
            <textarea name="message" placeholder="Tell us if you require floor blueprints, specific square footage, or multiple visitor parking spaces..." />
          </label>
        </div>
        <button className="admin-submit" type="submit">Save Enquiry</button>
      </form>
    </AdminShell>
  );
}
