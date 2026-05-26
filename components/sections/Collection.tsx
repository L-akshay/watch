"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { WATCHES, type Watch } from "@/lib/watches";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { KanjiWatermark } from "@/components/shared/KanjiWatermark";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const SPEC_LABELS: Record<keyof Watch["specs"], string> = {
  case: "ケース",
  movement: "ムーブメント",
  waterResistance: "防水",
  powerReserve: "駆動時間",
  diameter: "直径",
  crystal: "風防",
};

const SEASON_FILTERS = [
  { label: "すべて", value: "all", color: "#1B3A4B", note: "藍" },
  { label: "春", value: "春", color: "#D4A5A5", note: "桜" },
  { label: "秋", value: "秋", color: "#E0A935", note: "山吹" },
  { label: "冬", value: "冬", color: "#101214", note: "呂色" },
] as const;

const WATCH_ACCENTS: Record<string, { color: string; wash: string; name: string }> = {
  harukaze: { color: "#D4A5A5", wash: "rgba(212,165,165,0.16)", name: "桜色" },
  momiji: { color: "#E0A935", wash: "rgba(224,169,53,0.16)", name: "山吹" },
  fuyuzora: { color: "#1B3A4B", wash: "rgba(27,58,75,0.14)", name: "藍" },
};

export function Collection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openWatch, setOpenWatch] = useState<Watch | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<(typeof SEASON_FILTERS)[number]["value"]>("all");

  const visibleWatches = useMemo(
    () =>
      selectedSeason === "all"
        ? WATCHES
        : WATCHES.filter((watch) => watch.season === selectedSeason),
    [selectedSeason],
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length === 0) return;

      if (prefersReducedMotion) {
        gsap.set(cards, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(cards, { opacity: 0, y: 60 });
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAppointment = () => {
    setOpenWatch(null);
    toast.success("ご予約を承りました", {
      description: "アトリエより48時間以内にご連絡いたします。",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="relative w-full overflow-hidden bg-shironeri py-24 md:py-32 lg:py-40"
      aria-label="コレクション"
    >
      <KanjiWatermark character="美" position="left" className="text-ai" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="コレクション"
            title="季節で選ぶ、静かな一本"
            titleJp="色と時"
          />

          <div className="flex flex-wrap gap-2" aria-label="季節で絞り込む">
            {SEASON_FILTERS.map((filter) => {
              const active = selectedSeason === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setSelectedSeason(filter.value)}
                  aria-pressed={active}
                  className={cn(
                    "group inline-flex h-11 items-center gap-2 border px-4 font-jp text-[12px] tracking-[0.22em] transition-all duration-300",
                    active
                      ? "border-ai bg-ai text-kinari shadow-[0_14px_30px_-22px_rgba(16,18,20,0.65)]"
                      : "border-ai/15 bg-kinu/70 text-ai/70 hover:-translate-y-0.5 hover:border-ai/35 hover:text-ai",
                  )}
                >
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full border border-current/20"
                    style={{ backgroundColor: filter.color }}
                  />
                  <span>{filter.label}</span>
                  <span className={cn("text-[10px]", active ? "text-kinari/65" : "text-ai/35")}>
                    {filter.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-16 -mx-6 flex snap-x snap-mandatory overflow-x-auto px-6 pb-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {visibleWatches.map((watch, i) => {
              const accent = WATCH_ACCENTS[watch.id];
              return (
                <motion.div
                  layout
                  key={watch.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
                  className="group relative mr-4 w-[82vw] shrink-0 snap-start last:mr-0 md:mr-0 md:w-auto"
                >
                  <button
                    type="button"
                    onClick={() => setOpenWatch(watch)}
                    aria-label={`${watch.name}の詳細を見る`}
                    className="relative flex w-full flex-col gap-6 overflow-hidden rounded-sm border border-ai/10 bg-kinu/80 p-6 text-left shadow-[0_8px_30px_-12px_rgba(27,58,75,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-ai/30 hover:shadow-[0_26px_70px_-28px_rgba(16,18,20,0.45)] md:p-8"
                    style={{
                      boxShadow: `inset 0 0 0 1px ${accent.wash}`,
                    }}
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-0 h-full w-1 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ backgroundColor: accent.color }}
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                      style={{ backgroundColor: accent.wash }}
                    />

                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-kinari/60">
                      <Image
                        src={watch.image}
                        alt={`${watch.name}、${watch.season}の時計`}
                        fill
                        sizes="(min-width: 1024px) 28vw, (min-width: 768px) 33vw, 82vw"
                        quality={85}
                        className="object-cover transition-transform ease-out group-hover:scale-[1.055] [transition-duration:1200ms]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-70"
                        style={{ background: `linear-gradient(180deg, transparent 45%, ${accent.wash})` }}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-jp text-[11px] tracking-[0.3em] text-ai/45">
                        {watch.season}の章 — {accent.name} — 0{i + 1}
                      </span>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-jp text-[30px] font-light leading-none text-ai md:text-[36px]">
                          {watch.name}
                        </h3>
                        <span className="font-mono text-[12px] text-ai/50">
                          {watch.nameJp}
                        </span>
                      </div>
                      <span className="font-mono text-[13px] tracking-wider text-ai/80">
                        {watch.price}
                      </span>
                    </div>

                    <p className="text-[14px] leading-relaxed text-ai/70 line-clamp-3">
                      {watch.description}
                    </p>

                    <MagneticButton
                      as="span"
                      className="mt-2 font-jp text-[12px] tracking-[0.3em] text-ai transition-colors group-hover:text-beni"
                    >
                      詳細を見る
                      <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                        →
                      </span>
                    </MagneticButton>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <Dialog open={!!openWatch} onOpenChange={(o) => !o && setOpenWatch(null)}>
        <DialogContent className="max-w-3xl border-gin/30 bg-kinu p-0 sm:rounded-sm">
          {openWatch && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-kinari md:aspect-auto">
                <Image
                  src={openWatch.image}
                  alt={`${openWatch.name}の詳細写真`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={90}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-6 p-8 md:p-10">
                <DialogHeader className="gap-1 text-left">
                  <span className="font-jp text-[11px] tracking-[0.3em] text-gin">
                    {openWatch.season}のコレクション
                  </span>
                  <DialogTitle className="font-jp text-[36px] font-light leading-none text-ai">
                    {openWatch.name}{" "}
                    <span className="font-mono text-[14px] text-ai/60">
                      {openWatch.nameJp}
                    </span>
                  </DialogTitle>
                  <DialogDescription className="font-mono text-[13px] tracking-wider text-ai/80">
                    {openWatch.price}
                  </DialogDescription>
                </DialogHeader>

                <p className="text-[14px] leading-relaxed text-ai/75">
                  {openWatch.description}
                </p>

                <dl className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-gin/30 pt-5 text-[13px]">
                  {Object.entries(openWatch.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-baseline justify-between gap-4 border-b border-gin/15 pb-2"
                    >
                      <dt className="font-jp text-[11px] tracking-[0.25em] text-ai/50">
                        {SPEC_LABELS[key as keyof Watch["specs"]]}
                      </dt>
                      <dd className="text-right text-ai/85">{value}</dd>
                    </div>
                  ))}
                </dl>

                <Button
                  onClick={handleAppointment}
                  className="mt-2 h-11 rounded-sm bg-ai font-jp text-[12px] tracking-[0.3em] text-kinari hover:bg-beni hover:text-kinari"
                >
                  来店予約を申し込む
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
