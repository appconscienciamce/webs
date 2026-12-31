"use server";

import { club, event, formNotes, published, trip, type ApplicationKind, type FormCopy } from "@/content/mce";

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
const MAX_LENGTH = 2000;
const TIMEOUT_MS = 10_000;

const read = (data: FormData, name: string) => {
  const value = data.get(name);
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
};

function isValid(type: string, value: string) {
  if (!value) return false;
  if (type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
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

  if (!published) return { status: "preview", message: formNotes.previewSent };

  // Hidden from people: only a bot fills it. It gets the same answer as everyone, so it learns nothing.
  if (read(data, "leave_empty")) {
    console.warn(`[mce intake] dropped a "${kind}" form: the hidden field was filled`);
    return { status: "sent" };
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
