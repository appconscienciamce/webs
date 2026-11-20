import type { ReactNode } from "react";

/** Line icons for the portal (24px grid, 1.7 stroke). Decorative: labels live on the controls. */
const PATHS = {
  home: <path d="M3.5 11 12 4l8.5 7M5.5 9.7V20h13V9.7M10 20v-5.5h4V20" />,
  flag: <path d="M5.5 21V4M5.5 4.5h11l-2.2 3.7 2.2 3.8h-11" />,
  user: (
    <>
      <circle cx="12" cy="8.2" r="3.6" />
      <path d="M4.8 20.5c.7-3.8 3.6-6 7.2-6s6.5 2.2 7.2 6" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z" />
    </>
  ),
  gamepad: (
    <>
      <rect x="2.8" y="7.2" width="18.4" height="10.6" rx="5" />
      <path d="M8 10.4v4.2M5.9 12.5h4.2M15.5 11.2h.01M18 13.8h.01" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  chat: <path d="M4 5.5h16v10.8H10.5L6.4 20v-3.7H4z" />,
  pencil: <path d="M4 20h4.2L19.4 8.8a2.1 2.1 0 0 0 0-3l-1.2-1.2a2.1 2.1 0 0 0-3 0L4 15.8zM13.5 6l4.5 4.5" />,
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  send: <path d="m21 3-9.5 9.5M21 3l-6.4 18-3.1-8.5L3 9.4z" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M2.8 19.5c.6-3.3 3-5 6.2-5s5.6 1.7 6.2 5M16 5.6a3.2 3.2 0 0 1 0 5.8M18 14.8c1.9.5 3.1 2 3.4 4.4" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  moon: <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2z" />,
  check: <path d="m5 12.5 4.4 4.4L19 7.2" />,
  trash: <path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l.8 13h9.4l.8-13M10 10.5v6M14 10.5v6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  alert: (
    <>
      <path d="M12 4 2.8 19.5h18.4z" />
      <path d="M12 10v4.5M12 17.2h.01" />
    </>
  ),
  chevron: <path d="m6 9.5 6 6 6-6" />,
  arrowLeft: <path d="M19 12H5M11 5.5 4.5 12l6.5 6.5" />,
  arrowRight: <path d="M5 12h14M13 5.5l6.5 6.5-6.5 6.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  flame: <path d="M12 21c4 0 6.5-2.8 6.5-6.2 0-2.6-1.6-4.2-2.8-5.8-.4 1.3-1.2 2-2.2 2 .6-3.2-.9-6-3.5-8-.2 3.3-1.8 5-3.3 6.6C5.5 11.3 5.5 13 5.5 14.8 5.5 18.2 8 21 12 21z" />,
  bolt: <path d="M13.5 3 5 13.5h6L10 21l9-11h-6z" />,
  layers: <path d="m12 3.5 9 4.7-9 4.7-9-4.7zM3 12.4l9 4.7 9-4.7M3 16.6l9 4.7 9-4.7" />,
  link: <path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1" />,
  sparkle: <path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2zM19 3.5v3M17.5 5h3" />,
  save: <path d="M5 4.5h11.5L19.5 7.5V19.5H5zM8.5 4.5v5h6.5v-5M8.5 19.5V14h7v5.5" />,
  undo: <path d="M9 7 4.5 11.5 9 16M5 11.5h9.5a5 5 0 0 1 0 10H11" />,
  expand: <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />,
  question: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M9.4 9.4a2.7 2.7 0 1 1 3.9 2.4c-.9.5-1.3 1-1.3 2M12 16.9h.01" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r=".6" />
    </>
  ),
  tag: <path d="M3.5 12.2V4.5h7.7l9.3 9.3-7.7 7.7zM8 8.5h.01" />,
  quote: <path d="M5 17.5V12c0-3.4 1.7-5.5 4.8-6M13 17.5V12c0-3.4 1.7-5.5 4.8-6M5 12h4.5v5.5H5zM13 12h4.5v5.5H13z" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className ? `icon ${className}` : "icon"}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}

export type DayKind = "write" | "record" | "publish" | "talk" | "review" | "rest";

const KIND_ICON: Record<DayKind, IconName> = {
  write: "pencil",
  record: "mic",
  publish: "send",
  talk: "users",
  review: "eye",
  rest: "moon",
};

export function KindIcon({ kind, className }: { kind: DayKind; className?: string }) {
  return <Icon name={KIND_ICON[kind] ?? "pencil"} className={className} />;
}

/**
 * The landing's desktop folder, small: a dark folder with two paper sheets that rise when the
 * link that wraps it is hovered, focused or current (see `.mini-folder` in portal.css).
 */
export function MiniFolder() {
  return (
    <span className="mini-folder" aria-hidden="true">
      <svg className="mini-folder-back" viewBox="0 0 96 76">
        <path d="M7 4h24.5c1.9 0 3.7.8 5 2.3l3 3.4c1.3 1.5 3.1 2.3 5 2.3H89a5 5 0 0 1 5 5v50a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z" />
      </svg>
      <i className="mini-folder-sheet is-a" />
      <i className="mini-folder-sheet is-b" />
      <i className="mini-folder-front" />
    </span>
  );
}
