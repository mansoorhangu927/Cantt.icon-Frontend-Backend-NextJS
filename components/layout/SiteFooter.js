import Link from "next/link";
import { MAP_URL } from "@/components/location/SiteMap";

const navigation = [
  { href: "/", label: "Project Overview" },
  { href: "/#location", label: "Strategic Location" },
  { href: "/#spaces", label: "Shops & Executive Suites" },
  { href: "/#amenities", label: "Building Amenities" },
  { href: "/#floor-plan", label: "Architectural Master Plan" },
  { href: "/payment-plan", label: "42-Month Payment Plan" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="footer-logo" href="/" aria-label="Cantt Icon">
          <img src="/assets/logo.png" alt="Cantt Icon Corporate Square" />
        </Link>
        <nav className="footer-nav" aria-label="Footer">
          <h2>Navigation</h2>
          {navigation.map((item) => (
            item.href
              ? <Link key={item.label} href={item.href}>{item.label}</Link>
              : <p key={item.label}>{item.label}</p>
          ))}
        </nav>
        <div>
          <h2>Developer Desk</h2>
          <p className="footer-name">Abbasin Builders &amp; Developers</p>
          <p>Pioneers in high-value commercial architecture, engineering governance, &amp; institutional property development.</p>
          <p className="footer-line"><img src="/assets/footer-pin.svg" alt="" width="14" height="14" />NTN: 8291410-4</p>
        </div>
        <div>
          <h2>Inquiries &amp; Visits</h2>
          <a className="footer-line" href={MAP_URL} target="_blank" rel="noopener noreferrer">
            <img src="/assets/footer-pin.svg" alt="" width="14" height="14" />Cantt Icon Corporate Square, Peshawar
          </a>
          <p>Main Commercial Boulevard, Cantonment District, Peshawar, Pakistan</p>
          <p className="footer-line"><img src="/assets/footer-call.svg" alt="" width="18" height="18" />0300-0999981</p>
          <p className="footer-line"><img src="/assets/footer-mail.svg" alt="" width="18" height="18" />inquiries@cantticon.com</p>
          <p className="footer-line"><img src="/assets/footer-clock.svg" alt="" width="18" height="18" />Mon – Sat: 09:00 AM – 07:00 PM</p>
          <div className="footer-social">
            <a href="https://www.facebook.com/cantticon" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <img src="/assets/icon-facebook.svg" alt="" width="16" height="16" />
            </a>
            <a href="https://www.instagram.com/cantticon/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img src="/assets/icon-instagram.svg" alt="" width="16" height="16" />
            </a>
            <a href="https://www.linkedin.com/company/cantt-icon-corporate-square" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src="/assets/icon-linkedin.svg" alt="" width="16" height="16" />
            </a>
          </div>
        </div>
      </div>
      <img className="footer-rule" src="/assets/footer-divider.svg" alt="" width="1280" height="1" />
      <p className="footer-copy">© 2025 Cantt Icon Corporate Square. Engineered &amp; Built by Abbasin Builders &amp; Developers. All Rights Reserved.</p>
    </footer>
  );
}
