"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Overview" },
  { href: "/about", label: "About Developer" },
  { href: "/amenities", label: "Amenities" },
  { href: "/floor-plan", label: "Floor Plan" },
  { href: "/payment-plan", label: "Payment Plan" },
  // { href: "/blogs", label: "Blogs" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className={`nav${open ? " is-open" : ""}`}>
      <Link className="logo" href="/" aria-label="Cantt Icon" onClick={() => setOpen(false)}>
        <img src="/assets/logo.png" alt="Cantt Icon" />
      </Link>
      <div className="nav-links" id="navLinks">
        {links.map((link) => {
          if (!link.href) {
            return (
              <a key={link.label} href="#overview" aria-disabled="true" onClick={(event) => { event.preventDefault(); setOpen(false); }}>
                {link.label}
              </a>
            );
          }
          const active = link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link key={link.href} className={active ? "active" : undefined} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
              {active ? <img src="/assets/nav-underline.svg" alt="" width="51" height="1" /> : null}
            </Link>
          );
        })}
        <Link className="btn btn-nav btn-nav-panel" href="/visit" onClick={() => setOpen(false)}>
          Book a Site Visit <img src="/assets/arrow-sm.svg" alt="" width="12" height="12" />
        </Link>
      </div>
      <Link className="btn btn-nav" href="/visit" onClick={() => setOpen(false)}>
        Book a Site Visit <img src="/assets/arrow-sm.svg" alt="" width="12" height="12" />
      </Link>
      <button className="menu-btn" type="button" aria-expanded={open} aria-controls="navLinks" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
        {open ? (
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M3.5 3.5l11 11M14.5 3.5l-11 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
            <path d="M1 1.5h16M1 7h16M1 12.5h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </nav>
  );
}
