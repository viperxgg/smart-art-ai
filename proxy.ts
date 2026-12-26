import { NextResponse, type NextRequest } from "next/server";

import { goneApiPaths, isGonePath } from "@/lib/legacy-routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    const apiPath = pathname.replace(/^\/api\//, "");

    if (goneApiPaths.has(apiPath)) {
      return new NextResponse("Gone", {
        status: 410,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "x-robots-tag": "noindex",
        },
      });
    }
  }

  if (isGonePath(pathname)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex",
      },
    });
  }

  const response=NextResponse.next();
  if(process.env.ELINS_PUBLIC_RELEASE!=="1"&&process.env.ELINS_PRIVATE_PILOT==="1"&&!process.env.VERCEL&&["/","/guider","/guider/usb-c-till-hdmi","/guider/k18-storleksval","/guider/gamingheadset","/mina-val","/fyndjakten","/bevaka-pris","/sok"].includes(pathname))response.headers.set("X-Robots-Tag","noindex, nofollow");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
