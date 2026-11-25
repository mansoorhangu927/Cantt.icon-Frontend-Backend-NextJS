import { cookies } from "next/headers";

export async function POST() {
  const jar = await cookies();
  jar.set("cantt-admin", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return Response.json({ ok: true });
}
