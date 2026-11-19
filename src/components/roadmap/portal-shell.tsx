"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

export interface ShellSection {
  id: string;
  /** Short number or mark shown in the sidebar, e.g. "01". */
  mark: string;
  label: string;
  content: ReactNode;
}

interface ShellCopy {
  menu: string;
  close: string;
  previous: string;
  next: string;
  sections: string;
}

/**
 * The portal as an app: a sidebar with the sections and one section on screen at a time.
 * The open section lives in the URL hash, so reload and the back button keep the place.
 * On phones the sidebar is a drawer behind a menu button.
 */
export function PortalShell({
  sections,
  brand,
  person,
  footer,
  copy,
}: {
  sections: ShellSection[];
  brand: string;
  person: ReactNode;
  footer: ReactNode;
  copy: ShellCopy;
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [drawer, setDrawer] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const index = Math.max(0, sections.findIndex((s) => s.id === active));
  const current = sections[index];

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (sections.some((s) => s.id === id)) setActive(id);
    };
    // Links inside a section (e.g. the cards on the home section) also just change the hash.
    const onHashChange = () => {
      fromHash();
      setDrawer(false);
      window.scrollTo({ top: 0 });
    };
    fromHash();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [sections]);

  const go = useCallback((id: string) => {
    setDrawer(false);
    if (window.location.hash.slice(1) !== id) window.location.hash = id;
    else setActive(id);
    window.scrollTo({ top: 0 });
    // Focus the new section's heading area for screen readers and keyboards.
    requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const previous = sections[index - 1];
  const next = sections[index + 1];

  return (
    <div className={`app${drawer ? " has-drawer" : ""}`}>
      <header className="app-topbar">
        <button type="button" className="app-menu-button" onClick={() => setDrawer(true)} aria-expanded={drawer}>
          <span aria-hidden="true" className="app-burger" />
          {copy.menu}
        </button>
        <span className="app-topbar-title">{current?.label}</span>
      </header>

      <div className="app-scrim" onClick={() => setDrawer(false)} aria-hidden="true" />

      <aside className="app-sidebar" aria-label={copy.sections}>
        <div className="app-sidebar-head">
          <p className="app-brand">{brand}</p>
          <button type="button" className="app-close" onClick={() => setDrawer(false)}>
            {copy.close}
          </button>
        </div>
        <div className="app-person">{person}</div>
        <nav>
          <ol className="app-nav">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(section.id);
                  }}
                  className={section.id === current?.id ? "is-active" : undefined}
                  aria-current={section.id === current?.id ? "page" : undefined}
                >
                  <span className="app-nav-mark">{section.mark}</span>
                  <span>{section.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="app-sidebar-foot">{footer}</div>
      </aside>

      <main ref={mainRef} className="app-main" tabIndex={-1}>
        <div key={current?.id} className="app-section">
          {current?.content}
        </div>
        {(previous || next) && (
          <nav className="app-pager" aria-label={copy.sections}>
            {previous ? (
              <button type="button" className="app-pager-button" onClick={() => go(previous.id)}>
                <span>{copy.previous}</span>
                <strong>{previous.label}</strong>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button type="button" className="app-pager-button is-next" onClick={() => go(next.id)}>
                <span>{copy.next}</span>
                <strong>{next.label}</strong>
              </button>
            )}
          </nav>
        )}
      </main>
    </div>
  );
}
