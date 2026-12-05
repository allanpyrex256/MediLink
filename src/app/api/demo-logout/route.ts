import { NextRequest, NextResponse } from "next/server";
import {
  DEMO_ACCOUNT_COOKIE,
  DEMO_SESSION_COOKIE,
  DEMO_WORKSPACE_COOKIE,
} from "@/lib/demo-session";
import { cookieDomainForHost } from "@/lib/tenant-host";
import { deleteDemoSession } from "@/lib/demo-session-store";

export async function POST(request: NextRequest) {
  const sessionId = request.cookies.get(DEMO_SESSION_COOKIE)?.value;
  if (sessionId) await deleteDemoSession(sessionId);

  const response = NextResponse.json({ ok: true });
  const cookieDomain = cookieDomainForHost(request.headers.get("host"));
  const cookieOptions = {
    maxAge: 0,
    path: "/",
    ...(cookieDomain ? { domain: cookieDomain } : {}),
  };

  response.cookies.set(DEMO_WORKSPACE_COOKIE, "", cookieOptions);
  response.cookies.set(DEMO_ACCOUNT_COOKIE, "", cookieOptions);
  response.cookies.set(DEMO_SESSION_COOKIE, "", cookieOptions);

  return response;
}
