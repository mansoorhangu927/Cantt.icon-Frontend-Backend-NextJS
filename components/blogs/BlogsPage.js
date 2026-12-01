"use client";

import Link from "next/link";
import { useState } from "react";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import { ExploreCta } from "@/components/ui/CtaBand";
import { blogFilters, posts as fallbackPosts } from "@/lib/posts";

export default function BlogsPage({ initialPosts }) {
  const posts = initialPosts && initialPosts.length > 0 ? initialPosts : fallbackPosts;
  const [filter, setFilter] = useState("All Insights");
  const featured = posts.find((post) => post.featured) || posts[0];
  const recentPosts = posts.filter((post) => post.slug !== featured?.slug);
  const showFeatured = Boolean(featured) && (filter === "All Insights" || filter === featured.category);
  const visibleRecent = recentPosts.filter((post) => filter === "All Insights" || post.category === filter);
  const totalShown = (showFeatured ? 1 : 0) + visibleRecent.length;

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
          <div className="plan-switch blog-filters" role="tablist" aria-label="Blog categories">
            {blogFilters.map((item) => (
              <button key={item} className="btn" type="button" role="tab" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          {showFeatured ? (
            <article className="feature-story">
              <Link className="feature-media" href={`/blogs/${featured.slug}`}>
                <img src={featured.image} alt={featured.title} />
                {featured.coords ? (
                  <span className="feature-coords">
                    <span className="feature-coords-dot" aria-hidden="true" />
                    {featured.coords}
                  </span>
                ) : null}
              </Link>
              <div>
                <p className="eyebrow">{featured.category} · {featured.read}</p>
                <h2><Link href={`/blogs/${featured.slug}`}>{featured.title}</Link></h2>
                <p className="lede">{featured.excerpt}</p>
                <p className="author"><span>ED</span>{featured.author}<small>{featured.date} . {featured.role}</small></p>
              </div>
            </article>
          ) : null}
          <div className="recent-head">
            <h2 className="display">Recent Publications</h2>
            <p>Showing {totalShown} of {posts.length} published articles</p>
          </div>
          {visibleRecent.length > 0 ? (
            <div className="blog-grid">
              {visibleRecent.map((post) => (
                <Link className="blog-card" href={`/blogs/${post.slug}`} key={post.slug}>
                  <img src={post.image} alt={post.title} />
                  <div>
                    <span className="blog-tag">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p className="blog-card-meta">
                      <span>{post.date}</span>
                      <span>• {post.read}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            !showFeatured ? <p className="lede">No articles published in this category yet.</p> : null
          )}
        </div>
      </main>
      <ExploreCta />
      <SiteFooter />
    </>
  );
}
