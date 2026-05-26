"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type JapaneseDividerProps = {
  variant?: "brush" | "enso" | "dots";
  className?: string;
};

export function JapaneseDivider({
  variant = "brush",
  className,
}: JapaneseDividerProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "relative z-10 flex justify-center bg-kinari py-20 opacity-0",
        className,
      )}
    >
      {variant === "brush" && (
        <svg width="200" height="20" viewBox="0 0 200 20">
          <path
            d="M0 10 Q50 0 100 10 Q150 20 200 10"
            stroke="#D4A5A5"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === "enso" && (
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r="22"
            stroke="#C0C0C0"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
            strokeDasharray="120 20"
            strokeLinecap="round"
            transform="rotate(-30 30 30)"
          />
        </svg>
      )}

      {variant === "dots" && (
        <div className="flex items-center justify-center gap-3">
          <div className="h-1.5 w-1.5 rounded-full bg-sakura/30" />
          <div className="h-2 w-2 rounded-full bg-sakura/50" />
          <div className="h-1.5 w-1.5 rounded-full bg-sakura/30" />
        </div>
      )}
    </div>
  );
}
