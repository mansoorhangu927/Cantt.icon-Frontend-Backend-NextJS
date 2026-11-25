import { patchEnquiry, removeEnquiry } from "@/lib/enquiry-store";
import { requireAdmin } from "@/lib/require-admin";

export async function PATCH(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const patch = await request.json().catch(() => ({}));
  const updated = await patchEnquiry(id, patch);
  if (!updated) return Response.json({ error: "Enquiry not found." }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(_request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  await removeEnquiry(id);
  return Response.json({ ok: true });
}
