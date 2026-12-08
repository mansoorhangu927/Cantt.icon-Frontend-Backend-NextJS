"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { deleteEnquiry, formatDate, loadEnquiries, STATUSES, updateEnquiry } from "@/lib/enquiries";

function getInitials(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?";
}

export default function EnquiryDetail({ id }) {
  const router = useRouter();
  const params = useSearchParams();
  const [row, setRow] = useState(null);
  const [editing, setEditing] = useState(params.get("edit") === "1");
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    setEditing(params.get("edit") === "1");
  }, [params]);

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
    setDeleting(true);
    try {
      await deleteEnquiry(id);
      router.replace("/admin/enquiries");
    } finally {
      setDeleting(false);
    }
  }

  async function changeStatus(status) {
    await updateEnquiry(id, { status });
    setRow((current) => ({ ...current, status }));
    setSavedMsg("Status updated");
    setTimeout(() => setSavedMsg(""), 2000);
  }

  async function onSaveEdit(event) {
    event.preventDefault();
    setSaving(true);
    const data = new FormData(event.currentTarget);
    const updates = {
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
    };
    try {
      const updated = await updateEnquiry(id, updates);
      setRow(updated);
      setEditing(false);
      setSavedMsg("Enquiry updated");
      setTimeout(() => setSavedMsg(""), 2500);
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title={editing ? "Edit Enquiry" : "Enquiry Details"}
      breadcrumbs={[
        ...(row?.status ? [{ label: `${row.status} Enquiries`, href: `/admin/enquiries?status=${encodeURIComponent(row.status)}` }] : []),
        editing
          ? { label: row?.name || "Enquiry", onClick: () => setEditing(false) }
          : { label: row?.name || "Enquiry Details" },
        ...(editing ? [{ label: "Edit" }] : []),
      ]}
      lede={editing ? "Update visitor contact info, schedule, or status." : "Review visitor request details, update status, or follow up directly."}
      action={editing ? (
        <div className="admin-head-actions">
          <button className="admin-back" type="button" onClick={() => setEditing(false)}>
            <img src="/assets/admin-back.svg" alt="" width="16" height="16" /> Back to Details
          </button>
          <Link className="admin-back" href="/admin/enquiries">
            All Enquiries
          </Link>
        </div>
      ) : (
        <Link className="admin-back" href="/admin/enquiries">
          <img src="/assets/admin-back.svg" alt="" width="16" height="16" /> Back to Enquiries
        </Link>
      )}
    >
      {!row ? <p className="admin-empty">Enquiry not found.</p> : editing ? (
        <form className="admin-form" onSubmit={onSaveEdit}>
          <div className="admin-form-grid">
            <label>
              Full Name*
              <input name="name" required defaultValue={row.name} />
            </label>
            <label>
              Phone Number*
              <input name="phone" required defaultValue={row.phone} />
            </label>
            <label className="span-2">
              Email Address*
              <input name="email" type="email" required defaultValue={row.email} />
            </label>
            <label>
              Interested In
              <select name="interest" defaultValue={row.interest}>
                <option>Corporate Office</option>
                <option>Commercial Shop</option>
                <option>Multiple / Both</option>
              </select>
            </label>
            <label>
              Budget Range
              <select name="budget" defaultValue={row.budget || "Not discussed"}>
                <option>Not discussed</option>
                <option>PKR 10 - 25M</option>
                <option>PKR 20 - 25M</option>
                <option>Above PKR 25M</option>
              </select>
            </label>
            <label>
              Source
              <select name="source" defaultValue={row.source || "Website"}>
                <option>Website</option>
                <option>Walk - in (Site Office)</option>
                <option>Phone</option>
                <option>WhatsApp</option>
              </select>
            </label>
            <label>
              Status
              <select name="status" defaultValue={row.status}>
                {STATUSES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Preferred Date
              <input name="date" type="date" defaultValue={row.date} />
            </label>
            <label>
              Preferred Time
              <input name="time" defaultValue={row.time} placeholder="e.g. 3:00 - 4:00 PM" />
            </label>
            <label className="span-2">
              Message
              <textarea name="message" defaultValue={row.message} />
            </label>
          </div>
          <div className="admin-form-actions">
            <button className="admin-back" type="button" onClick={() => setEditing(false)}>Cancel</button>
            <button className="admin-submit" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      ) : (
        <div className="admin-detail-layout">
          <article className="admin-detail-card">
            <header className="admin-detail-head">
              <div className="admin-detail-identity">
                <i className="admin-detail-avatar" aria-hidden="true">{getInitials(row.name)}</i>
                <div>
                  <h2>{row.name}</h2>
                  <p>
                    <em className="admin-source-tag">{row.source || "Website"}</em>
                    {row.createdAt ? <span>Submitted {formatDate(row.createdAt.slice(0, 10))}</span> : null}
                  </p>
                </div>
              </div>
              <em className={`status status-${row.status.replace(" ", "")}`}>{row.status}</em>
            </header>

            <div className="admin-detail-grid">
              <div className="admin-detail-item">
                <span>Phone Number</span>
                <strong><a href={`tel:${row.phone}`}>{row.phone}</a></strong>
              </div>
              <div className="admin-detail-item">
                <span>Email Address</span>
                <strong><a href={`mailto:${row.email}`}>{row.email}</a></strong>
              </div>
              <div className="admin-detail-item">
                <span>Interested In</span>
                <strong>{row.interest}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Budget Range</span>
                <strong>{row.budget || "Not discussed"}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Preferred Visit Date</span>
                <strong>{formatDate(row.date) || "Not specified"}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Preferred Time Window</span>
                <strong>{row.time || "Flexible"}</strong>
              </div>
            </div>

            <div className="admin-detail-message">
              <h3>Visitor Message</h3>
              <p>{row.message || "No message added."}</p>
            </div>
          </article>

          <aside className="admin-detail-side">
            <div className="admin-detail-card">
              <h3 className="admin-detail-side-title">Status &amp; Pipeline</h3>
              <label>
                Current Status
                <select value={row.status} onChange={(event) => changeStatus(event.target.value)}>
                  {STATUSES.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <div className="admin-status-pills">
                {STATUSES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={row.status === item ? "is-active" : undefined}
                    onClick={() => changeStatus(item)}
                  >
                    <i className={`admin-status-dot status-${item.replace(" ", "")}`} aria-hidden="true" />
                    {item}
                  </button>
                ))}
              </div>
              {savedMsg ? <p className="admin-success">{savedMsg}</p> : null}
            </div>

            <div className="admin-detail-card">
              <h3 className="admin-detail-side-title">Quick Follow-Up</h3>
              <div className="admin-detail-stack">
                <a className="admin-call" href={`tel:${row.phone}`}>
                  <img src="/assets/admin-call.svg" alt="" width="16" height="16" /> Call Visitor
                </a>
                <a className="admin-export admin-detail-btn" href={`mailto:${row.email}`}>
                  Send Email
                </a>
                <button className="admin-export admin-detail-btn" type="button" onClick={() => setEditing(true)}>
                  Edit Details
                </button>
                <button className="admin-delete" type="button" onClick={() => setConfirmOpen(true)}>
                  <img src="/assets/admin-delete.svg" alt="" width="14" height="16" /> Delete Enquiry
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
      <ConfirmDeleteModal
        open={confirmOpen}
        itemName={row?.name}
        deleting={deleting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={remove}
      />
    </AdminShell>
  );
}
