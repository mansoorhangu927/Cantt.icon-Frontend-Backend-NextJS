"use client";

import Link from "next/link";
import { useState } from "react";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import { blogFilters, posts } from "@/lib/posts";

const recent = [
  { title: "What Makes a Corporate Office a Strong Business Address?", date: "Sept 21, 2026", read: "5 min read", image: "/assets/blog-1.webp", slug: "corporate-office-address" },
  { title: "What Makes a Corporate Office a Strong Business Address?", date: "Sept 21, 2026", read: "5 min read", image: "/assets/blog-2.webp", slug: "corporate-office-address" },
  { title: "What Makes a Corporate Office a Strong Business Address?", date: "Sept 21, 2026", read: "5 min read", image: "/assets/blog-3.webp", slug: "corporate-office-address" },
  { title: "What Makes a Corporate Office a Strong Business Address?", date: "Sept 21, 2026", read: "5 min read", image: "/assets/blog-4.webp", slug: "corporate-office-address" },
];

export default function BlogsPage() {
  const [filter, setFilter] = useState("All Insights");
  const featured = posts.find((post) => post.featured);
  const showFeatured = filter === "All Insights" || filter === featured.category;

  return (
    <>
      <header className="light-page">
        <SiteNav />
      </header>
      <main className="section">
        <div className="wrap">
          <div className="blog-intro">
            <div>
              <p className="eyebrow">Blogs &amp; Insights</p>
              <h1 className="display">Cantt Icon Updates &amp; Insights</h1>
            </div>
            <p className="lede">Practical insights on commercial real estate, corporate business growth, Peshawar Cantt dynamics, and institutional investment opportunities.</p>
          </div>
          <div className="plan-switch blog-filters">
            {blogFilters.map((item) => (
              <button key={item} className="btn" type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          {showFeatured ? (
            <article className="feature-story">
              <img src={featured.image} alt="" />
              <div>
                <p className="eyebrow">{featured.read}</p>
                <h2><Link href={`/blogs/${featured.slug}`}>{featured.title}</Link></h2>
                <p className="lede">{featured.excerpt}</p>
                <p className="author"><span>ED</span>{featured.author}<small>{featured.date} . {featured.role}</small></p>
              </div>
            </article>
          ) : null}
          <div className="recent-head">
            <h2 className="display">Recent Publications</h2>
            <p>Showing 6 of 24 published articles</p>
          </div>
          <div className="blog-grid">
            {recent
              .filter(() => filter === "All Insights" || filter === "Corporate Offices")
              .map((post, index) => (
                <Link className="blog-card" href={`/blogs/${post.slug}`} key={`${post.image}-${index}`}>
                  <img src={post.image} alt="" />
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.date} · {post.read}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
