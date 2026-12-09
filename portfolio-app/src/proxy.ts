import { NextResponse, type NextRequest } from "next/server";
import {
  getMaintenanceConfig,
  getServiceUnavailableConfig,
  isMaintenanceModeEnabled,
  isServiceUnavailableEnabled,
} from "@/lib/service-status";

function buildUnavailableHeaders(retryAfterSeconds: number | null): Headers {
  const headers = new Headers();
  headers.set("Cache-Control", "no-store, must-revalidate");
  if (retryAfterSeconds) {
    headers.set("Retry-After", String(retryAfterSeconds));
  }
  return headers;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isMaintenanceModeEnabled()) {
    const { retryAfterSeconds } = getMaintenanceConfig();
    const targetUrl = new URL("/maintenance", request.url);
    return NextResponse.rewrite(targetUrl, {
      status: 503,
      headers: buildUnavailableHeaders(retryAfterSeconds),
    });
  }

  if (isServiceUnavailableEnabled()) {
    const { retryAfterSeconds } = getServiceUnavailableConfig();
    const targetUrl = new URL("/service-unavailable", request.url);
    return NextResponse.rewrite(targetUrl, {
      status: 503,
      headers: buildUnavailableHeaders(retryAfterSeconds),
    });
  }

  // Ensure direct visits to /maintenance or /service-unavailable still return semantic HTTP 503
  if (pathname === "/maintenance") {
    const { retryAfterSeconds } = getMaintenanceConfig();
    return NextResponse.next({
      status: 503,
      headers: buildUnavailableHeaders(retryAfterSeconds),
    });
  }

  if (pathname === "/service-unavailable") {
    const { retryAfterSeconds } = getServiceUnavailableConfig();
    return NextResponse.next({
      status: 503,
      headers: buildUnavailableHeaders(retryAfterSeconds),
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|fallback.html|.*\\.(?:svg|png|jpg|jpeg|webp|ico|pdf|txt|xml)$).*)",
  ],
};
