"use client";

import Link from "next/link";
import { useState } from "react";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import { ExploreCta } from "@/components/ui/CtaBand";

function normalizeArticleHtml(html) {
  return String(html || "").replace(/&nbsp;|\u00a0/gi, " ");
}

export default function ArticlePage({ post, morePosts = [] }) {
  const [copied, setCopied] = useState(false);
  function share(kind) {
    const url = window.location.href;
    const text = post.title;
    const targets = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    };
    if (kind === "link") {
      navigator.clipboard?.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return;
    }
    window.open(targets[kind], "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <header className="light-page">
        <SiteNav />
      </header>
      <main className="section">
        <article className="wrap article">
          <div className="article-top">
            <Link className="article-back" href="/blogs">← Back to Blogs &amp; Insights</Link>
            {post.category ? <p className="eyebrow">{post.category}{post.read ? ` · ${post.read}` : ""}</p> : null}
          </div>
          <h1 className="display">{post.title}</h1>
          <div className="article-meta">
            <p>By {post.byline || post.author || "Editorial Desk"} <span>|</span> {post.published || post.date}{post.time ? <> <span>|</span> {post.time}</> : null}</p>
            <div className="share-row">
              <button type="button" aria-label="Share on Facebook" onClick={() => share("facebook")}><img src="/assets/share-facebook.svg" alt="" width="42" height="42" /></button>
              <button type="button" aria-label="Share on X" onClick={() => share("twitter")}><img src="/assets/share-x.svg" alt="" width="42" height="42" /></button>
              <button type="button" aria-label="Share on WhatsApp" onClick={() => share("whatsapp")}><img src="/assets/share-whatsapp.svg" alt="" width="42" height="42" /></button>
              <button type="button" aria-label="Copy link" title="Copy link" onClick={() => share("link")}><img src="/assets/share-link.svg" alt="" width="42" height="42" /></button>
              {copied ? <span className="share-copied">Copied</span> : null}
            </div>
          </div>
          <figure className="article-hero">
            <img src={post.hero || post.image} alt={post.title} />
            {post.coords ? <figcaption><span />{post.coords}</figcaption> : null}
          </figure>
          {(post.body || []).map((block, index) => {
            if (block.type === "html") {
              return <div className="article-html" key={index} dangerouslySetInnerHTML={{ __html: normalizeArticleHtml(block.html) }} />;
            }
            if (block.type === "h2") return <h2 key={`${index}-${block.text}`}>{block.text}</h2>;
            if (block.type === "h3") return <h3 key={`${index}-${block.text}`}>{block.text}</h3>;
            if (block.type === "list") {
              return (
                <ul key={index}>
                  {block.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              );
            }
            return <p className="lede" key={`${index}-${block.text.slice(0, 24)}`}>{block.text}</p>;
          })}
          {morePosts.length > 0 ? (
            <section className="article-more" aria-label="More insights">
              <div className="recent-head">
                <h2 className="display">More Insights</h2>
                <Link className="article-back" href="/blogs">View All Articles →</Link>
              </div>
              <div className="blog-grid">
                {morePosts.map((item) => (
                  <Link className="blog-card" href={`/blogs/${item.slug}`} key={item.slug}>
                    <img src={item.image} alt={item.title} />
                    <div>
                      <span className="blog-tag">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p>{item.date} · {item.read}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>
      </main>
      <ExploreCta />
      <SiteFooter />
    </>
  );
}
