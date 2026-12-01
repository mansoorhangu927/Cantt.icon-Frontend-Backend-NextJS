import { createBlogPost, listBlogPosts } from "@/lib/blog-store";
import { requireAdmin } from "@/lib/require-admin";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    return Response.json(await listBlogPosts({ includeDrafts: true }));
  } catch (error) {
    console.error("Failed to list blogs:", error);
    return Response.json({ error: "Failed to load blogs." }, { status: 500 });
  }
}

export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  const title = String(body.title || "").trim();
  const excerpt = String(body.excerpt || "").trim();
  if (!title || !excerpt) {
    return Response.json({ error: "Title and excerpt are required." }, { status: 400 });
  }
  try {
    const created = await createBlogPost(body);
    return Response.json(created, { status: 201 });
  } catch (error) {
    console.error("Failed to create blog:", error);
    return Response.json({ error: "Failed to save blog post." }, { status: 500 });
  }
}
