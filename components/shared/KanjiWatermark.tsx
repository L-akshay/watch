"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type KanjiWatermarkProps = {
  character: string;
  position: "left" | "right" | "center";
  className?: string;
};

export function KanjiWatermark({
  character,
  position,
  className,
}: KanjiWatermarkProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: 30,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            gsap.set(el, {
              y: gsap.utils.mapRange(0, 1, -30, 30, self.progress),
            });
          },
        },
      });
    }, el.parentElement ?? undefined);

    return () => ctx.revert();
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-1/2 z-0 select-none font-jp text-[150px] font-light leading-none opacity-[0.035] md:text-[300px]",
        position === "left" && "-left-10 -translate-y-1/2 md:-left-16",
        position === "right" && "-right-10 -translate-y-1/2 md:-right-16",
        position === "center" && "left-1/2 -translate-x-1/2 -translate-y-1/2",
        className,
      )}
      style={{ userSelect: "none", pointerEvents: "none" }}
    >
      {character}
    </span>
  );
}
