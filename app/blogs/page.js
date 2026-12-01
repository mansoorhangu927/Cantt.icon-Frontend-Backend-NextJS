import BlogsPage from "@/components/blogs/BlogsPage";
import { listBlogPosts } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blogs & Insights | Cantt Icon Corporate Square",
};

export default async function Page() {
  const posts = await listBlogPosts();
  return <BlogsPage initialPosts={posts} />;
}
