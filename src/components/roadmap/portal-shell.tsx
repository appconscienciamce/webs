"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Icon, MiniFolder } from "@/components/roadmap/icons";
import { KnotBackground } from "@/components/roadmap/knot-background";
import { RouteMeter, type RouteCopy } from "@/components/roadmap/route-tracker";
import { Win } from "@/components/roadmap/win";

export interface ShellSection {
  id: string;
  label: string;
  /** File name in the window bar, e.g. "mi-juego.txt". */
  file: string;
  content: ReactNode;
}

interface ShellCopy {
  menu: string;
  close: string;
  previous: string;
  next: string;
  sections: string;
  windowTitle: string;
  routeTitle: string;
}

/**
 * The portal as an app: a sidebar panel flush to the left edge with the sections and one section on screen at a time.
 * The open section lives in the URL hash, so reload and the back button keep the place.
 * On phones the sidebar is a drawer behind a menu button.
 */
export function PortalShell({
  sections,
  brand,
  person,
  footer,
  copy,
  route,
}: {
  sections: ShellSection[];
  brand: string;
  person: ReactNode;
  footer: ReactNode;
  copy: ShellCopy;
  /** Copy of the 30-day tracker in the sidebar (its numbers come from <DaysProvider>). */
  route?: { copy: RouteCopy };
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [drawer, setDrawer] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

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
    // Focus the new section's area for screen readers and keyboards.
    requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrawer(false);
      menuRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const previous = sections[index - 1];
  const next = sections[index + 1];

  return (
    <div className={`app${drawer ? " has-drawer" : ""}`}>
      <KnotBackground />
      <header className="app-topbar">
        <button ref={menuRef} type="button" className="app-menu-button" onClick={() => setDrawer(true)} aria-expanded={drawer}>
          <span aria-hidden="true" className="app-burger" />
          {copy.menu}
        </button>
        <span className="app-topbar-title">{current?.label}</span>
        <span className="app-topbar-count" aria-hidden="true">
          {index + 1}/{sections.length}
        </span>
      </header>

      <div className="app-scrim" onClick={() => setDrawer(false)} aria-hidden="true" />

      <aside className="app-sidebar" aria-label={copy.sections}>
        <div className="app-sidebar-win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="win-file">{copy.windowTitle}</span>
            <button type="button" className="app-close" onClick={() => setDrawer(false)}>
              {copy.close}
            </button>
          </div>
          <div className="app-sidebar-body">
            <p className="app-brand">{brand}</p>
            <div className="app-person">{person}</div>
            {route && <RouteMeter copy={route.copy} title={copy.routeTitle} />}
            <nav aria-label={copy.sections}>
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
                      <MiniFolder />
                      <span className="app-nav-label">{section.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {footer && <div className="app-sidebar-foot">{footer}</div>}
          </div>
        </div>
      </aside>

      <main ref={mainRef} className="app-main" tabIndex={-1}>
        {current && (
          <Win key={current.id} file={current.file} className="app-section" as="div">
            {current.content}
          </Win>
        )}
        {(previous || next) && (
          <nav className="app-pager" aria-label={copy.sections}>
            {previous ? (
              <button type="button" className="pager-btn is-prev" onClick={() => go(previous.id)}>
                <Icon name="arrowLeft" />
                <span className="pager-text">
                  <small>{copy.previous}</small>
                  <strong>{previous.label}</strong>
                </span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button type="button" className="pager-btn is-next" onClick={() => go(next.id)}>
                <span className="pager-text">
                  <small>{copy.next}</small>
                  <strong>{next.label}</strong>
                </span>
                <Icon name="arrowRight" />
              </button>
            )}
          </nav>
        )}
      </main>
    </div>
  );
}
