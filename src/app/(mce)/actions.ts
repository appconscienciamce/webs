"use server";

import { headers } from "next/headers";
import { club, event, formNotes, isOpen, MAX_ANSWER, trip, type ApplicationKind, type FormCopy } from "@/content/mce";

export type FormState = {
  status: "idle" | "invalid" | "failed" | "sent" | "preview";
  message?: string;
  invalid?: string[];
};

const FORMS: Record<ApplicationKind, FormCopy> = {
  club_mce: club.form,
  viaje_mistico: trip.form,
  clase_2027: event.form,
};
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const TIMEOUT_MS = 10_000;
/** The rule of the endpoint (zod): an address it would refuse is marked in the form, not lost on the way. */
const EMAIL = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i;

/** Per connection, in the memory of this instance: friction for a script. Generous, because phones share their address. */
const LIMIT = { max: 20, windowMs: 10 * 60_000 };
const recent = new Map<string, number[]>();

function isFlooding(address: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(address) ?? []).filter((time) => now - time < LIMIT.windowMs);
  recent.set(address, [...times, now].slice(-LIMIT.max - 1));
  return times.length >= LIMIT.max;
}

const read = (data: FormData, name: string) => {
  const value = data.get(name);
  // Forms send each line break as two characters, and the field counted one.
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim().slice(0, MAX_ANSWER) : "";
};

function isValid(type: string, value: string) {
  if (!value) return false;
  if (type === "email") return value.length <= 254 && EMAIL.test(value);
  // The page already checked it against its country: with the code, the shortest ones have eight digits.
  if (type === "tel") return /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 8;
  return true;
}

/** Validates an application and hands it to MCE_INTAKE_URL. It only reports success when that endpoint accepted it. */
export async function submitApplication(_: FormState, data: FormData): Promise<FormState> {
  const kind = read(data, "kind");
  if (!Object.hasOwn(FORMS, kind)) return { status: "failed", message: formNotes.failed };
  const form = FORMS[kind as ApplicationKind];

  const answers = Object.fromEntries(form.fields.map((field) => [field.name, read(data, field.name)]));
  const invalid = form.fields.filter((field) => !isValid(field.type, answers[field.name])).map((field) => field.name);
  if (invalid.length > 0) return { status: "invalid", message: formNotes.invalid, invalid };

  if (!isOpen[form.kind]) return { status: "preview", message: formNotes.previewSent };

  // Hidden from people: only a bot fills it. It gets the same answer as everyone, so it learns nothing.
  if (read(data, "leave_empty")) {
    console.warn(`[mce intake] dropped a "${kind}" form: the hidden field was filled`);
    return { status: "sent" };
  }

  const address = (await headers()).get("x-forwarded-for")?.split(",")[0].trim();
  if (address && isFlooding(address)) {
    console.warn(`[mce intake] refused a "${kind}" form: too many from the same connection`);
    return { status: "failed", message: formNotes.failed };
  }

  const url = process.env.MCE_INTAKE_URL;
  if (!url) {
    console.error("[mce intake] MCE_INTAKE_URL is not set");
    return { status: "failed", message: formNotes.failed };
  }

  try {
    const token = process.env.MCE_INTAKE_TOKEN;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify({
        kind,
        submissionId: read(data, "submissionId"),
        answers,
        utm: Object.fromEntries(UTM.map((name) => [name, read(data, name)]).filter(([, value]) => value)),
      }),
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`the endpoint answered ${response.status}`);
    return { status: "sent" };
  } catch (error) {
    console.error("[mce intake] not delivered:", error instanceof Error ? error.message : "unknown error");
    return { status: "failed", message: formNotes.failed };
  }
}
