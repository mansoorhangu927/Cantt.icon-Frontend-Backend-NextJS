"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { STATUSES } from "@/lib/enquiries";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function formatToday() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

let cachedUser = null;
let cachedRows = [];
let hasLoadedSession = false;

export function AdminShell({ title, lede, action, breadcrumbs = [], children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [rows, setRows] = useState(cachedRows);
  const [user, setUser] = useState(cachedUser);
  const [ready, setReady] = useState(hasLoadedSession);
  const [filter, setFilter] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    let stop = false;
    const refresh = async () => {
      const response = await fetch("/api/enquiries");
      if (response.ok && !stop) {
        const data = await response.json();
        cachedRows = data;
        setRows(data);
      }
    };
    const refreshSession = async () => {
      const session = await fetch("/api/admin/session");
      if (!session.ok) {
        cachedUser = null;
        hasLoadedSession = false;
        router.replace("/admin/login");
        return false;
      }
      const data = await session.json().catch(() => ({}));
      if (!stop && data.user) {
        cachedUser = data.user;
        hasLoadedSession = true;
        setUser(data.user);
      }
      return true;
    };

    (async () => {
      const ok = await refreshSession();
      if (!ok) return;
      if (!stop) {
        hasLoadedSession = true;
        setReady(true);
      }
      await refresh();
    })();

    const onProfileUpdated = (event) => {
      if (event.detail) {
        cachedUser = event.detail;
        setUser(event.detail);
      } else {
        refreshSession();
      }
    };

    window.addEventListener("cantt-enquiries", refresh);
    window.addEventListener("cantt-admin-profile", onProfileUpdated);
    return () => {
      stop = true;
      window.removeEventListener("cantt-enquiries", refresh);
      window.removeEventListener("cantt-admin-profile", onProfileUpdated);
    };
  }, [router]);

  useEffect(() => {
    setFilter(new URLSearchParams(window.location.search).get("status") || "");
    setMenuOpen(false);
    setSideOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !sideOpen) return;
    const onPointer = (event) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSideOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, sideOpen]);

  if (!ready) {
    return (
      <div className="admin-boot-loader" role="status" aria-live="polite">
        <div className="admin-spinner" aria-hidden="true" />
        <p>Loading Cantt Icon Admin...</p>
      </div>
    );
  }

  const count = (status) => rows.filter((row) => row.status === status).length;
  const newCount = count("New");
  const allActive = pathname === "/admin/enquiries" && !filter;
  const displayName = user?.name || "Admin";
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "AD";

  async function logout() {
    cachedUser = null;
    cachedRows = [];
    hasLoadedSession = false;
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <div className="admin-app">
      {sideOpen ? (
        <div
          className="admin-side-backdrop"
          aria-hidden="true"
          onClick={() => setSideOpen(false)}
        />
      ) : null}
      <aside className={`admin-side${sideOpen ? " is-open" : ""}`} aria-label="Sidebar">
        <div className="admin-side-head">
          <Link className="admin-logo" href="/admin/enquiries" aria-label="Cantt Icon Corporate Square">
            <img src="/assets/logo.png" alt="Cantt Icon Corporate Square" />
          </Link>
          <button
            type="button"
            className="admin-side-toggle"
            aria-label="Close navigation"
            onClick={() => setSideOpen(false)}
          >
            ✕
          </button>
        </div>
        <div className="admin-side-body">
          <nav aria-label="Admin navigation">
            <p className="admin-nav-label">Overview</p>
            <Link className={allActive ? "is-active" : undefined} href="/admin/enquiries">
              <span className="admin-nav-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                Dashboard
              </span>
              <span className="admin-nav-count">{rows.length}</span>
            </Link>
            <p className="admin-nav-label">Enquiry Status</p>
            {STATUSES.map((status) => (
              <Link
                key={status}
                className={filter === status ? "is-active" : undefined}
                href={`/admin/enquiries?status=${encodeURIComponent(status)}`}
              >
                <span className="admin-nav-item">
                  <i className={`admin-status-dot status-${status.replace(" ", "")}`} aria-hidden="true" />
                  {status}
                </span>
                <span className="admin-nav-count">{count(status)}</span>
              </Link>
            ))}
            {/* <p className="admin-nav-label">Content</p>
            <Link className={pathname.startsWith("/admin/blogs") ? "is-active" : undefined} href="/admin/blogs">
              <span className="admin-nav-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
                Blogs &amp; Insights
              </span>
            </Link> */}
            <p className="admin-nav-label">Account</p>
            <Link className={pathname === "/admin/profile" ? "is-active" : undefined} href="/admin/profile">
              <span className="admin-nav-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c1.8-3.6 5-5 8-5s6.2 1.4 8 5" />
                </svg>
                Profile &amp; Password
              </span>
            </Link>
          </nav>
          <div className="admin-side-foot">
            <button type="button" className="admin-side-logout" onClick={logout}>
              <img src="/assets/admin-logout.svg" alt="" width="18" height="18" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-top">
          <div className="admin-top-left">
            <button
              type="button"
              className="admin-top-menu"
              aria-expanded={sideOpen}
              aria-label="Open sidebar navigation"
              onClick={() => setSideOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div className="admin-top-greeting">
              <p>{getGreeting()}, {displayName}</p>
              <span className="admin-top-date">{formatToday()}</span>
            </div>
          </div>
          <div className="admin-top-actions">
            <Link className="admin-top-site" href="/" target="_blank" rel="noopener noreferrer" title="Open public website">
              <span>Live Site</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M14 3h7v7" />
                <path d="M10 14L21 3" />
                <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
              </svg>
            </Link>
            <Link className="admin-bell" href="/admin/enquiries?status=New" title={`${newCount} new enquiries`}>
              <img src="/assets/admin-bell.svg" alt="New enquiries" width="20" height="20" />
              {newCount > 0 ? <em className="admin-bell-badge">{newCount}</em> : null}
            </Link>
            <div className="admin-user-menu" ref={menuRef}>
              <button
                type="button"
                className="admin-user-trigger"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span className="admin-avatar-initials" aria-hidden="true">{initials}</span>
                <span className="admin-user-meta">
                  <strong>{displayName}</strong>
                  <small>{user?.email || user?.role || "admin"}</small>
                </span>
                <img className="admin-user-caret" src="/assets/admin-chevron.svg" alt="" width="10" height="6" />
              </button>
              {menuOpen ? (
                <div className="admin-dropdown" role="menu">
                  <div className="admin-dropdown-head">
                    <strong>{displayName}</strong>
                    <span>{user?.email}</span>
                  </div>
                  <Link role="menuitem" href="/admin/profile" onClick={() => setMenuOpen(false)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c1.8-3.6 5-5 8-5s6.2 1.4 8 5" />
                    </svg>
                    Profile &amp; Password
                  </Link>
                  <button type="button" role="menuitem" className="is-danger" onClick={logout}>
                    <img src="/assets/admin-logout.svg" alt="" width="15" height="15" />
                    Log out
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>
        <div className="admin-body">
          <div className="admin-head">
            <div>
              {breadcrumbs.length > 0 ? (
                <nav className="admin-breadcrumbs" aria-label="Breadcrumb">
                  <ol>
                    {[{ label: "Dashboard", href: "/admin/enquiries" }, ...breadcrumbs].map((crumb, index, list) => {
                      const isLast = index === list.length - 1;
                      return (
                        <li key={`${crumb.label}-${index}`}>
                          {isLast ? (
                            <span aria-current="page">{crumb.label}</span>
                          ) : crumb.onClick ? (
                            <button type="button" onClick={crumb.onClick}>{crumb.label}</button>
                          ) : crumb.href ? (
                            <Link href={crumb.href}>{crumb.label}</Link>
                          ) : (
                            <span>{crumb.label}</span>
                          )}
                          {!isLast ? (
                            <svg className="admin-breadcrumb-sep" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="m9 18 6-6-6-6" />
                            </svg>
                          ) : null}
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              ) : null}
              <h1>{title}</h1>
              {lede ? <p>{lede}</p> : null}
            </div>
            {action}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
