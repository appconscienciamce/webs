"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE_S, requestAccess } from "@/lib/roadmap-portal";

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
