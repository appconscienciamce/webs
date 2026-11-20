"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useDays } from "@/components/roadmap/days-provider";
import { Icon } from "@/components/roadmap/icons";

export interface EditorCopy {
  label: string;
  placeholder: string;
  save: string;
  edit: string;
  delete: string;
  cancel: string;
  deleteAsk: string;
  deleteYes: string;
  markDone: string;
  undo: string;
  doneState: string;
  saving: string;
  saved: string;
  error: string;
  retry: string;
  unsaved: string;
  hint: string;
  empty: string;
  /** "{n}" and "{max}" placeholders. */
  count: string;
  yourAnswer: string;
}

export const MAX_TEXT = 5000;

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));

/**
 * The exercise of one day, inside the app: write, save, edit, delete and mark done. Shared by the
 * "Hoy" card and the day modal. The draft lives here; the saved work lives in <DaysProvider>.
 */
export function DayEditor({ day, copy, onDone }: { day: number; copy: EditorCopy; onDone?: () => void }) {
  const days = useDays();
  const id = useId();
  const saved = days.get(day)?.text ?? null;
  const done = days.isDone(day);
  const status = days.status(day);

  const [draft, setDraft] = useState(saved ?? "");
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const writing = editing || saved === null;

  // A new day starts clean (the parent also re-keys this component per day).
  useEffect(() => {
    if (editing) areaRef.current?.focus({ preventScroll: true });
  }, [editing]);

  const trimmed = draft.trim();
  const dirty = trimmed !== (saved ?? "");

  // A retry that went through leaves the writing mode.
  useEffect(() => {
    if (status === "saved" && editing && !dirty) setEditing(false);
  }, [status, editing, dirty]);

  const submit = async () => {
    if (!trimmed || (saved !== null && !dirty)) {
      setEditing(false);
      return;
    }
    setEditing(false);
    const ok = await days.save(day, { text: trimmed });
    if (!ok) setEditing(true);
  };

  const startEdit = () => {
    setDraft(saved ?? "");
    setEditing(true);
  };

  const cancel = () => {
    setDraft(saved ?? "");
    setEditing(false);
  };

  const confirmDelete = async () => {
    setConfirming(false);
    setDraft("");
    setEditing(false);
    await days.remove(day);
  };

  const toggleDone = async () => {
    const next = !done;
    // Ticking with unsaved writing on the page saves that writing too: nothing gets lost.
    const unsaved: { text?: string } = writing && trimmed && dirty ? { text: trimmed } : {};
    if (unsaved.text) setEditing(false);
    const ok = await days.save(day, { ...unsaved, done: next });
    if (!ok && unsaved.text) setEditing(true);
    if (ok && next) onDone?.();
  };

  return (
    <div className="editor">
      {writing ? (
        <div className="editor-field">
          <label className="editor-label" htmlFor={`${id}-text`}>
            {copy.label}
          </label>
          <textarea
            ref={areaRef}
            id={`${id}-text`}
            className="editor-area"
            value={draft}
            maxLength={MAX_TEXT}
            rows={6}
            placeholder={copy.placeholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                e.preventDefault();
                void submit();
              }
              if (e.key === "Escape" && saved !== null) {
                e.stopPropagation();
                cancel();
              }
            }}
            aria-describedby={`${id}-meta`}
          />
          <div className="editor-meta" id={`${id}-meta`}>
            <span className={draft.length > MAX_TEXT - 200 ? "is-near" : undefined}>{fill(copy.count, { n: draft.length, max: MAX_TEXT })}</span>
            <span className="editor-hint">{copy.hint}</span>
          </div>
          <div className="editor-actions">
            <button type="button" className="btn btn-primary" onClick={submit} disabled={!trimmed || (saved !== null && !dirty)}>
              <Icon name="save" />
              {copy.save}
            </button>
            {saved !== null && (
              <button type="button" className="btn btn-secondary" onClick={cancel}>
                {copy.cancel}
              </button>
            )}
            {dirty && trimmed && <span className="editor-unsaved">{copy.unsaved}</span>}
          </div>
        </div>
      ) : (
        <div className="editor-note">
          <p className="editor-note-label">
            <Icon name="pencil" />
            {copy.yourAnswer}
          </p>
          <p className="editor-note-text">{saved}</p>
          <div className="editor-actions">
            <button type="button" className="btn btn-secondary btn-small" onClick={startEdit}>
              <Icon name="pencil" />
              {copy.edit}
            </button>
            {confirming ? (
              <span className="editor-confirm" role="alertdialog" aria-label={copy.deleteAsk}>
                <span>{copy.deleteAsk}</span>
                <button type="button" className="btn btn-danger btn-small" onClick={confirmDelete}>
                  {copy.deleteYes}
                </button>
                <button type="button" className="btn btn-ghost btn-small" onClick={() => setConfirming(false)}>
                  {copy.cancel}
                </button>
              </span>
            ) : (
              <button type="button" className="btn btn-ghost btn-small" onClick={() => setConfirming(true)}>
                <Icon name="trash" />
                {copy.delete}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="editor-foot">
        <button type="button" className={`btn btn-small ${done ? "btn-secondary is-done" : "btn-primary"}`} onClick={toggleDone} aria-pressed={done}>
          <Icon name={done ? "undo" : "check"} />
          {done ? `${copy.doneState} · ${copy.undo}` : copy.markDone}
        </button>
        <p className={`editor-status is-${status}`} role="status" aria-live="polite">
          {status === "saving" && copy.saving}
          {status === "saved" && copy.saved}
          {status === "error" && (
            <>
              {copy.error} —{" "}
              <button type="button" className="editor-retry" onClick={() => void days.retry(day)}>
                {copy.retry}
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
