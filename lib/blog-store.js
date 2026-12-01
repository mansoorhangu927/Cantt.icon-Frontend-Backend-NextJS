import { BlogPost, ensureDatabase } from "@/models";
import { posts as fallbackPosts } from "@/lib/posts";

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function parseContentToBlocks(content) {
  if (Array.isArray(content)) return content;
  const raw = String(content || "").trim();
  if (!raw) return [];
  if (/<[a-z][\s\S]*>/i.test(raw)) {
    return [{ type: "html", html: raw.replace(/&nbsp;|\u00a0/gi, " ") }];
  }
  const lines = raw.split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: "list", items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (line.startsWith("### ")) {
      flushList();
      blocks.push({ type: "h3", text: line.slice(4).trim() });
    } else if (line.startsWith("## ")) {
      flushList();
      blocks.push({ type: "h2", text: line.slice(3).trim() });
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2).trim());
    } else {
      flushList();
      blocks.push({ type: "p", text: line });
    }
  }
  flushList();
  return blocks;
}

export function blocksToContent(blocks) {
  if (!Array.isArray(blocks)) return "";
  return blocks
    .map((block) => {
      if (block.type === "h2") return `## ${block.text}`;
      if (block.type === "h3") return `### ${block.text}`;
      if (block.type === "list") return (block.items || []).map((item) => `- ${item}`).join("\n");
      return block.text || "";
    })
    .join("\n\n");
}

function serializePost(record) {
  if (!record) return null;
  const plain = record.get({ plain: true });
  let parsedBody = [];
  try {
    parsedBody = JSON.parse(plain.body || "[]");
  } catch {
    parsedBody = [];
  }
  return {
    id: String(plain.id),
    slug: plain.slug,
    title: plain.title,
    excerpt: plain.excerpt,
    category: plain.category,
    date: plain.date,
    read: plain.read,
    author: plain.author,
    role: plain.role,
    byline: plain.byline,
    published: plain.published,
    time: plain.time,
    coords: plain.coords,
    image: plain.image,
    hero: plain.hero || plain.image,
    featured: Boolean(plain.featured),
    status: plain.status || "published",
    metaTitle: plain.metaTitle || "",
    metaDescription: plain.metaDescription || "",
    body: parsedBody,
    createdAt: plain.createdAt ? new Date(plain.createdAt).toISOString() : undefined,
  };
}

export async function listBlogPosts({ includeDrafts = false } = {}) {
  try {
    await ensureDatabase();
    const rows = await BlogPost.findAll({
      where: includeDrafts ? undefined : { status: "published" },
      order: [
        ["featured", "DESC"],
        ["id", "DESC"],
      ],
    });
    return rows.map(serializePost);
  } catch (error) {
    if (includeDrafts) throw error;
    console.error("Falling back to static posts:", error.message);
    return fallbackPosts;
  }
}

export async function getBlogPostBySlug(slug, { includeDrafts = false } = {}) {
  try {
    await ensureDatabase();
    const where = includeDrafts ? { slug } : { slug, status: "published" };
    const row = await BlogPost.findOne({ where });
    return serializePost(row);
  } catch (error) {
    if (includeDrafts) throw error;
    console.error("Falling back to static post:", error.message);
    return fallbackPosts.find((post) => post.slug === slug) || null;
  }
}

export async function getBlogPostById(id) {
  await ensureDatabase();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;
  const row = await BlogPost.findByPk(numericId);
  return serializePost(row);
}

async function ensureUniqueSlug(baseSlug, excludeId = null) {
  let candidate = slugify(baseSlug) || `blog-${Date.now()}`;
  let suffix = 1;
  while (true) {
    const existing = await BlogPost.findOne({ where: { slug: candidate } });
    if (!existing || (excludeId && Number(existing.id) === Number(excludeId))) {
      return candidate;
    }
    suffix += 1;
    candidate = `${slugify(baseSlug)}-${suffix}`;
  }
}

export async function createBlogPost(input) {
  await ensureDatabase();
  const title = String(input.title || "").trim();
  const slug = await ensureUniqueSlug(input.slug || title);
  const now = new Date();
  const dateStr = String(input.date || "").trim() || now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const image = String(input.image || "").trim() || "/assets/blog-1.webp";
  const hero = String(input.hero || "").trim() || image;
  const blocks = parseContentToBlocks(input.body ?? input.content ?? "");

  if (input.featured) {
    await BlogPost.update({ featured: false }, { where: { featured: true } });
  }

  const created = await BlogPost.create({
    slug,
    title,
    excerpt: String(input.excerpt || "").trim(),
    category: String(input.category || "Investment Insights").trim(),
    date: dateStr,
    read: String(input.read || "5 min read").trim(),
    author: String(input.author || "Editorial Desk").trim(),
    role: String(input.role || "Real Estate Advisory").trim(),
    byline: String(input.byline || input.author || "Editorial Desk").trim(),
    published: String(input.published || `Published ${dateStr}`).trim(),
    time: String(input.time || "").trim(),
    coords: String(input.coords || "").trim(),
    image,
    hero,
    featured: Boolean(input.featured),
    status: input.status === "draft" ? "draft" : "published",
    metaTitle: String(input.metaTitle || "").trim(),
    metaDescription: String(input.metaDescription || "").trim(),
    body: JSON.stringify(blocks),
  });

  return serializePost(created);
}

export async function updateBlogPost(id, patch) {
  await ensureDatabase();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const record = await BlogPost.findByPk(numericId);
  if (!record) return null;

  const updates = {};
  if (patch.title !== undefined) updates.title = String(patch.title).trim();
  if (patch.slug !== undefined) updates.slug = await ensureUniqueSlug(patch.slug || updates.title || record.title, numericId);
  if (patch.excerpt !== undefined) updates.excerpt = String(patch.excerpt).trim();
  if (patch.category !== undefined) updates.category = String(patch.category).trim();
  if (patch.date !== undefined) updates.date = String(patch.date).trim();
  if (patch.read !== undefined) updates.read = String(patch.read).trim();
  if (patch.author !== undefined) updates.author = String(patch.author).trim();
  if (patch.role !== undefined) updates.role = String(patch.role).trim();
  if (patch.byline !== undefined) updates.byline = String(patch.byline).trim();
  if (patch.published !== undefined) updates.published = String(patch.published).trim();
  if (patch.time !== undefined) updates.time = String(patch.time).trim();
  if (patch.coords !== undefined) updates.coords = String(patch.coords).trim();
  if (patch.image !== undefined) {
    updates.image = String(patch.image).trim() || "/assets/blog-1.webp";
    if (patch.hero === undefined) updates.hero = updates.image;
  }
  if (patch.hero !== undefined) updates.hero = String(patch.hero).trim() || updates.image || record.image;
  if (patch.status !== undefined) updates.status = patch.status === "draft" ? "draft" : "published";
  if (patch.metaTitle !== undefined) updates.metaTitle = String(patch.metaTitle).trim();
  if (patch.metaDescription !== undefined) updates.metaDescription = String(patch.metaDescription).trim();
  if (patch.featured !== undefined) {
    const nextFeatured = Boolean(patch.featured);
    if (nextFeatured) {
      await BlogPost.update({ featured: false }, { where: { featured: true } });
    }
    updates.featured = nextFeatured;
  }
  if (patch.content !== undefined || patch.body !== undefined) {
    updates.body = JSON.stringify(parseContentToBlocks(patch.body ?? patch.content ?? ""));
  }

  await record.update(updates);
  return serializePost(record);
}

export async function deleteBlogPost(id) {
  await ensureDatabase();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return;
  await BlogPost.destroy({ where: { id: numericId } });
}
