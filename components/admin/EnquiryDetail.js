"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteEnquiry, formatDate, loadEnquiries, STATUSES, updateEnquiry } from "@/lib/enquiries";

export default function EnquiryDetail({ id }) {
  const router = useRouter();
  const [row, setRow] = useState(null);

  useEffect(() => {
    const refresh = async () => {
      const list = await loadEnquiries();
      setRow(list.find((item) => item.id === id) || null);
    };
    refresh();
    window.addEventListener("cantt-enquiries", refresh);
    return () => window.removeEventListener("cantt-enquiries", refresh);
  }, [id]);

  async function remove() {
    await deleteEnquiry(id);
    router.replace("/admin/enquiries");
  }

  return (
    <AdminShell
      title="Enquiries"
      lede={'Every request from the “Book Your Site Visit” form, in one place.'}
      action={<Link className="admin-back" href="/admin/enquiries"><img src="/assets/admin-back.svg" alt="" width="16" height="16" /> Back to Enquiries</Link>}
    >
      {!row ? <p className="admin-empty">No Enquiries yet.</p> : (
        <article className="admin-detail">
          <dl>
            <div><dt>Name:</dt><dd>{row.name}</dd></div>
            <div><dt>Phone Number:</dt><dd>{row.phone}</dd></div>
            <div><dt>Email Address:</dt><dd>{row.email}</dd></div>
            <div><dt>Interested in:</dt><dd>{row.interest}</dd></div>
            <div><dt>Budget:</dt><dd>{row.budget || "Not discussed"}</dd></div>
            <div><dt>Preferred Date:</dt><dd>{formatDate(row.date)}</dd></div>
            <div><dt>Preferred Time:</dt><dd>{row.time}</dd></div>
          </dl>
          <h2>Message</h2>
          <p>{row.message || "No message added."}</p>
          <label>Status
            <select value={row.status} onChange={async (event) => {
              const status = event.target.value;
              await updateEnquiry(id, { status });
              setRow((current) => ({ ...current, status }));
            }}>
              {STATUSES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <div className="admin-detail-actions">
            <button className="admin-delete" type="button" onClick={remove}>
              <img src="/assets/admin-delete.svg" alt="" width="14" height="16" /> Delete
            </button>
            <a className="admin-call" href={`tel:${row.phone}`}>
              <img src="/assets/admin-call.svg" alt="" width="16" height="16" /> Call
            </a>
          </div>
        </article>
      )}
    </AdminShell>
  );
}
