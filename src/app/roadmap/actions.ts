"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE_S, requestAccess, type PortalDay } from "@/lib/roadmap-portal";

export type LoginState = { error: "invalid" | "not-buyer" | "unavailable" | null; email: string };

const COOKIE_PATH = "/roadmap";

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email || email.length > 320 || !email.includes("@")) return { error: "invalid", email };

  const result = await requestAccess(email);
  if (!result.ok) return { error: result.reason, email };

  (await cookies()).set(SESSION_COOKIE, result.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: SESSION_MAX_AGE_S,
  });
  redirect("/roadmap/mapa");
}

export async function logout(): Promise<void> {
  (await cookies()).delete({ name: SESSION_COOKIE, path: COOKIE_PATH });
  redirect("/roadmap/login");
}

// ---------- The buyer's work on each day ----------
// The token lives in the httpOnly cookie and is read here, on the server: the browser only
// calls these actions and never sees the token or the backend.

export type DayResult = { ok: true; day: PortalDay } | { ok: false; reason: "unauthorized" | "invalid" | "unavailable" };
export type DayPatch = { text?: string; done?: boolean };

const API_URL = process.env.MCE_API_URL || "https://api.conscienciamce.com";
const TIMEOUT_MS = 8000;
const TOTAL_DAYS = 30;
const MAX_TEXT = 5000;

function readDay(value: unknown, fallbackDay: number): PortalDay | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const day = typeof v.day === "number" ? v.day : fallbackDay;
  return {
    day,
    text: typeof v.text === "string" && v.text ? v.text : null,
    doneAt: typeof v.doneAt === "string" && v.doneAt ? v.doneAt : null,
    updatedAt: typeof v.updatedAt === "string" ? v.updatedAt : new Date().toISOString(),
  };
}

async function callDay(day: number, method: "PUT" | "DELETE", body?: DayPatch): Promise<DayResult> {
  if (!Number.isInteger(day) || day < 1 || day > TOTAL_DAYS) return { ok: false, reason: "invalid" };
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return { ok: false, reason: "unauthorized" };

  try {
    const response = await fetch(`${API_URL}/api/bootcamp/portal/days/${day}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.status === 401) return { ok: false, reason: "unauthorized" };
    if (response.status === 400 || response.status === 413 || response.status === 422) return { ok: false, reason: "invalid" };
    if (!response.ok) return { ok: false, reason: "unavailable" };
    if (method === "DELETE") return { ok: true, day: { day, text: null, doneAt: null, updatedAt: new Date().toISOString() } };
    const json = (await response.json()) as { data?: unknown };
    const saved = readDay(json.data, day);
    return saved ? { ok: true, day: saved } : { ok: false, reason: "unavailable" };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}

/** Saves the text and/or the done mark of one day (1-30). */
export async function saveDay(day: number, patch: DayPatch): Promise<DayResult> {
  const body: DayPatch = {};
  if (patch && typeof patch.text === "string") {
    if (patch.text.length > MAX_TEXT) return { ok: false, reason: "invalid" };
    body.text = patch.text;
  }
  if (patch && typeof patch.done === "boolean") body.done = patch.done;
  if (body.text === undefined && body.done === undefined) return { ok: false, reason: "invalid" };
  return callDay(day, "PUT", body);
}

/** Deletes what the buyer wrote and ticked on one day. */
export async function deleteDay(day: number): Promise<DayResult> {
  return callDay(day, "DELETE");
}
