import { NextRequest, NextResponse } from "next/server";
import {
  DEMO_ACCOUNT_COOKIE,
  DEMO_SESSION_COOKIE,
  DEMO_WORKSPACE_COOKIE,
  demoAccountOptions,
  demoWorkspaceIdForSlug,
} from "@/lib/demo-session";
import { isDemoModeAllowed } from "@/lib/config";
import { cookieDomainForHost, isLocalDevelopmentHost } from "@/lib/tenant-host";
import { rateLimit } from "@/lib/security/rate-limit";
import type { UserRole } from "@/lib/types";
import { createDemoSession } from "@/lib/demo-session-store";

const demoRoles: UserRole[] = ["owner", "seller", "pharmacist", "admin", "receptionist"];

function safeNextPath(value: string | null) {
  if (!value) return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//")) return "/dashboard";
  return value;
}

function safeDemoRole(value: string | null): UserRole | null {
  return demoRoles.includes(value as UserRole) ? (value as UserRole) : null;
}

function originFromRequest(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = forwardedHost ?? request.headers.get("host");
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const protocol = forwardedProto ? `${forwardedProto}:` : request.nextUrl.protocol;

  return host ? `${protocol}//${host}` : request.nextUrl.origin;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ workspaceId: string }> },
) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";
  const limited = rateLimit(`public-demo:${ip}`, 12);
  if (!limited.allowed) {
    return NextResponse.json(
      { error: "Too many demo sessions requested. Please try again shortly." },
      { status: 429 },
    );
  }

  if (!isDemoModeAllowed()) {
    return NextResponse.redirect(new URL("/login", originFromRequest(request)));
  }

  const { workspaceId } = await params;
  const demoWorkspaceId = demoWorkspaceIdForSlug(workspaceId);
  if (!demoWorkspaceId) {
    return NextResponse.json({ error: "Demo workspace not found." }, { status: 404 });
  }
  const requestedAccount = request.nextUrl.searchParams.get("account");
  const requestedAccountEmail = requestedAccount?.toLowerCase().trim();
  const requestedAccountPhone = requestedAccount?.replace(/\s/g, "");
  const requestedRole = safeDemoRole(request.nextUrl.searchParams.get("role"));
  const demoAccount =
    demoAccountOptions.find(
      (account) =>
        Boolean(account.pricingDemoKey) &&
        account.workspaceId === demoWorkspaceId &&
        Boolean(requestedAccount) &&
        (account.email === requestedAccountEmail ||
          account.phone.replace(/\s/g, "") === requestedAccountPhone),
    ) ??
    demoAccountOptions.find(
      (account) =>
        Boolean(account.pricingDemoKey) &&
        account.workspaceId === demoWorkspaceId &&
        account.role === (requestedRole ?? "owner"),
    );
  if (!demoAccount) {
    return NextResponse.redirect(new URL("/login?demo=unavailable", originFromRequest(request)));
  }

  let session: Awaited<ReturnType<typeof createDemoSession>>;
  try {
    session = await createDemoSession(demoWorkspaceId, demoAccount.email);
  } catch (error) {
    console.error("Unable to start public demo session:", error);
    return NextResponse.redirect(new URL("/login?demo=unavailable", originFromRequest(request)));
  }

  const next = safeNextPath(request.nextUrl.searchParams.get("next"));
  const response = NextResponse.redirect(new URL(next, originFromRequest(request)));
  const cookieDomain = cookieDomainForHost(request.headers.get("host"));
  const cookieOptions = {
    httpOnly: true,
    maxAge: Math.max(0, Math.floor((new Date(session.expires_at).getTime() - Date.now()) / 1000)),
    path: "/",
    sameSite: "lax" as const,
    secure:
      process.env.NODE_ENV === "production" &&
      !isLocalDevelopmentHost(request.headers.get("host")),
    ...(cookieDomain ? { domain: cookieDomain } : {}),
  };

  response.cookies.set(DEMO_WORKSPACE_COOKIE, demoWorkspaceId, cookieOptions);
  response.cookies.set(DEMO_ACCOUNT_COOKIE, demoAccount.email, cookieOptions);
  response.cookies.set(DEMO_SESSION_COOKIE, session.id, cookieOptions);

  return response;
}
