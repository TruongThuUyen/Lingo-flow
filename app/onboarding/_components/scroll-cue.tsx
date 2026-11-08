"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownIcon } from "@/app/_components/icons";

export function ScrollCue() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isAtEnd, setIsAtEnd] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsAtEnd(entry.isIntersecting),
      { rootMargin: "0px 0px -96px 0px" },
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, []);

  function scrollDown() {
    window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
  }

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
      {isAtEnd ? null : (
        <button
          type="button"
          onClick={scrollDown}
          aria-label="Scroll down"
          className="fixed bottom-6 left-1/2 z-20 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-surface text-text-secondary shadow-float transition-colors hover:text-primary"
        >
          <ArrowDownIcon className="size-4" />
        </button>
      )}
    </>
  );
}
