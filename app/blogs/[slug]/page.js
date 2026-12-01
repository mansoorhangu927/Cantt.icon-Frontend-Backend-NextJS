import { notFound } from "next/navigation";
import ArticlePage from "@/components/blogs/ArticlePage";
import { getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post ? `${post.title} | Cantt Icon` : "Article | Cantt Icon" };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const morePosts = posts.filter((item) => item.slug !== post.slug).slice(0, 2);
  return <ArticlePage post={post} morePosts={morePosts} />;
}
