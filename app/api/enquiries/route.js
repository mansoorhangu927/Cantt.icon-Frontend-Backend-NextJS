import { createEnquiry, listEnquiries } from "@/lib/enquiry-store";
import { requireAdmin } from "@/lib/require-admin";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return Response.json(await listEnquiries());
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  if (!name || !phone || !email) {
    return Response.json({ error: "Name, phone, and email are required." }, { status: 400 });
  }
  const created = await createEnquiry({
    name,
    phone,
    email,
    interest: body.interest || "Commercial Shop",
    budget: body.budget || "",
    date: body.date || "",
    time: body.time || "",
    message: body.message || "",
    source: body.source || "Website",
    status: body.status || "New",
  });
  return Response.json(created, { status: 201 });
}
