"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const categories = ["All Categories", "Investment Insights", "Retail Business", "Corporate Offices", "Market Trends"];

export default function BlogsScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [menuUp, setMenuUp] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const tableRef = useRef(null);

  async function refresh() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/blogs");
      if (response.ok) setPosts(await response.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (!openMenuId) return;
    const onPointer = (event) => {
      if (tableRef.current && !tableRef.current.contains(event.target)) setOpenMenuId(null);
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

  const visible = useMemo(() => posts.filter((post) => {
    const matchesQuery = `${post.title} ${post.slug} ${post.author}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCategory = category === "All Categories" || post.category === category;
    return matchesQuery && matchesCategory;
  }), [posts, query, category]);

  async function toggleStatus(post) {
    setOpenMenuId(null);
    const nextStatus = post.status === "published" ? "draft" : "published";
    const response = await fetch(`/api/admin/blogs/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (response.ok) {
      const updated = await response.json();
      setPosts((current) => current.map((item) => (item.id === post.id ? updated : item)));
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/blogs/${deleteTarget.id}`, { method: "DELETE" });
      if (response.ok) {
        setPosts((current) => current.filter((item) => item.id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AdminShell
      title="Blogs & Insights"
      breadcrumbs={[{ label: "Blogs & Insights" }]}
      lede="Upload, edit, and publish articles shown on the Cantt Icon Blogs page."
      action={(
        <Link className="admin-add" href="/admin/blogs/new">
          <img src="/assets/admin-plus.svg" alt="" width="14" height="14" /> Upload New Blog
        </Link>
      )}
    >
      <section className="admin-table-card" ref={tableRef} aria-label="Blog posts">
        <div className="admin-table-toolbar">
          <div className="admin-table-title">
            <h2>Published &amp; Draft Articles</h2>
            <span>Showing <strong>{visible.length}</strong> of {posts.length}</span>
          </div>
          <div className="admin-tools">
            <label className="admin-search">
              <img src="/assets/admin-search.svg" alt="" width="16" height="16" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, slug, or author..." />
            </label>
            <label className="admin-select">
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
              <img src="/assets/admin-chevron.svg" alt="" width="8" height="4" />
            </label>
          </div>
        </div>
        <div className="admin-table">
          <div className="admin-row admin-blog-row admin-row-head">
            <span>Cover</span>
            <span>Article</span>
            <span>Category</span>
            <span>Author &amp; Date</span>
            <span>Status</span>
            <span>Action</span>
          </div>
          {loading ? (
            <p className="admin-empty">Loading blogs...</p>
          ) : visible.length === 0 ? (
            <p className="admin-empty">No blog posts match your filters.</p>
          ) : visible.map((post) => {
            const isMenuOpen = openMenuId === post.id;
            return (
              <div className="admin-row admin-blog-row" key={post.id}>
                <Link className="admin-blog-thumb" href={`/admin/blogs/${post.id}`}>
                  <img src={post.image || "/assets/blog-1.webp"} alt={post.title} />
                </Link>
                <Link className="admin-row-person" href={`/admin/blogs/${post.id}`}>
                  <span>
                    <strong>
                      {post.title}
                      {post.featured ? <em className="admin-featured-tag">Featured</em> : null}
                    </strong>
                    <small>/blogs/{post.slug} · {post.read}</small>
                  </span>
                </Link>
                <span><em className="admin-source-tag">{post.category}</em></span>
                <span>
                  <strong>{post.author}</strong>
                  <small>{post.date}</small>
                </span>
                <span>
                  <em className={`status ${post.status === "published" ? "status-New" : "status-Closed"}`}>
                    {post.status === "published" ? "Published" : "Draft"}
                  </em>
                </span>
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
                      setMenuUp(spaceBelow < 260 && rect.top > spaceBelow);
                      setOpenMenuId(post.id);
                    }}
                  >
                    Actions
                    <img src="/assets/admin-chevron.svg" alt="" width="8" height="4" />
                  </button>
                  {isMenuOpen ? (
                    <div className={`admin-row-menu${menuUp ? " is-up" : ""}`} role="menu">
                      <Link role="menuitem" href={`/admin/blogs/${post.id}`} onClick={() => setOpenMenuId(null)}>
                        Edit Blog
                      </Link>
                      {post.status === "published" ? (
                        <Link role="menuitem" href={`/blogs/${post.slug}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpenMenuId(null)}>
                          View on Site
                        </Link>
                      ) : null}
                      <button type="button" role="menuitem" onClick={() => toggleStatus(post)}>
                        {post.status === "published" ? "Move to Draft" : "Publish Now"}
                      </button>
                      <div className="admin-row-menu-divider" />
                      <button
                        type="button"
                        role="menuitem"
                        className="is-danger"
                        onClick={() => {
                          setOpenMenuId(null);
                          setDeleteTarget({ id: post.id, title: post.title });
                        }}
                      >
                        Delete Blog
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
        itemName={deleteTarget?.title}
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
