"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <div className="admin-quill-loading">Loading rich text editor...</div>,
});

const categories = ["Investment Insights", "Retail Business", "Corporate Offices", "Market Trends"];

function toSlug(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function blocksToHtml(blocks) {
  if (!Array.isArray(blocks)) return "";
  return blocks
    .map((block) => {
      if (block.type === "html") return block.html || "";
      if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
      if (block.type === "h3") return `<h3>${escapeHtml(block.text)}</h3>`;
      if (block.type === "list") {
        const items = (block.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
        return `<ul>${items}</ul>`;
      }
      return `<p>${escapeHtml(block.text)}</p>`;
    })
    .join("");
}

function toDateInputValue(value) {
  if (!value) return new Date().toLocaleDateString("en-CA");
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString("en-CA");
  }
  return new Date().toLocaleDateString("en-CA");
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function BlogForm({ blogId = null }) {
  const router = useRouter();
  const isEdit = Boolean(blogId);
  const coverInputRef = useRef(null);
  const inlineImageInputRef = useRef(null);

  const [loading, setLoading] = useState(isEdit);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [category, setCategory] = useState("Investment Insights");
  const [read, setRead] = useState("5 min read");
  const [author, setAuthor] = useState("Editorial Desk");
  const [byline, setByline] = useState("Editorial Desk");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState("draft");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");

  const [editorMode, setEditorMode] = useState("visual");
  const [fullscreen, setFullscreen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const quillModules = useMemo(
    () => ({
      toolbar: [
        [{ header: [2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ color: [] }, { background: [] }],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ align: [] }],
        ["blockquote", "code-block", "link"],
        ["clean"],
      ],
    }),
    [],
  );

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  useEffect(() => {
    if (!isEdit) {
      setDate(new Date().toLocaleDateString("en-CA"));
      return;
    }
    (async () => {
      try {
        const response = await fetch(`/api/admin/blogs/${blogId}`);
        if (!response.ok) {
          setError("Blog post not found.");
          return;
        }
        const post = await response.json();
        setTitle(post.title || "");
        setSlug(post.slug || "");
        setSlugTouched(true);
        setCategory(post.category || "Investment Insights");
        setRead(post.read || "5 min read");
        setAuthor(post.author || "Editorial Desk");
        setByline(post.byline || post.author || "Editorial Desk");
        setDate(toDateInputValue(post.date));
        setImage(post.image || "");
        setExcerpt(post.excerpt || "");
        setContent(blocksToHtml(post.body));
        setFeatured(Boolean(post.featured));
        setStatus(post.status || "published");
        setMetaTitle(post.metaTitle || "");
        setMetaDescription(post.metaDescription || "");
      } finally {
        setLoading(false);
      }
    })();
  }, [isEdit, blogId]);

  async function uploadFile(file) {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "Image upload failed.");
    }
    return data.url;
  }

  async function handleCoverUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setImage(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleInlineImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setContent((prev) => `${prev}<p><img src="${url}" alt="${escapeHtml(title || "Blog image")}" /></p>`);
      setEditorMode("visual");
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  const plainText = stripHtml(content);
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const charCount = plainText.length;
  const estMinutes = Math.max(1, Math.ceil(wordCount / 200));

  async function saveBlog(targetStatus) {
    if (!title.trim() || !excerpt.trim()) {
      setError("Blog Title and Excerpt are required.");
      return;
    }
    if (!plainText) {
      setError("Please write blog body content before saving.");
      return;
    }
    setError("");
    setSaving(true);
    const finalStatus = targetStatus || status;
    try {
      const endpoint = isEdit ? `/api/admin/blogs/${blogId}` : "/api/admin/blogs";
      const method = isEdit ? "PATCH" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug: slug || toSlug(title),
          category,
          read,
          author,
          byline,
          date: formatDisplayDate(date),
          image: image || "/assets/blog-1.webp",
          hero: image || "/assets/blog-1.webp",
          excerpt,
          content,
          featured,
          status: finalStatus,
          metaTitle,
          metaDescription,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Could not save blog post.");
        return;
      }
      router.push("/admin/blogs");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title={isEdit ? "Edit Blog" : "Add New Blog"}
      breadcrumbs={[{ label: "Blogs & Insights", href: "/admin/blogs" }, { label: isEdit ? "Edit Blog" : "Add New Blog" }]}
      lede="Create, optimize for SEO, and publish articles to the Cantt Icon Blogs page."
      action={(
        <div className="admin-head-actions">
          <Link className="admin-back" href="/admin/blogs">Cancel</Link>
          <button
            type="button"
            className="admin-export"
            disabled={saving || uploading}
            onClick={() => saveBlog("draft")}
          >
            {saving ? "Saving..." : "Save Draft"}
          </button>
          <button
            type="button"
            className="admin-add"
            disabled={saving || uploading}
            onClick={() => saveBlog("published")}
          >
            {saving ? "Publishing..." : isEdit ? "Update & Publish" : "Publish"}
          </button>
        </div>
      )}
    >
      {loading ? (
        <p className="admin-empty">Loading blog post...</p>
      ) : (
        <div className="admin-blog-stack">
          {error ? <p className="admin-error-banner">{error}</p> : null}

          <section className="admin-form">
            <h2 className="admin-card-title">Basic Information</h2>
            <div className="admin-form-grid">
              <label>
                Blog Title (H1)*
                <input
                  required
                  value={title}
                  onChange={(event) => {
                    const val = event.target.value;
                    setTitle(val);
                    if (!slugTouched) setSlug(toSlug(val));
                  }}
                  placeholder="Enter blog title"
                />
              </label>

              <label>
                URL - Slug (Auto-generated)
                <input
                  required
                  value={slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    setSlug(toSlug(event.target.value));
                  }}
                  placeholder="auto-generated-from-title"
                />
              </label>

              <label>
                Category
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categories.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>

              <label>
                Author
                <input
                  value={author}
                  onChange={(event) => {
                    setAuthor(event.target.value);
                    setByline(event.target.value);
                  }}
                  placeholder="Editorial Desk"
                />
              </label>

              <div className="span-2">
                <span className="admin-field-label">Featured Image</span>
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleCoverUpload}
                />
                {image ? (
                  <div className="admin-dropzone has-image">
                    <img src={image} alt="Featured cover preview" />
                    <div className="admin-dropzone-actions">
                      <button type="button" className="admin-back" onClick={() => coverInputRef.current?.click()}>
                        {uploading ? "Uploading..." : "Change Image"}
                      </button>
                      <button type="button" className="admin-back" onClick={() => setImage("")}>
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="admin-dropzone"
                    onClick={() => coverInputRef.current?.click()}
                    disabled={uploading}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    <strong>{uploading ? "Optimizing & uploading WebP..." : "Click to upload"}</strong>
                    <span>PNG, JPG, JPEG or WebP (auto-converted to WebP, max 10MB)</span>
                  </button>
                )}
              </div>

              <label className="span-2">
                Excerpt*
                <textarea
                  required
                  value={excerpt}
                  onChange={(event) => setExcerpt(event.target.value)}
                  placeholder="Short summary shown below the cover image on the website"
                />
              </label>

              <label>
                Published Date
                <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
              </label>

              <label>
                Status
                <select value={status} onChange={(event) => setStatus(event.target.value)}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </label>

              <div className="admin-switch-row">
                <span>Featured Story on /blogs</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={featured}
                  className={`admin-switch${featured ? " is-on" : ""}`}
                  onClick={() => setFeatured((value) => !value)}
                >
                  <span />
                </button>
              </div>

              <label>
                Read Time
                <input value={read} onChange={(event) => setRead(event.target.value)} placeholder="5 min read" />
              </label>
            </div>
          </section>

          <section className="admin-form">
            <h2 className="admin-card-title">SEO Settings</h2>
            <p className="admin-card-sub">
              Controls the browser tab title and Google search snippet. Leave blank to fall back to the blog title and excerpt.
            </p>
            <div className="admin-form-grid">
              <label className="span-2">
                Meta Title
                <input
                  value={metaTitle}
                  onChange={(event) => setMetaTitle(event.target.value)}
                  placeholder="SEO title shown in search results (~50-60 characters)"
                />
                <small className="admin-char-count">{metaTitle.length}/60 recommended</small>
              </label>
              <label className="span-2">
                Meta Description
                <textarea
                  value={metaDescription}
                  onChange={(event) => setMetaDescription(event.target.value)}
                  placeholder="Short summary for search engines (~150-160 characters)"
                />
                <small className="admin-char-count">{metaDescription.length}/160 recommended</small>
              </label>
            </div>
          </section>

          <section className={`admin-form${fullscreen ? " is-fullscreen" : ""}`}>
            <h2 className="admin-card-title">Content</h2>
            <div className="admin-editor-field">
              <span className="admin-field-label">Blog body</span>
              <input
                ref={inlineImageInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleInlineImageUpload}
              />
              <div className="admin-quill-actions">
                <button type="button" onClick={() => inlineImageInputRef.current?.click()} disabled={uploading}>
                  {uploading ? "Uploading..." : "Insert Image"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setContent((prev) => `${prev}<hr />`);
                    setEditorMode("visual");
                  }}
                >
                  Divider
                </button>
                <button
                  type="button"
                  className={editorMode === "html" ? "is-active" : undefined}
                  onClick={() => setEditorMode(editorMode === "html" ? "visual" : "html")}
                >
                  HTML
                </button>
                <button
                  type="button"
                  className={editorMode === "preview" ? "is-active" : undefined}
                  onClick={() => setEditorMode(editorMode === "preview" ? "visual" : "preview")}
                >
                  Preview
                </button>
                <button
                  type="button"
                  className={fullscreen ? "is-active" : undefined}
                  onClick={() => setFullscreen((value) => !value)}
                >
                  {fullscreen ? "Exit Full" : "Full"}
                </button>
              </div>

              <div className="admin-quill-wrap">
                {editorMode === "visual" ? (
                  <ReactQuill
                    theme="snow"
                    value={content}
                    onChange={setContent}
                    modules={quillModules}
                    placeholder="Start writing your blog content..."
                  />
                ) : editorMode === "html" ? (
                  <textarea
                    className="admin-html-source"
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    placeholder="<p>HTML source...</p>"
                  />
                ) : (
                  <div className="admin-editor-preview">
                    {plainText ? (
                      <div className="article-html" dangerouslySetInnerHTML={{ __html: content }} />
                    ) : (
                      <p className="admin-editor-empty">Nothing to preview yet. Switch back to the editor to write content.</p>
                    )}
                  </div>
                )}

                <div className="admin-editor-foot">
                  <span>Full editor: rich text, inline images, HTML source, preview, fullscreen. Esc exits fullscreen.</span>
                  <div className="admin-editor-stats">
                    <span>{wordCount} words · {charCount} characters</span>
                    <button
                      type="button"
                      className="admin-editor-read-btn"
                      onClick={() => setRead(`${estMinutes} min read`)}
                    >
                      Set read ({estMinutes} min)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
