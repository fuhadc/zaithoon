import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/rss.xml")
  ) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/en", req.url));
  }

  const res = intlMiddleware(req);
  // Use permanent 301 redirects for GET/HEAD locale redirects (e.g. / -> /en)
  // so search engines consolidate / and /en instead of indexing both.
  if (res.status === 307 && (req.method === "GET" || req.method === "HEAD")) {
    const location = res.headers.get("location");
    if (location) {
      const permanent = NextResponse.redirect(location, 301);
      res.cookies.getAll().forEach((cookie) => permanent.cookies.set(cookie));
      return permanent;
    }
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
