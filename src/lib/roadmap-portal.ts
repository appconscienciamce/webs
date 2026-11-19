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

/** The buyer's Human Design chart, as the MCE app stores it (`energetic_maps`). */
export interface HumanDesign {
  status: "generating" | "ready" | "partial" | "failed";
  imageUrl: string | null;
  type: string | null;
  authority: string | null;
  profile: string | null;
  definition: string | null;
  /** AI reading of the chart; blocks separated by a blank line. */
  summary: string | null;
}

/**
 * The generated roadmap. It follows the bootcamp's outcome: what to say, what to create,
 * what to sell and what to build next, read through the buyer's design as a player.
 */
export interface RoadmapPlan {
  generatedAt: string;
  /** One sentence that sums up the buyer's game. */
  headline: string;
  /** Opening note to the buyer, second person, 2-3 short paragraphs separated by a blank line. No author. */
  opening: string;
  startingPoint: { today: string; bottleneck: string };
  /** `reading`: what their Human Design means for their business, second person, 1-2 paragraphs. */
  player: { essence: string; reading: string; strengths: string[]; watchOut: string[] };
  position: { represent: string; message: string };
  game: { create: string[]; sell: string[] };
  /** 30 days, one action per day. `weeks` groups days 1-7, 8-14, 15-21, 22-30. Day number = index + 1. */
  route: {
    weeks: { title: string; focus: string }[];
    days: { title: string; action: string; minutes: number }[];
  };
  nextMove: string;
  answer: { question: string; response: string } | null;
  /** Closing words, second person, one short paragraph. No signature. */
  closing: string;
}

export interface Portal {
  email: string;
  name: string | null;
  tier: "general" | "vip";
  roadmap: { submittedAt: string; answers: RoadmapAnswers } | null;
  /** Not sent by the backend yet: absent means "being prepared". */
  humanDesign?: HumanDesign | null;
  plan?: RoadmapPlan | null;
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
