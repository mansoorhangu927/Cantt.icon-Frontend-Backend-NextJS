import { SiteVisit, ensureDatabase } from "@/models";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const path = String(body.path || "/").slice(0, 255);
  const visitorId = String(body.visitorId || "").trim().slice(0, 64);

  if (!visitorId || path.startsWith("/admin") || path.startsWith("/api")) {
    return Response.json({ ok: true, skipped: true });
  }

  try {
    await ensureDatabase();
    await SiteVisit.create({
      visitorId,
      path,
      referrer: String(body.referrer || "").slice(0, 500),
      userAgent: String(request.headers.get("user-agent") || "").slice(0, 500),
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to record site visit:", error?.message || error);
    return Response.json(
      {
        ok: false,
        skipped: true,
        code: error?.original?.code || error?.parent?.code || error?.code || error?.name || "DB_ERROR",
      },
      { status: 200 },
    );
  }
}
