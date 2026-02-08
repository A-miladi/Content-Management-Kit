import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const pathname = req.nextUrl.pathname;

  if (req.method === "GET") {
    // Special case for root edit path
    if (pathname === "/edit") {
      return NextResponse.rewrite(new URL("/path", req.url));
    }

    // Rewrite routes that match "/[...path]/edit" to "/path/[...path]"
    if (pathname.endsWith("/edit")) {
      const pathWithoutEdit = pathname.slice(0, pathname.length - 5);
      const pathWithEditPrefix = `/path${pathWithoutEdit}`;

      return NextResponse.rewrite(new URL(pathWithEditPrefix, req.url));
    }

    // Allow API routes that start with /path/api
    if (pathname.startsWith("/path/api")) {
      return res;
    }

    // Disable direct access to "/path/[...path]" (editor pages)
    if (pathname.startsWith("/path")) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return res;
}
