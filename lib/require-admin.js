import { cookies } from "next/headers";
import { parseSession } from "@/lib/admin-auth";

export async function getSessionUser() {
  const jar = await cookies();
  return parseSession(jar.get("cantt-admin")?.value);
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  return null;
}
