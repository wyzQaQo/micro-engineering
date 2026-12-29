import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

// 禁止海外站暴露任何中文路由前缀，直接返回 404
const FORBIDDEN_LOCALE_RE = /^\/(?:zh|zh-cn|zh-hans|zh-tw|zh-hk)(?:\/|$)/i;

export default function middleware(request: NextRequest) {
  if (FORBIDDEN_LOCALE_RE.test(request.nextUrl.pathname)) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|static|images|.*\\..*).*)",
  ],
};
