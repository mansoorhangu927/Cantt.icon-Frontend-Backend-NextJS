import { SiteVisit, ensureDatabase } from "@/models";

function isLocalHostname(rawHost) {
  const host = String(rawHost || "")
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/^\[|\]$/g, "")
    .replace(/:\d+$/, "");
  if (!host) return process.env.NODE_ENV !== "production";
  return (
    host === "localhost"
    || host === "127.0.0.1"
    || host === "::1"
    || host === "0.0.0.0"
    || host.endsWith(".local")
    || host.endsWith(".localhost")
    || /^192\.168\./.test(host)
    || /^10\./.test(host)
    || /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  );
}

function resolveEnvironment(request, body) {
  const headerHost = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
  if (headerHost) {
    return isLocalHostname(headerHost) ? "local" : "live";
  }
  if (body?.environment === "local" || body?.environment === "live") {
    return body.environment;
  }
  return process.env.NODE_ENV !== "production" ? "local" : "live";
}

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
      environment: resolveEnvironment(request, body),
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
