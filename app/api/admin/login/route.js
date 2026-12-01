import { cookies } from "next/headers";
import { authenticateAdmin, sessionToken } from "@/lib/admin-auth";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (!email || !password) {
    return Response.json({ error: "Email and password are required." }, { status: 400 });
  }

  let user;
  try {
    user = await authenticateAdmin(email, password);
  } catch (error) {
    console.error("Admin login DB error:", error);
    return Response.json({ error: "Database connection failed." }, { status: 500 });
  }

  if (!user) {
    return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  const jar = await cookies();
  jar.set("cantt-admin", sessionToken(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return Response.json({ ok: true, user });
}
