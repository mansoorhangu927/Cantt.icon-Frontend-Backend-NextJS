import { createEnquiry, listEnquiries } from "@/lib/enquiry-store";
import { requireAdmin } from "@/lib/require-admin";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    return Response.json(await listEnquiries());
  } catch (error) {
    console.error("Failed to list enquiries:", error);
    return Response.json({ error: "Failed to load enquiries from database." }, { status: 500 });
  }
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  if (!name || !phone || !email) {
    return Response.json({ error: "Name, phone, and email are required." }, { status: 400 });
  }
  try {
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
  } catch (error) {
    console.error("Failed to create enquiry:", error);
    return Response.json({ error: "Failed to save enquiry to database." }, { status: 500 });
  }
}
