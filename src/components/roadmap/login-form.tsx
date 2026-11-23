"use client";

import { useActionState } from "react";
import { type LoginState, login } from "@/app/(bootcamp)/roadmap/actions";
import { portal } from "@/content/portal";

const copy = portal.login;

export function LoginForm({ expired }: { expired: boolean }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, { error: null, email: "" });
  const message = state.error ? copy.errors[state.error] : expired ? copy.errors.expired : null;

  return (
    <form className="portal-form" action={action} aria-busy={pending}>
      <label className="portal-label" htmlFor="portal-email">
        {copy.emailLabel}
      </label>
      <input
        id="portal-email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        maxLength={320}
        defaultValue={state.email}
        placeholder={copy.emailPlaceholder}
        className="portal-input"
        aria-invalid={state.error === "invalid" || state.error === "not-buyer"}
        aria-describedby={message ? "portal-error" : undefined}
      />
      {message && (
        <p id="portal-error" className="portal-error" role="alert">
          {message}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
