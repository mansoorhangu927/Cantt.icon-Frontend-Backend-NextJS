import { cookies } from "next/headers";
import { ADMIN_EMAIL, ADMIN_PASSWORD, sessionToken } from "@/lib/admin-auth";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
  const jar = await cookies();
  jar.set("cantt-admin", sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return Response.json({ ok: true });
}
