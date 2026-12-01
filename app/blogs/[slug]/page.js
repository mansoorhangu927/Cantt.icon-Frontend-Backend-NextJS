import { notFound } from "next/navigation";
import ArticlePage from "@/components/blogs/ArticlePage";
import { getBlogPostBySlug, listBlogPosts } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article | Cantt Icon" };
  return {
    title: post.metaTitle || `${post.title} | Cantt Icon`,
    description: post.metaDescription || post.excerpt || undefined,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();
  const allPosts = await listBlogPosts();
  const morePosts = allPosts.filter((item) => item.slug !== post.slug).slice(0, 2);
  return <ArticlePage post={post} morePosts={morePosts} />;
}
