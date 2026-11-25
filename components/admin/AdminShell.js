"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { STATUSES } from "@/lib/enquiries";

export function AdminShell({ title, lede, action, children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [rows, setRows] = useState([]);
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    let stop = false;
    const refresh = async () => {
      const response = await fetch("/api/enquiries");
      if (response.ok && !stop) setRows(await response.json());
    };
    (async () => {
      const session = await fetch("/api/admin/session");
      if (!session.ok) {
        router.replace("/admin/login");
        return;
      }
      await refresh();
      if (!stop) setReady(true);
    })();
    window.addEventListener("cantt-enquiries", refresh);
    return () => {
      stop = true;
      window.removeEventListener("cantt-enquiries", refresh);
    };
  }, [router]);

  useEffect(() => {
    setFilter(new URLSearchParams(window.location.search).get("status") || "");
  }, [pathname]);

  if (!ready) return null;

  const count = (status) => rows.filter((row) => row.status === status).length;
  const allActive = pathname === "/admin/enquiries" && !filter;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <div className="admin-app">
      <aside className="admin-side">
        <div>
          <Link className="admin-logo" href="/admin/enquiries" aria-label="Cantt Icon Corporate Square">
            <img src="/assets/logo.png" alt="Cantt Icon Corporate Square" />
          </Link>
          <nav>
            <Link className={allActive ? "is-active" : undefined} href="/admin/enquiries">
              All Enquiries <span>{rows.length}</span>
            </Link>
            <p>Status</p>
            {STATUSES.map((status) => (
              <Link key={status} className={filter === status ? "is-active" : undefined} href={`/admin/enquiries?status=${encodeURIComponent(status)}`}>
                {status} <span>{count(status)}</span>
              </Link>
            ))}
          </nav>
        </div>
        <button type="button" onClick={logout}>
          <img src="/assets/admin-logout.svg" alt="" width="19" height="20" />
          Log out
        </button>
      </aside>
      <div className="admin-main">
        <header className="admin-top">
          <p>Good Morning, Admin</p>
          <div>
            <span className="admin-bell"><img src="/assets/admin-bell.svg" alt="" width="24" height="24" /></span>
            <img className="admin-avatar" src="/assets/admin-avatar.png" alt="" width="50" height="50" />
          </div>
        </header>
        <div className="admin-body">
          <div className="admin-head">
            <div>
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
