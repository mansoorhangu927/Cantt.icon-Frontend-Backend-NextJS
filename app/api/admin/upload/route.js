import { promises as fs } from "fs";
import path from "path";
import sharp from "sharp";
import { requireAdmin } from "@/lib/require-admin";
import { slugify } from "@/lib/blog-store";

export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return Response.json({ error: "Please select an image file." }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    if (bytes.length === 0 || bytes.length > 10 * 1024 * 1024) {
      return Response.json({ error: "Image must be under 10 MB." }, { status: 400 });
    }

    const baseName = slugify(file.name.replace(/\.[^.]+$/, "")) || "blog-cover";
    const fileName = `${Date.now()}-${baseName}.webp`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", "blogs");
    await fs.mkdir(uploadDir, { recursive: true });

    await sharp(bytes)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(path.join(uploadDir, fileName));

    return Response.json({ url: `/uploads/blogs/${fileName}` }, { status: 201 });
  } catch (error) {
    console.error("Image upload failed:", error);
    return Response.json({ error: "Could not process uploaded image." }, { status: 500 });
  }
}
