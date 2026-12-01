import { changeAdminPassword } from "@/lib/admin-auth";
import { getSessionUser } from "@/lib/require-admin";

export async function POST(request) {
  const session = await getSessionUser();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const currentPassword = String(body.currentPassword || "");
  const newPassword = String(body.newPassword || "");
  const confirmPassword = String(body.confirmPassword || "");

  if (newPassword !== confirmPassword) {
    return Response.json({ error: "New passwords do not match." }, { status: 400 });
  }

  try {
    const result = await changeAdminPassword(session.id, { currentPassword, newPassword });
    if (result.error) {
      return Response.json({ error: result.error }, { status: result.status || 400 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to change admin password:", error);
    return Response.json({ error: "Failed to update password." }, { status: 500 });
  }
}
