import BlogForm from "@/components/admin/BlogForm";

export const metadata = {
  title: "Edit Blog | Cantt Icon Admin",
};

export default async function Page({ params }) {
  const { id } = await params;
  return <BlogForm blogId={id} />;
}
