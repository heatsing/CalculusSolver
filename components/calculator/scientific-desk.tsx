"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { mountDesk } from "./desk/mount";

/** A scoped keypad with an optional slot for the route's own solver and results. */
export function ScientificDesk({
  children,
  pageTitle,
}: {
  children?: ReactNode;
  pageTitle?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (host.current) return mountDesk(host.current, pageTitle);
  }, [pageTitle]);
  return (
    <div
      ref={host}
      data-scientific-desk=""
      className="min-w-0 scroll-mt-20 text-left"
    >
      {children}
    </div>
  );
}
