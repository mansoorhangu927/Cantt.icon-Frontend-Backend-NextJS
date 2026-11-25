"use client";

import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";

export default function ArticlePage({ post }) {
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
          <h1 className="display">{post.title}</h1>
          <div className="article-meta">
            <p>By {post.byline || post.author || "Editorial Desk"} <span>|</span> {post.published || post.date}{post.time ? <> <span>|</span> {post.time}</> : null}</p>
            <div className="share-row">
              <button type="button" aria-label="Share on Facebook" onClick={() => share("facebook")}><img src="/assets/share-facebook.svg" alt="" width="42" height="42" /></button>
              <button type="button" aria-label="Share on X" onClick={() => share("twitter")}>X</button>
              <button type="button" aria-label="Share on WhatsApp" onClick={() => share("whatsapp")}><img src="/assets/share-whatsapp.svg" alt="" width="42" height="42" /></button>
              <button type="button" aria-label="Copy link" onClick={() => share("link")}><img src="/assets/share-link.svg" alt="" width="42" height="42" /></button>
            </div>
          </div>
          <figure className="article-hero">
            <img src={post.hero || post.image} alt="" />
            {post.coords ? <figcaption><span />{post.coords}</figcaption> : null}
          </figure>
          {(post.body || []).map((block) => {
            if (block.type === "h2") return <h2 key={block.text}>{block.text}</h2>;
            if (block.type === "h3") return <h3 key={block.text}>{block.text}</h3>;
            if (block.type === "list") {
              return (
                <ul key={block.items.join()}>
                  {block.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              );
            }
            return <p className="lede" key={block.text}>{block.text}</p>;
          })}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
