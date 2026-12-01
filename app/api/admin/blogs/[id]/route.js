import { deleteBlogPost, getBlogPostById, updateBlogPost } from "@/lib/blog-store";
import { requireAdmin } from "@/lib/require-admin";

export async function GET(_request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  try {
    const post = await getBlogPostById(id);
    if (!post) return Response.json({ error: "Blog post not found." }, { status: 404 });
    return Response.json(post);
  } catch (error) {
    console.error("Failed to load blog:", error);
    return Response.json({ error: "Failed to load blog post." }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const patch = await request.json().catch(() => ({}));
  try {
    const updated = await updateBlogPost(id, patch);
    if (!updated) return Response.json({ error: "Blog post not found." }, { status: 404 });
    return Response.json(updated);
  } catch (error) {
    console.error("Failed to update blog:", error);
    return Response.json({ error: "Failed to update blog post." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  try {
    await deleteBlogPost(id);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete blog:", error);
    return Response.json({ error: "Failed to delete blog post." }, { status: 500 });
  }
}
