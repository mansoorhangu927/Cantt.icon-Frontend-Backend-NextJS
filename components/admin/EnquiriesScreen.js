"use client";

import Link from "next/link";
import { useMemo, useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { deleteEnquiry, formatDate, loadEnquiries, STATUSES, updateEnquiry } from "@/lib/enquiries";

const interests = ["All Interests", "Corporate Office", "Commercial Shop", "Multiple / Both"];

const ranges = [
  { id: "today", label: "Today", title: "Today's Site Traffic", subtitle: "3-hour intervals across public routes" },
  { id: "weekly", label: "Weekly", title: "7-Day Site Traffic", subtitle: "Daily page views across public routes" },
  { id: "monthly", label: "Monthly", title: "30-Day Site Traffic", subtitle: "Daily page views over the last 30 days" },
  { id: "all", label: "All Time", title: "6-Month Site Traffic", subtitle: "Monthly page views across public routes" },
];

const pageLabels = {
  "/": "Home Page",
  "/about": "About Developer",
  "/amenities": "Amenities",
  "/floor-plan": "Floor Plans",
  "/payment-plan": "Payment Plan",
  "/blogs": "Blogs & Insights",
  "/visit": "Book a Site Visit",
};

function formatPageName(path) {
  if (pageLabels[path]) return pageLabels[path];
  if (path.startsWith("/blogs/")) {
    return `Blog: ${path.replace("/blogs/", "").replace(/-/g, " ")}`;
  }
  return path;
}

function getInitials(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?";
}

function TrafficChart({ series }) {
  const width = 640;
  const height = 180;
  const padLeft = 34;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 28;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const maxVal = Math.max(...series.map((item) => item.views), 4);
  const yMax = Math.ceil(maxVal / 4) * 4;
  const yTicks = [0, Math.round(yMax / 2), yMax];

  const points = series.map((item, idx) => {
    const x = series.length > 1
      ? padLeft + (idx / (series.length - 1)) * chartW
      : padLeft + chartW / 2;
    const y = padTop + chartH - (item.views / yMax) * chartH;
    return { ...item, x, y };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`
    : "";

  const labelStep = series.length > 12 ? 5 : 1;

  return (
    <div className="admin-chart-wrap">
      <svg viewBox={`0 0 ${width} ${height}`} className="admin-svg-chart" role="img" aria-label="Site traffic chart">
        <defs>
          <linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c39a66" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#c39a66" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = padTop + chartH - (tick / yMax) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#ece6dc"
                strokeDasharray={tick === 0 ? undefined : "4 4"}
              />
              <text x={padLeft - 8} y={y + 4} textAnchor="end" className="admin-chart-axis">
                {tick}
              </text>
            </g>
          );
        })}

        {areaPath ? <path d={areaPath} fill="url(#trafficFill)" /> : null}
        {linePath ? <path d={linePath} fill="none" stroke="#a4713d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /> : null}

        {points.map((pt, idx) => {
          const showLabel = idx % labelStep === 0 || idx === points.length - 1;
          return (
            <g key={pt.date}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={series.length > 14 ? 3 : 4.5}
                fill={pt.views > 0 ? "#1b2a41" : "#fff"}
                stroke="#a4713d"
                strokeWidth="2"
              >
                <title>{`${pt.date}: ${pt.views} views, ${pt.visitors} unique visitors`}</title>
              </circle>
              {pt.views > 0 && series.length <= 10 ? (
                <text x={pt.x} y={pt.y - 9} textAnchor="middle" className="admin-chart-val">
                  {pt.views}
                </text>
              ) : null}
              {showLabel ? (
                <text x={pt.x} y={height - 6} textAnchor="middle" className="admin-chart-axis">
                  {pt.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function EnquiriesScreen() {
  const params = useSearchParams();
  const status = params.get("status") || "";
  const [rows, setRows] = useState([]);
  const [range, setRange] = useState("weekly");
  const [analytics, setAnalytics] = useState(null);
  const [query, setQuery] = useState("");
  const [interest, setInterest] = useState("All Interests");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [menuUp, setMenuUp] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  const tableRef = useRef(null);

  useEffect(() => {
    const refresh = async () => setRows(await loadEnquiries());
    refresh();
    window.addEventListener("cantt-enquiries", refresh);
    return () => window.removeEventListener("cantt-enquiries", refresh);
  }, []);

  useEffect(() => {
    let stop = false;
    (async () => {
      const response = await fetch(`/api/admin/analytics?range=${encodeURIComponent(range)}`);
      if (response.ok && !stop) setAnalytics(await response.json());
    })();
    return () => { stop = true; };
  }, [range]);

  useEffect(() => {
    if (!openMenuId) return;
    const onPointer = (event) => {
      if (tableRef.current && !tableRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpenMenuId(null);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenuId]);

  const visible = useMemo(() => rows.filter((row) => {
    const haystack = `${row.name} ${row.phone} ${row.email}`.toLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLowerCase());
    const matchesStatus = !status || row.status === status;
    const matchesInterest = interest === "All Interests" || row.interest === interest;
    return matchesQuery && matchesStatus && matchesInterest;
  }), [rows, query, status, interest]);

  async function handleStatusChange(id, nextStatus) {
    setOpenMenuId(null);
    await updateEnquiry(id, { status: nextStatus });
    setRows((current) => current.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)));
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteEnquiry(deleteTarget.id);
      setRows((current) => current.filter((item) => item.id !== deleteTarget.id));
      setSelectedIds((current) => current.filter((id) => id !== deleteTarget.id));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  const allVisibleSelected = visible.length > 0 && visible.every((row) => selectedIds.includes(row.id));

  function toggleSelectAll() {
    const visibleIds = visible.map((row) => row.id);
    if (allVisibleSelected) {
      setSelectedIds((current) => current.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((current) => Array.from(new Set([...current, ...visibleIds])));
    }
  }

  function toggleSelectOne(id) {
    setSelectedIds((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  }

  async function handleBulkStatusChange(nextStatus) {
    if (!nextStatus || selectedIds.length === 0 || bulkBusy) return;
    setBulkBusy(true);
    try {
      await Promise.all(selectedIds.map((id) => updateEnquiry(id, { status: nextStatus })));
      setRows((current) => current.map((item) => (
        selectedIds.includes(item.id) ? { ...item, status: nextStatus } : item
      )));
      setSelectedIds([]);
    } finally {
      setBulkBusy(false);
    }
  }

  async function confirmBulkDelete() {
    if (selectedIds.length === 0 || bulkBusy) return;
    setDeleting(true);
    setBulkBusy(true);
    try {
      await Promise.all(selectedIds.map((id) => deleteEnquiry(id)));
      setRows((current) => current.filter((item) => !selectedIds.includes(item.id)));
      setSelectedIds([]);
      setBulkDeleteOpen(false);
    } finally {
      setDeleting(false);
      setBulkBusy(false);
    }
  }

  function exportCsv() {
    const header = ["S.No", "Name", "Phone", "Email", "Interested in", "Budget", "Source", "Preferred Date", "Preferred Time", "Status"];
    const body = visible.map((row, index) => [
      String(index + 1).padStart(2, "0"),
      row.name,
      row.phone,
      row.email,
      row.interest,
      row.budget,
      row.source || "Website",
      formatDate(row.date),
      row.time,
      row.status,
    ]);
    const csv = [header, ...body].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const file = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "enquiries.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const title = status ? `${status} Enquiries` : "Executive Dashboard";
  const activeRange = ranges.find((item) => item.id === range) || ranges[1];
  const newCount = rows.filter((row) => row.status === "New").length;
  const scheduledCount = rows.filter((row) => row.status === "Site Visit").length;
  const totalSeriesViews = analytics?.series?.reduce((sum, item) => sum + item.views, 0) || 0;
  const maxPageViews = analytics?.topPages?.length
    ? Math.max(...analytics.topPages.map((item) => item.views), 1)
    : 1;

  return (
    <AdminShell
      title={title}
      breadcrumbs={status ? [{ label: `${status} Enquiries` }] : []}
      lede="Real-time overview of website visitors, lead conversion, and commercial enquiries."
      action={(
        <div className="admin-head-actions">
          {!status ? (
            <div className="admin-range-tabs" role="tablist" aria-label="Visitor time range">
              {ranges.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={range === item.id}
                  className={range === item.id ? "is-active" : undefined}
                  onClick={() => setRange(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
          <button className="admin-export" type="button" onClick={exportCsv}>
            <img src="/assets/admin-export.svg" alt="" width="16" height="16" /> Export CSV
          </button>
          <Link className="admin-add" href="/admin/enquiries/new">
            <img src="/assets/admin-plus.svg" alt="" width="14" height="14" /> Add Enquiry
          </Link>
        </div>
      )}
    >
      {!status ? (
        <>
          <section className="admin-kpi-grid" aria-label="Site overview">
            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Unique Visitors ({activeRange.label})</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </i>
              </div>
              <strong>{analytics ? analytics.uniqueVisitors.toLocaleString() : "—"}</strong>
              <div className="admin-kpi-foot">
                <span className="admin-pill-badge">{analytics ? `+${analytics.todayVisitors} today` : "Loading"}</span>
              </div>
            </article>

            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Page Views ({activeRange.label})</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </i>
              </div>
              <strong>{analytics ? analytics.totalPageViews.toLocaleString() : "—"}</strong>
              <div className="admin-kpi-foot">
                <span className="admin-pill-badge">{analytics ? `+${analytics.todayPageViews} today` : "Loading"}</span>
              </div>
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
              <strong>{rows.length.toLocaleString()}</strong>
              <div className="admin-kpi-foot">
                <span className="admin-pill-badge is-green">{newCount} new</span>
                <small>{scheduledCount} site visits</small>
              </div>
            </article>

            <article className="admin-kpi-card">
              <div className="admin-kpi-top">
                <span>Conversion Rate</span>
                <i className="admin-kpi-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                  </svg>
                </i>
              </div>
              <strong>{analytics ? `${analytics.conversionRate}%` : "—"}</strong>
              <div className="admin-kpi-foot">
                <small>{activeRange.label} visitors → enquiries</small>
              </div>
            </article>
          </section>

          <section className="admin-pipeline" aria-label="Enquiry pipeline">
            {STATUSES.map((item) => {
              const qty = rows.filter((row) => row.status === item).length;
              const share = rows.length > 0 ? Math.round((qty / rows.length) * 100) : 0;
              return (
                <Link className="admin-pipeline-item" key={item} href={`/admin/enquiries?status=${encodeURIComponent(item)}`}>
                  <div className="admin-pipeline-top">
                    <em className={`status status-${item.replace(" ", "")}`}>{item}</em>
                    <span>{share}%</span>
                  </div>
                  <strong>{qty}</strong>
                </Link>
              );
            })}
          </section>

          {analytics ? (
            <section className="admin-analytics-grid" aria-label="Visitor insights">
              <article className="admin-panel-card">
                <div className="admin-panel-head">
                  <div>
                    <h2>{activeRange.title}</h2>
                    <span>{activeRange.subtitle}</span>
                  </div>
                  <strong className="admin-panel-stat">{totalSeriesViews} views</strong>
                </div>
                <TrafficChart series={analytics.series || []} />
              </article>

              <article className="admin-panel-card">
                <div className="admin-panel-head">
                  <div>
                    <h2>Top Visited Pages ({activeRange.label})</h2>
                    <span>Most engaged sections on the site</span>
                  </div>
                  <strong className="admin-panel-stat">{analytics.topPages.length} routes</strong>
                </div>
                {analytics.topPages.length === 0 ? (
                  <p className="admin-panel-empty">No visitor data recorded for this period yet.</p>
                ) : (
                  <ul className="admin-pages-list">
                    {analytics.topPages.slice(0, 5).map((page) => {
                      const pct = Math.max(Math.round((page.views / maxPageViews) * 100), 6);
                      return (
                        <li key={page.path}>
                          <div className="admin-page-row">
                            <div className="admin-page-name">
                              <strong>{formatPageName(page.path)}</strong>
                              <small>{page.path}</small>
                            </div>
                            <span>{page.views} views · {page.visitors} visitors</span>
                          </div>
                          <div className="admin-page-bar">
                            <div style={{ width: `${pct}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            </section>
          ) : null}
        </>
      ) : null}

      <section className="admin-table-card" aria-label="Enquiries list" ref={tableRef}>
        <div className="admin-table-toolbar">
          <div className="admin-table-title">
            <h2>{status ? `${status} Requests` : "Recent Enquiries"}</h2>
            <span>Showing <strong>{visible.length}</strong> of {rows.length}</span>
          </div>
          <div className="admin-tools">
            <label className="admin-search">
              <img src="/assets/admin-search.svg" alt="" width="16" height="16" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone or email..." />
            </label>
            <label className="admin-select">
              <select value={interest} onChange={(event) => setInterest(event.target.value)}>
                {interests.map((item) => <option key={item}>{item}</option>)}
              </select>
              <img src="/assets/admin-chevron.svg" alt="" width="8" height="4" />
            </label>
            {(status || query || interest !== "All Interests") ? (
              <Link className="admin-clear-btn" href="/admin/enquiries" onClick={() => { setQuery(""); setInterest("All Interests"); }}>
                Reset
              </Link>
            ) : null}
          </div>
        </div>
        {selectedIds.length > 0 ? (
          <div className="admin-bulk-bar" role="region" aria-label="Bulk actions">
            <span className="admin-bulk-count">
              <strong>{selectedIds.length}</strong> {selectedIds.length === 1 ? "enquiry" : "enquiries"} selected
            </span>
            <div className="admin-bulk-actions">
              <label className="admin-select admin-bulk-select">
                <select
                  aria-label="Bulk change status"
                  value=""
                  disabled={bulkBusy}
                  onChange={(event) => handleBulkStatusChange(event.target.value)}
                >
                  <option value="" disabled>Change Status...</option>
                  {STATUSES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
                <img src="/assets/admin-chevron.svg" alt="" width="8" height="4" />
              </label>
              <button
                type="button"
                className="admin-bulk-delete"
                disabled={bulkBusy}
                onClick={() => setBulkDeleteOpen(true)}
              >
                Delete Selected
              </button>
              <button
                type="button"
                className="admin-bulk-clear"
                disabled={bulkBusy}
                onClick={() => setSelectedIds([])}
              >
                Clear
              </button>
            </div>
          </div>
        ) : null}
        <div className="admin-table">
          <div className="admin-row admin-row-head">
            <label className="admin-check" aria-label="Select all visible enquiries">
              <input
                type="checkbox"
                checked={allVisibleSelected}
                onChange={toggleSelectAll}
              />
            </label>
            <span>#</span>
            <span>Visitor</span>
            <span>Interested In</span>
            <span>Budget</span>
            <span>Visit Schedule</span>
            <span>Source</span>
            <span>Status</span>
            <span>Action</span>
          </div>
          {visible.length === 0 ? <p className="admin-empty">No enquiries match your current filters.</p> : visible.map((row, index) => {
            const isMenuOpen = openMenuId === row.id;
            const isSelected = selectedIds.includes(row.id);
            return (
              <div className={`admin-row${isSelected ? " is-selected" : ""}`} key={row.id}>
                <label className="admin-check" aria-label={`Select enquiry from ${row.name}`}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelectOne(row.id)}
                  />
                </label>
                <span className="admin-row-num">{String(index + 1).padStart(2, "0")}</span>
                <Link className="admin-row-person" href={`/admin/enquiries/${row.id}`}>
                  <i className="admin-row-avatar" aria-hidden="true">{getInitials(row.name)}</i>
                  <span>
                    <strong>{row.name}</strong>
                    <small>{row.phone} · {row.email}</small>
                  </span>
                </Link>
                <span>{row.interest}</span>
                <span>{row.budget || "Not discussed"}</span>
                <span>
                  <strong>{formatDate(row.date)}</strong>
                  <small>{row.time || "Flexible"}</small>
                </span>
                <span><em className="admin-source-tag">{row.source || "Website"}</em></span>
                <span><em className={`status status-${row.status.replace(" ", "")}`}>{row.status}</em></span>
                <div className="admin-row-actions">
                  <button
                    type="button"
                    className="admin-row-action-btn"
                    aria-expanded={isMenuOpen}
                    aria-haspopup="menu"
                    onClick={(event) => {
                      if (isMenuOpen) {
                        setOpenMenuId(null);
                        return;
                      }
                      const rect = event.currentTarget.getBoundingClientRect();
                      const spaceBelow = window.innerHeight - rect.bottom;
                      setMenuUp(spaceBelow < 360 && rect.top > spaceBelow);
                      setOpenMenuId(row.id);
                    }}
                  >
                    Actions
                    <img src="/assets/admin-chevron.svg" alt="" width="8" height="4" />
                  </button>
                  {isMenuOpen ? (
                    <div className={`admin-row-menu${menuUp ? " is-up" : ""}`} role="menu">
                      <Link role="menuitem" href={`/admin/enquiries/${row.id}`} onClick={() => setOpenMenuId(null)}>
                        View Details
                      </Link>
                      <Link role="menuitem" href={`/admin/enquiries/${row.id}?edit=1`} onClick={() => setOpenMenuId(null)}>
                        Edit Enquiry
                      </Link>
                      <div className="admin-row-menu-divider" />
                      <p className="admin-row-menu-label">Change Status</p>
                      {STATUSES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          role="menuitem"
                          className={row.status === item ? "is-current" : undefined}
                          onClick={() => handleStatusChange(row.id, item)}
                        >
                          <i className={`admin-status-dot status-${item.replace(" ", "")}`} aria-hidden="true" />
                          {item}
                        </button>
                      ))}
                      <div className="admin-row-menu-divider" />
                      <button
                        type="button"
                        role="menuitem"
                        className="is-danger"
                        onClick={() => {
                          setOpenMenuId(null);
                          setDeleteTarget({ id: row.id, name: row.name });
                        }}
                      >
                        Delete Enquiry
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.name}
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
      <ConfirmDeleteModal
        open={bulkDeleteOpen}
        count={selectedIds.length}
        itemName={selectedIds.length === 1 ? rows.find((item) => item.id === selectedIds[0])?.name : undefined}
        deleting={deleting}
        onCancel={() => setBulkDeleteOpen(false)}
        onConfirm={confirmBulkDelete}
      />
    </AdminShell>
  );
}
