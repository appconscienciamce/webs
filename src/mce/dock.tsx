"use client";

import { useEffect, useRef, useState } from "react";

/** Keeps its button at the bottom of the screen while the photos pass, and takes it away when the footer arrives. */
export function Dock({ children }: { children: React.ReactNode }) {
  const endRef = useRef<HTMLElement>(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      setAway(entry.isIntersecting || entry.boundingClientRect.top < 0);
    });
    watch.observe(endRef.current!);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="dock" data-away={away || undefined}>
      {children}
      <i className="dock-end" ref={endRef} />
    </div>
  );
}
