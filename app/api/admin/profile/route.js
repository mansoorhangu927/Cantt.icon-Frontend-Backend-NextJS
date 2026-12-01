import { cookies } from "next/headers";
import { getAdminProfile, sessionToken, updateAdminProfile } from "@/lib/admin-auth";
import { getSessionUser } from "@/lib/require-admin";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  try {
    const profile = await getAdminProfile(session.id);
    if (!profile) {
      return Response.json({ error: "Admin user not found." }, { status: 404 });
    }
    return Response.json({ user: profile });
  } catch (error) {
    console.error("Failed to fetch admin profile:", error);
    return Response.json({ error: "Failed to load profile." }, { status: 500 });
  }
}

export async function PATCH(request) {
  const session = await getSessionUser();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  try {
    const result = await updateAdminProfile(session.id, {
      name: body.name,
      email: body.email,
    });
    if (result.error) {
      return Response.json({ error: result.error }, { status: result.status || 400 });
    }
    const jar = await cookies();
    jar.set("cantt-admin", sessionToken(result.user), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return Response.json({ ok: true, user: result.user });
  } catch (error) {
    console.error("Failed to update admin profile:", error);
    return Response.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
