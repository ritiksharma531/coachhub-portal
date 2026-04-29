import { NextResponse } from "next/server";
import { decrypt } from "@/lib/session";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Public routes that don't need auth
  const publicRoutes = ["/login", "/"];
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Get session from cookie
  const session = request.cookies.get("session")?.value;

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const payload = await decrypt(session);

  if (!payload) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Role-based route protection
  if (pathname.startsWith("/admin") && payload.role !== "admin") {
    return NextResponse.redirect(new URL("/student", request.url));
  }

  if (pathname.startsWith("/student") && payload.role !== "student") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/student/:path*"],
};
