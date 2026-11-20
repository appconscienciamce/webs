import type { ReactNode } from "react";

/**
 * A Mac-style window like the landing's desktop: traffic lights and a file name in the title bar.
 * `paper` is the cream note (the letter); the default is the dark glass window.
 */
export function Win({
  file,
  children,
  paper = false,
  className = "",
  as: Tag = "section",
  labelledBy,
}: {
  file: string;
  children: ReactNode;
  paper?: boolean;
  className?: string;
  as?: "section" | "article" | "div";
  labelledBy?: string;
}) {
  return (
    <Tag className={`win${paper ? " is-paper" : ""}${className ? ` ${className}` : ""}`} aria-labelledby={labelledBy}>
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win-file">{file}</span>
      </div>
      <div className="win-body">{children}</div>
    </Tag>
  );
}
