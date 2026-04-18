import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {jwtVerify} from "jose";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Read cookie
  const authCookie = request.cookies.get("aria_auth")?.value;

  let isAuthenticated = false;

  if(authCookie){
    try {
      await jwtVerify(authCookie,
        new TextEncoder().encode(process.env.JWT_SECRET)
      );
      isAuthenticated = true;
    } catch {
      isAuthenticated = false;
    }
  }

  // 1. Protect /dashboard
  if (pathname.startsWith("/dashboard") && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Prevent logged-in users from accessing /login
  if (pathname.startsWith("/login") && isAuthenticated) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

// Apply middleware only to relevant routes
export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};