"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatDate, loadEnquiries } from "@/lib/enquiries";

const interests = ["All Interests", "Corporate Office", "Commercial Shop", "Multiple / Both"];

export default function EnquiriesScreen() {
  const params = useSearchParams();
  const status = params.get("status") || "";
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState("");
  const [interest, setInterest] = useState("All Interests");

  useEffect(() => {
    const refresh = async () => setRows(await loadEnquiries());
    refresh();
    window.addEventListener("cantt-enquiries", refresh);
    return () => window.removeEventListener("cantt-enquiries", refresh);
  }, []);

  const visible = useMemo(() => rows.filter((row) => {
    const haystack = `${row.name} ${row.phone} ${row.email}`.toLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLowerCase());
    const matchesStatus = !status || row.status === status;
    const matchesInterest = interest === "All Interests" || row.interest === interest;
    return matchesQuery && matchesStatus && matchesInterest;
  }), [rows, query, status, interest]);

  function exportCsv() {
    const header = ["S.No", "Name", "Phone", "Email", "Interested in", "Budget", "Preferred Date", "Preferred Time", "Status"];
    const body = visible.map((row, index) => [String(index + 1).padStart(2, "0"), row.name, row.phone, row.email, row.interest, row.budget, formatDate(row.date), row.time, row.status]);
    const csv = [header, ...body].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const file = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "enquiries.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const title = status ? `${status} Enquiries` : "Enquiries";

  return (
    <AdminShell
      title={title}
      lede={'Every request from the “Book Your Site Visit” form, in one place.'}
      action={<Link className="admin-add" href="/admin/enquiries/new"><img src="/assets/admin-plus.svg" alt="" width="14" height="14" /> Add Enquiry</Link>}
    >
      <div className="admin-tools">
        <label className="admin-search">
          <img src="/assets/admin-search.svg" alt="" width="16" height="16" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone or email" />
        </label>
        <label className="admin-select">
          <select value={interest} onChange={(event) => setInterest(event.target.value)}>
            {interests.map((item) => <option key={item}>{item}</option>)}
          </select>
          <img src="/assets/admin-chevron.svg" alt="" width="8" height="4" />
        </label>
        <button className="admin-export" type="button" onClick={exportCsv}>
          <img src="/assets/admin-export.svg" alt="" width="16" height="16" /> Export CSV
        </button>
      </div>
      <div className="admin-table">
        <div className="admin-row admin-row-head">
          <span>S.No</span><span>Name</span><span>Interested in</span><span>Budget</span><span>Preferred Date</span><span>Preferred Time</span><span>Status</span>
        </div>
        {visible.length === 0 ? <p className="admin-empty">No Enquiries yet.</p> : visible.map((row, index) => (
          <Link className="admin-row" href={`/admin/enquiries/${row.id}`} key={row.id}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span><strong>{row.name}</strong><small>{row.phone}</small></span>
            <span>{row.interest}</span>
            <span>{row.budget}</span>
            <span>{formatDate(row.date)}</span>
            <span>{row.time}</span>
            <span><em className={`status status-${row.status.replace(" ", "")}`}>{row.status}</em></span>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
