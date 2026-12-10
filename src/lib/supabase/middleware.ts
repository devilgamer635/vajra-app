// ===== [SECTION: SUPABASE / session_middleware] =====
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isAuthPage = path.startsWith("/auth");
  const isPublicAsset =
    path.startsWith("/_next") ||
    path.startsWith("/api/") ||
    path === "/manifest.webmanifest" ||
    path === "/sw.js";

  if (isPublicAsset) {
    return NextResponse.next({ request });
  }

  // Fast 0ms local cookie check instead of a blocking 300ms remote Auth HTTP call on every click
  const hasAuthCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token") && c.value.length > 10);

  if (!hasAuthCookie && !isAuthPage && path !== "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/auth";
    return NextResponse.redirect(url);
  }

  if (hasAuthCookie && isAuthPage && !path.startsWith("/auth/callback")) {
    const url = request.nextUrl.clone();
    url.pathname = "/home";
    return NextResponse.redirect(url);
  }

  return NextResponse.next({ request });
}
// ===== [END SECTION] =====
