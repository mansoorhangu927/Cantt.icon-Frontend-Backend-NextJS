import { cookies } from "next/headers";
import { isValidSession } from "@/lib/admin-auth";

export async function requireAdmin() {
  const jar = await cookies();
  const token = jar.get("cantt-admin")?.value;
  if (!isValidSession(token)) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  return null;
}
