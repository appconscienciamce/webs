/**
 * Buyer access to the roadmap portal. The MCE backend checks the email against the recorded
 * purchases and signs a token; the token lives in an httpOnly cookie on this site and goes back
 * to the backend on every portal request. Runs on the server only: the browser never sees the
 * token or talks to the backend.
 */

const API_URL = process.env.MCE_API_URL || "https://api.conscienciamce.com";
const TIMEOUT_MS = 6000;

export const SESSION_COOKIE = "mce_roadmap";
/** Same lifetime as the token the backend signs. */
export const SESSION_MAX_AGE_S = 30 * 24 * 60 * 60;

export type AccessResult =
  | { ok: true; token: string }
  | { ok: false; reason: "invalid" | "not-buyer" | "unavailable" };

export async function requestAccess(email: string): Promise<AccessResult> {
  try {
    const response = await fetch(`${API_URL}/api/bootcamp/access`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.status === 400) return { ok: false, reason: "invalid" };
    if (response.status === 404) return { ok: false, reason: "not-buyer" };
    if (!response.ok) return { ok: false, reason: "unavailable" };
    const body = (await response.json()) as { data?: { token?: unknown } };
    const token = body.data?.token;
    return typeof token === "string" && token ? { ok: true, token } : { ok: false, reason: "unavailable" };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}

export interface RoadmapAnswers {
  whoYouAre: string;
  income: string | null;
  birthDate: string | null;
  birthTime: string | null;
  birthPlace: string | null;
  namePurpose: string | null;
  bottleneck: string | null;
  transformation90: string | null;
  clarity: string | null;
  whyBought: string | null;
  question: string | null;
}

export interface Portal {
  email: string;
  name: string | null;
  tier: "general" | "vip";
  roadmap: { submittedAt: string; answers: RoadmapAnswers } | null;
}

export type PortalResult = { ok: true; portal: Portal } | { ok: false; reason: "unauthorized" | "unavailable" };

export async function loadPortal(token: string): Promise<PortalResult> {
  try {
    const response = await fetch(`${API_URL}/api/bootcamp/portal`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.status === 401) return { ok: false, reason: "unauthorized" };
    if (!response.ok) return { ok: false, reason: "unavailable" };
    const body = (await response.json()) as { data?: Portal };
    if (!body.data || typeof body.data.email !== "string") return { ok: false, reason: "unavailable" };
    return { ok: true, portal: body.data };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}
