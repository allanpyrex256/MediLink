import { NextRequest, NextResponse } from "next/server";
import { DEMO_SESSION_COOKIE } from "@/lib/demo-session";
import {
  DemoSessionExpiredError,
  resetDemoSession,
} from "@/lib/demo-session-store";

export async function POST(request: NextRequest) {
  const sessionId = request.cookies.get(DEMO_SESSION_COOKIE)?.value;
  if (!sessionId) {
    return NextResponse.json({ error: "No active demo session." }, { status: 401 });
  }

  try {
    await resetDemoSession(sessionId);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to reset demo session.";
    const status = error instanceof DemoSessionExpiredError ? 410 : 500;
    return NextResponse.json({ error: message }, { status });
  }

  return NextResponse.json({ ok: true });
}
