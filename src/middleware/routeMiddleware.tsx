import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const blockedRoutes = [
  "/dashboard",
  "/login",
  "/signup",
  "/verify-email",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isBlockedRoute = blockedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (process.env.NODE_ENV === "production" && isBlockedRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}
