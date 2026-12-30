"use client";

import { useEffect, useRef, useState } from "react";

/** Pauses decorative SVG loops while the graphic is offscreen. */
export function useOrbitPause<T extends Element>(active = true) {
  const ref = useRef<T>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!active || !element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { rootMargin: "80px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [active]);

  return { ref, paused };
}
