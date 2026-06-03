import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const sitePassword = process.env.SITE_PASSWORD;

  // Fail closed: if SITE_PASSWORD is not set, block all access.
  if (!sitePassword) {
    return new NextResponse("Service Unavailable", { status: 503 });
  }

  const authHeader = request.headers.get("authorization");

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(" ", 2);

    if (scheme === "Basic" && encoded) {
      const decoded = atob(encoded);
      // Split on first colon only to support passwords containing colons.
      const colonIndex = decoded.indexOf(":");
      if (colonIndex !== -1) {
        const username = decoded.slice(0, colonIndex);
        const password = decoded.slice(colonIndex + 1);

        if (username === "reviewer" && password === sitePassword) {
          return NextResponse.next();
        }
      }
    }
  }

  return new NextResponse("Unauthorized", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Site Preview"' },
  });
}

export const config = {
  matcher:
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)).*)",
};
