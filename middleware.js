import { NextResponse } from "next/server";

const ADMIN_ENABLED = process.env.ADMIN_ENABLED === "true";

export function middleware(request) {
  if (ADMIN_ENABLED) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/admin")) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.rewrite(new URL("/not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
