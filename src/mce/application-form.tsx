"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitApplication, type FormState } from "@/app/(mce)/actions";
import { CtaContent } from "@/components/cta-content";
import { leerAtribucion } from "@/components/sierra-tracking";
import { PhoneField } from "@/components/thanks/phone-field-lazy";
import { formNotes, MAX_ANSWER, phoneCopy, type FormCopy } from "@/content/mce";

const INITIAL: FormState = { status: "idle" };

/** A dropped connection rejects the call: without this the page would crash and take the answers with it. */
async function submit(previous: FormState, data: FormData): Promise<FormState> {
  try {
    return await submitApplication(previous, data);
  } catch {
    return { status: "failed", message: formNotes.failed };
  }
}

function NextStep({ next }: { next: NonNullable<FormCopy["next"]> }) {
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <>
      <Link href={next.href} className="button">
        <CtaContent label={next.label} />
      </Link>
      {saved === null ? (
        <button
          type="button"
          className="link"
          onClick={async () => {
            const url = new URL(next.href, location.href).href;
            // Some in-app browsers refuse the clipboard or lack it: then the link is shown to be copied by hand.
            const copied = (await navigator.clipboard?.writeText(url).then(() => true, () => false)) ?? false;
            setSaved(copied ? next.copied : url);
          }}
        >
          {next.later}
        </button>
      ) : (
        <p className="form-saved" role="status">
          {saved}
        </p>
      )}
    </>
  );
}

export function ApplicationForm({ copy }: { copy: FormCopy }) {
  const [state, action, pending] = useActionState(submit, INITIAL);
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  // Same id on every retry, so an answer stored behind a failed response can be told apart.
  /** Sending the same answers again keeps the id, so a retry is not counted twice; a correction is a new one. */
  const sent = useRef({ answers: "", id: "" });
  // `pending` only changes on the next render: a fast double tap gets there first.
  const busy = useRef(false);
  const done = state.status === "sent" || state.status === "preview";
  const router = useRouter();
  const { thanks } = copy;
  const waiting = pending || (done && !!thanks);

  useEffect(() => {
    if (!pending) busy.current = false;
  }, [pending]);

  useEffect(() => {
    if (thanks) router.prefetch(thanks);
  }, [router, thanks]);

  useEffect(() => {
    // Replaced, so going back does not offer to send it again.
    if (done && thanks) router.replace(thanks);
  }, [router, done, thanks]);

  useEffect(() => {
    if (state.status === "invalid") {
      const first = state.invalid?.[0];
      // The phone travels in a hidden input: the one to correct is the visible one.
      const field = first === "phone" ? ".phone-row > [type=tel]" : `[name="${first}"]`;
      formRef.current?.querySelector<HTMLElement>(field)?.focus();
    }
    if (state.status === "failed") messageRef.current?.focus();
    if (done) sentRef.current?.focus();
  }, [state, done]);

  if (done && !thanks) {
    return (
      <div className="form-sent" ref={sentRef} tabIndex={-1} role="status">
        <h2>{copy.sentTitle}</h2>
        {copy.sent && <p>{copy.sent}</p>}
        {copy.next && <NextStep next={copy.next} />}
        {state.message && <p className="form-note">{state.message}</p>}
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className="form"
      action={action}
      aria-busy={waiting}
      onSubmit={(e) => {
        // Dispatched by hand: a form action clears the fields, and a rejected answer has to stay written.
        e.preventDefault();
        if (busy.current || waiting) return;
        busy.current = true;
        const data = new FormData(e.currentTarget);
        const answers = JSON.stringify(copy.fields.map((field) => data.get(field.name)));
        if (sent.current.answers !== answers) sent.current = { answers, id: crypto.randomUUID() };
        data.set("submissionId", sent.current.id);
        for (const [name, value] of Object.entries(leerAtribucion().utm)) if (value) data.set(name, value);
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="kind" value={copy.kind} />
      <div className="form-trap" aria-hidden="true">
        <label>
          No completar
          <input name="leave_empty" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {copy.fields.map((field) => {
        if (field.type === "tel") return <PhoneField key={field.name} copy={phoneCopy} />;
        const shared = {
          name: field.name,
          autoComplete: field.autoComplete,
          required: true,
          maxLength: MAX_ANSWER,
          "aria-invalid": state.invalid?.includes(field.name) || undefined,
        };
        return (
          <label key={field.name} className="field">
            <span>{field.label}</span>
            {field.type === "textarea" ? <textarea rows={3} {...shared} /> : <input type={field.type} {...shared} />}
          </label>
        );
      })}

      <button type="submit" className="button" disabled={waiting}>
        <CtaContent label={waiting ? copy.sending : copy.submit} />
      </button>
      <p className="form-privacy">
        {formNotes.privacy[0]}{" "}
        <a href="/privacidad" target="_blank">
          {formNotes.privacy[1]}
        </a>
      </p>
      {state.message && !done && (
        <p className="form-error" ref={messageRef} tabIndex={-1} role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
