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

  // One site version: send www to the main address, keeping the path and query.
  const host = (req.headers.get("host") ?? "").toLowerCase();
  if (host.startsWith("www.")) {
    return NextResponse.redirect(
      `https://${host.slice(4)}${pathname}${req.nextUrl.search}`,
      308
    );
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
