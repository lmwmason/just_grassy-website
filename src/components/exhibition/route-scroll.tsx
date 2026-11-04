"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Open new routes at their title; preserve native back/forward restoration and anchors. */
export function RouteScroll() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const restoredPath = useRef<string | null>(null);

  useEffect(() => {
    const restore = () => { restoredPath.current = window.location.pathname; };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const restoring = restoredPath.current === pathname;
    restoredPath.current = null;
    if (restoring || window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    // Repeat after the outgoing page's scroll animation and pin cleanup.
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}
