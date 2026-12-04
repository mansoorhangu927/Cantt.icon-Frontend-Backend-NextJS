import { NextResponse } from "next/server";

const ADMIN_ENABLED = process.env.ADMIN_ENABLED !== "false";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/admin/blogs")) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  if (pathname === "/blogs" || pathname.startsWith("/blogs/")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (pathname === "/admin/blogs" || pathname.startsWith("/admin/blogs/")) {
    return NextResponse.redirect(
      new URL(ADMIN_ENABLED ? "/admin/enquiries" : "/", request.url),
    );
  }

  if (ADMIN_ENABLED) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/admin")) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*", "/blogs", "/blogs/:path*"],
};
