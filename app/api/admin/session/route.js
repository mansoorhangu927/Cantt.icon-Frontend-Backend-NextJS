import { cookies } from "next/headers";
import { parseSession } from "@/lib/admin-auth";

export async function GET() {
  const jar = await cookies();
  const user = parseSession(jar.get("cantt-admin")?.value);
  if (!user) {
    return Response.json({ ok: false }, { status: 401 });
  }
  return Response.json({ ok: true, user });
}
