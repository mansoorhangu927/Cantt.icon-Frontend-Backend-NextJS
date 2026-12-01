"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatDate, loadEnquiries, STATUSES } from "@/lib/enquiries";

const interests = ["All Interests", "Corporate Office", "Commercial Shop", "Multiple / Both"];

export default function EnquiriesScreen() {
  const params = useSearchParams();
  const status = params.get("status") || "";
  const [rows, setRows] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [query, setQuery] = useState("");
  const [interest, setInterest] = useState("All Interests");

  useEffect(() => {
    const refresh = async () => setRows(await loadEnquiries());
    const refreshAnalytics = async () => {
      const response = await fetch("/api/admin/analytics");
      if (response.ok) setAnalytics(await response.json());
    };
    refresh();
    refreshAnalytics();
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

  const title = status ? `${status} Enquiries` : "Dashboard & Enquiries";
  const newCount = rows.filter((row) => row.status === "New").length;
  const scheduledCount = rows.filter((row) => row.status === "Site Visit").length;
  const maxDailyViews = analytics?.daily?.length
    ? Math.max(...analytics.daily.map((item) => item.views), 1)
    : 1;

  return (
    <AdminShell
      title={title}
      lede={'Monitor site visitors, enquiry pipeline, and every “Book Your Site Visit” request in one place.'}
      action={<Link className="admin-add" href="/admin/enquiries/new"><img src="/assets/admin-plus.svg" alt="" width="14" height="14" /> Add Enquiry</Link>}
    >
      {!status ? (
        <>
          <section className="admin-kpi-grid" aria-label="Site overview">
            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Unique Site Visitors</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </i>
              </div>
              <strong>{analytics ? analytics.uniqueVisitors : "—"}</strong>
              <small>{analytics ? `${analytics.todayVisitors} today` : "Loading..."}</small>
            </article>
            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Total Page Views</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </i>
              </div>
              <strong>{analytics ? analytics.totalPageViews : "—"}</strong>
              <small>{analytics ? `${analytics.todayPageViews} today` : "Loading..."}</small>
            </article>
            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Total Enquiries</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </i>
              </div>
              <strong>{rows.length}</strong>
              <small>{newCount} new · {scheduledCount} site visits</small>
            </article>
            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Visitor → Enquiry Rate</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                  </svg>
                </i>
              </div>
              <strong>{analytics ? `${analytics.conversionRate}%` : "—"}</strong>
              <small>Across tracked visits</small>
            </article>
          </section>

          <section className="admin-pipeline" aria-label="Enquiry pipeline">
            {STATUSES.map((item) => {
              const qty = rows.filter((row) => row.status === item).length;
              return (
                <Link className="admin-pipeline-item" key={item} href={`/admin/enquiries?status=${encodeURIComponent(item)}`}>
                  <em className={`status status-${item.replace(" ", "")}`}>{item}</em>
                  <strong>{qty}</strong>
                </Link>
              );
            })}
          </section>

          {analytics ? (
            <section className="admin-analytics-grid" aria-label="Visitor insights">
              <article className="admin-panel-card">
                <div className="admin-panel-head">
                  <h2>7-Day Site Traffic</h2>
                  <span>Views &amp; unique visitors</span>
                </div>
                <div className="admin-bars">
                  {analytics.daily.map((day) => {
                    const pct = Math.max(Math.round((day.views / maxDailyViews) * 100), day.views > 0 ? 12 : 4);
                    return (
                      <div className="admin-bar-col" key={day.date} title={`${day.date}: ${day.views} views, ${day.visitors} visitors`}>
                        <span className="admin-bar-val">{day.views}</span>
                        <div className="admin-bar-track">
                          <div className="admin-bar-fill" style={{ height: `${pct}%` }} />
                        </div>
                        <span className="admin-bar-label">{day.label}</span>
                      </div>
                    );
                  })}
                </div>
              </article>

              <article className="admin-panel-card">
                <div className="admin-panel-head">
                  <h2>Top Visited Pages</h2>
                  <span>Most viewed routes</span>
                </div>
                {analytics.topPages.length === 0 ? (
                  <p className="admin-panel-empty">No visitor data recorded yet. Public page visits will appear here automatically.</p>
                ) : (
                  <ul className="admin-pages-list">
                    {analytics.topPages.map((page) => (
                      <li key={page.path}>
                        <strong>{page.path}</strong>
                        <span>{page.views} views · {page.visitors} visitors</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </section>
          ) : null}
        </>
      ) : null}

      <div className="admin-table-section">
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
        <div className="admin-table-meta">
          <span>Showing <strong>{visible.length}</strong> of {rows.length} enquiries</span>
          {(status || query || interest !== "All Interests") ? (
            <Link className="admin-clear-filter" href="/admin/enquiries" onClick={() => { setQuery(""); setInterest("All Interests"); }}>
              Reset filters
            </Link>
          ) : null}
        </div>
        <div className="admin-table">
          <div className="admin-row admin-row-head">
            <span>S.No</span><span>Name</span><span>Interested in</span><span>Budget</span><span>Preferred Date</span><span>Preferred Time</span><span>Status</span>
          </div>
          {visible.length === 0 ? <p className="admin-empty">No Enquiries match your current filters.</p> : visible.map((row, index) => (
            <Link className="admin-row" href={`/admin/enquiries/${row.id}`} key={row.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span><strong>{row.name}</strong><small>{row.phone}</small></span>
              <span>{row.interest}</span>
              <span>{row.budget || "Not discussed"}</span>
              <span>{formatDate(row.date)}</span>
              <span>{row.time}</span>
              <span><em className={`status status-${row.status.replace(" ", "")}`}>{row.status}</em></span>
            </Link>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
