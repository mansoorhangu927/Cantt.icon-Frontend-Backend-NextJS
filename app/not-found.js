import Link from "next/link";
import SiteNav from "@/components/layout/SiteNav";

export default function NotFound() {
  return (
    <div className="missing">
      <SiteNav />
      <main>
        <p className="kicker">404</p>
        <h1>This page is not on the site.</h1>
        <p>The address may be mistyped, or the page may have moved. The project is still here.</p>
        <Link className="btn" href="/">Back to homepage</Link>
      </main>
    </div>
  );
}
