import { cookies } from "next/headers";
import { hasSupabaseAdminConfig } from "@/lib/config";
import { DEMO_SESSION_COOKIE } from "@/lib/demo-session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { DemoWorkspaceState } from "@/lib/local-demo-store";
import type { DemoWorkspaceId } from "@/lib/demo-session";

export const DEMO_SESSION_TTL_SECONDS = 60 * 60 * 3;

export interface DemoSessionRecord {
  id: string;
  workspace_id: DemoWorkspaceId;
  account_email: string;
  state: Partial<DemoWorkspaceState>;
  expires_at: string;
}

export class DemoSessionExpiredError extends Error {
  constructor() {
    super("This demo session has expired. Start a new demo to continue.");
    this.name = "DemoSessionExpiredError";
  }
}

export async function getRequestDemoSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get(DEMO_SESSION_COOKIE)?.value ?? null;
}

export async function getRequestDemoSession() {
  const sessionId = await getRequestDemoSessionId();
  return sessionId ? getDemoSessionById(sessionId) : null;
}

export async function hasActiveDemoSession() {
  return Boolean(await getRequestDemoSession());
}

export async function getDemoSessionById(sessionId: string): Promise<DemoSessionRecord | null> {
  if (!hasSupabaseAdminConfig() || !isUuid(sessionId)) return null;

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("demo_sessions")
    .select("id, workspace_id, account_email, state, expires_at")
    .eq("id", sessionId)
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to load demo session: ${error.message}`);
  }

  const session = data as DemoSessionRecord | null;
  if (!session) return null;

  if (new Date(session.expires_at).getTime() <= Date.now()) {
    const { error: deleteError } = await supabase
      .from("demo_sessions")
      .delete()
      .eq("id", session.id);

    if (deleteError) {
      throw new Error(`Unable to remove expired demo session: ${deleteError.message}`);
    }

    return null;
  }

  return session;
}

export async function createDemoSession(
  workspaceId: DemoWorkspaceId,
  accountEmail: string,
): Promise<DemoSessionRecord> {
  if (!hasSupabaseAdminConfig()) {
    throw new Error("Public demos need Supabase admin configuration.");
  }

  const supabase = createSupabaseAdminClient();
  const now = new Date();
  const nowIso = now.toISOString();
  const expiresAt = new Date(now.getTime() + DEMO_SESSION_TTL_SECONDS * 1000).toISOString();
  const { error: cleanupError } = await supabase
    .from("demo_sessions")
    .delete()
    .lte("expires_at", nowIso);

  if (cleanupError) {
    throw new Error(`Unable to clean up expired demo sessions: ${cleanupError.message}`);
  }

  const { data, error } = await supabase
    .from("demo_sessions")
    .insert({
      workspace_id: workspaceId,
      account_email: accountEmail,
      state: {},
      expires_at: expiresAt,
    })
    .select("id, workspace_id, account_email, state, expires_at")
    .single();

  if (error || !data) {
    throw new Error(`Unable to create demo session: ${error?.message ?? "No session returned."}`);
  }

  return data as DemoSessionRecord;
}

export async function updateDemoSessionState(
  sessionId: string,
  workspaceId: DemoWorkspaceId,
  state: DemoWorkspaceState,
) {
  const now = new Date();
  const { data, error } = await createSupabaseAdminClient()
    .from("demo_sessions")
    .update({
      state,
      updated_at: now.toISOString(),
      expires_at: new Date(now.getTime() + DEMO_SESSION_TTL_SECONDS * 1000).toISOString(),
    })
    .eq("id", sessionId)
    .eq("workspace_id", workspaceId)
    .gt("expires_at", now.toISOString())
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to save demo changes: ${error.message}`);
  }

  if (!data) throw new DemoSessionExpiredError();
}

export async function resetDemoSession(sessionId: string) {
  const now = new Date();
  const { data, error } = await createSupabaseAdminClient()
    .from("demo_sessions")
    .update({
      state: {},
      updated_at: now.toISOString(),
      expires_at: new Date(now.getTime() + DEMO_SESSION_TTL_SECONDS * 1000).toISOString(),
    })
    .eq("id", sessionId)
    .gt("expires_at", now.toISOString())
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to reset demo session: ${error.message}`);
  }

  if (!data) throw new DemoSessionExpiredError();
}

export async function deleteDemoSession(sessionId: string) {
  if (!hasSupabaseAdminConfig() || !isUuid(sessionId)) return;

  const { error } = await createSupabaseAdminClient()
    .from("demo_sessions")
    .delete()
    .eq("id", sessionId);

  if (error) {
    throw new Error(`Unable to delete demo session: ${error.message}`);
  }
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
