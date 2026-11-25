import { cookies } from "next/headers";
import { isValidSession } from "@/lib/admin-auth";

export async function GET() {
  const jar = await cookies();
  if (!isValidSession(jar.get("cantt-admin")?.value)) {
    return Response.json({ ok: false }, { status: 401 });
  }
  return Response.json({ ok: true });
}
