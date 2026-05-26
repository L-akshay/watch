"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { KanjiWatermark } from "@/components/shared/KanjiWatermark";
import { BRAND } from "@/lib/constants";

type Panel = {
  kanji: string;
  romaji: string;
  meaning: string;
  body: string;
  image: string;
  imageAlt: string;
};

const PANELS: Panel[] = [
  {
    kanji: "一期一会",
    romaji: "いちごいちえ",
    meaning: "同じ瞬間は、二度とこない",
    body: "だからこそ、急がずに向き合いたい。私たちの時計づくりは、その思いから始まります。",
    image:
      "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=2000&q=85",
    imageAlt: "静止した時計針の接写",
  },
  {
    kanji: "侘寂",
    romaji: "わびさび",
    meaning: "わずかな揺らぎまで、美しく",
    body: "磨いた金属には、手で仕上げたものだけが持つ表情があります。完璧すぎないから、長く見ていられるのです。",
    image:
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=2000&q=85",
    imageAlt: "刷毛目のある金属表面の接写",
  },
  {
    kanji: "間",
    romaji: "ま",
    meaning: "余白が、時間を深くする",
    body: `針が進む音だけでなく、そのあいだにある静けさも大切にしたい。${BRAND.name}の文字盤には、その余白があります。`,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=2000&q=85",
    imageAlt: "余白を活かした白い時計文字盤",
  },
];

export function Philosophy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
      if (panels.length === 0) return;

      if (prefersReducedMotion) {
        gsap.set(panels, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(panels[0], { opacity: 1, y: 0 });
      panels.slice(1).forEach((p) => gsap.set(p, { opacity: 0, y: 30 }));

      const totalScroll = (panels.length - 1) * window.innerHeight * 1.1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              panels.length - 1,
              Math.round(self.progress * (panels.length - 1)),
            );
            setActiveIndex(idx);
          },
        },
      });

      for (let i = 0; i < panels.length - 1; i++) {
        const current = panels[i];
        const next = panels[i + 1];
        tl.to(
          current,
          { opacity: 0, y: -30, duration: 1, ease: "power2.inOut" },
          i,
        ).to(
          next,
          { opacity: 1, y: 0, duration: 1, ease: "power2.inOut" },
          i,
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="asanoha-overlay relative h-screen w-full overflow-hidden bg-kinari"
      aria-label="哲学"
    >
      <KanjiWatermark character="道" position="right" className="text-ai" />

      <div className="absolute left-6 top-10 z-30 md:left-12 md:top-14 lg:left-20">
        <span className="font-jp text-[12px] tracking-[0.35em] text-ai/60">
          哲学
        </span>
      </div>

      <div ref={trackRef} className="relative h-full w-full">
        {PANELS.map((panel, i) => (
          <div
            key={panel.romaji}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className="absolute inset-0 flex items-center"
            aria-hidden={activeIndex !== i}
          >
            <div className="relative z-10 mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:px-12 lg:px-20">
              <div className="flex flex-col gap-6">
                <span className="font-mono text-[11px] tracking-[0.3em] text-gin">
                  0{i + 1} / 0{PANELS.length}
                </span>
                <h3 className="font-jp text-[64px] font-bold leading-none text-ai md:text-[96px]">
                  {panel.kanji}
                </h3>
                <div className="flex flex-col gap-1">
                  <span className="font-jp text-[24px] text-ai md:text-[32px]">
                    {panel.romaji}
                  </span>
                  <span className="font-jp text-[13px] tracking-[0.2em] text-ai/60">
                    {panel.meaning}
                  </span>
                </div>
                <p className="max-w-[440px] font-jp text-[22px] leading-relaxed text-ai/80 md:text-[28px]">
                  {panel.body}
                </p>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[3/4]">
                <Image
                  src={panel.image}
                  alt={panel.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={85}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kinari/30 to-transparent" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3 md:right-12 lg:right-20">
        {PANELS.map((panel, i) => (
          <span
            key={panel.romaji}
            aria-label={`${panel.kanji}、${i + 1}枚目`}
            className={cn(
              "h-2 w-2 rounded-full border border-ai/30 transition-all duration-500",
              activeIndex === i
                ? "scale-125 border-sakura bg-sakura"
                : "bg-transparent",
            )}
          />
        ))}
      </div>
    </section>
  );
}
