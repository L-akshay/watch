"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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

const SPEC_LABELS: Record<keyof Watch["specs"], string> = {
  case: "ケース",
  movement: "ムーブメント",
  waterResistance: "防水",
  powerReserve: "駆動時間",
  diameter: "直径",
  crystal: "風防",
};

export function Collection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openWatch, setOpenWatch] = useState<Watch | null>(null);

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
      className="relative w-full overflow-hidden bg-kinari py-24 md:py-32 lg:py-40"
      aria-label="コレクション"
    >
      <KanjiWatermark character="美" position="left" className="text-ai" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="コレクション"
          title="三つの季節、三つの声"
          titleJp="季の時計"
        />

        <div className="mt-16 -mx-6 flex snap-x snap-mandatory overflow-x-auto px-6 pb-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:gap-10">
          {WATCHES.map((watch, i) => (
            <div
              key={watch.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="group relative mr-4 w-[82vw] shrink-0 snap-start last:mr-0 md:mr-0 md:w-auto"
            >
              <button
                type="button"
                onClick={() => setOpenWatch(watch)}
                aria-label={`${watch.name}の詳細を見る`}
                className="relative flex w-full flex-col gap-6 rounded-sm border border-gin/30 bg-kinu/70 p-6 text-left shadow-[0_8px_30px_-12px_rgba(27,58,75,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-sakura/40 hover:shadow-[0_24px_60px_-20px_rgba(27,58,75,0.35)] md:p-8"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-kinari/60">
                  <Image
                    src={watch.image}
                    alt={`${watch.name}、${watch.season}の時計`}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 33vw, 82vw"
                    quality={85}
                    className="object-cover transition-transform ease-out group-hover:scale-[1.05] [transition-duration:1200ms]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-jp text-[11px] tracking-[0.3em] text-gin">
                    {watch.season}の章 — 0{i + 1}
                  </span>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-jp text-[30px] font-light leading-none text-ai md:text-[36px]">
                      {watch.name}
                    </h3>
                    <span className="font-mono text-[12px] text-ai/60">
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
                  className="mt-2 font-jp text-[12px] tracking-[0.3em] text-ai transition-colors group-hover:text-sakura"
                >
                  詳細を見る
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </MagneticButton>
              </button>
            </div>
          ))}
        </div>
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
                  className="mt-2 h-11 rounded-sm bg-ai font-jp text-[12px] tracking-[0.3em] text-kinari hover:bg-sakura hover:text-sumi"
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
