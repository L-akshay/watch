"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";
import { KanjiWatermark } from "@/components/shared/KanjiWatermark";
import { BRAND } from "@/lib/constants";

type Event = {
  year: number;
  title: string;
  description: string;
};

const EVENTS: Event[] = [
  {
    year: 1968,
    title: "諏訪に創業",
    description:
      `東京で経験を積んだ三人の時計師が、長野・諏訪へ移りました。小さな工房から、${BRAND.name}の時間が始まります。`,
  },
  {
    year: 1975,
    title: "初の自社製キャリバー",
    description:
      "初めての自社製ムーブメント、TK-01を発表。部品を組み、調整し、最後まで自分たちの手で仕上げました。",
  },
  {
    year: 1988,
    title: "ザラツ研磨の導入",
    description:
      "歪みの少ない美しい鏡面を求めて、研磨技術を磨き続けました。今も、時間をかけて職人へ受け継いでいます。",
  },
  {
    year: 2001,
    title: "複雑機構の完成",
    description:
      "永久カレンダーや月相表示など、複雑な機構に挑戦。派手さよりも、使う人の毎日に寄り添う精度を大切にしました。",
  },
  {
    year: 2015,
    title: "滑らかな秒針へ",
    description:
      `秒針が刻むのではなく、すっと流れる。その静かな動きに、${BRAND.name}らしい時間の見え方を重ねました。`,
  },
  {
    year: 2026,
    title: "季の三作を発表",
    description:
      `春、秋、冬。それぞれの季節の空気を、三つの時計に込めました。いまの${BRAND.name}を表す、大切なコレクションです。`,
  },
];

export function Heritage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<SVGLineElement | null>(null);
  const eventRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const line = lineRef.current;
      const events = eventRefs.current.filter(Boolean) as HTMLDivElement[];

      if (prefersReducedMotion) {
        if (line) {
          line.style.strokeDasharray = "none";
          line.style.strokeDashoffset = "0";
        }
        gsap.set(events, { opacity: 1, x: 0 });
        return;
      }

      if (line) {
        const length = line.getTotalLength();
        line.style.strokeDasharray = `${length}`;
        line.style.strokeDashoffset = `${length}`;

        gsap.to(line, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 0.8,
          },
        });
      }

      events.forEach((el, i) => {
        const fromRight = i % 2 === 1;
        gsap.fromTo(
          el,
          { opacity: 0, x: fromRight ? 40 : -40 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="heritage"
      className="relative w-full overflow-hidden bg-kinari py-24 md:py-32 lg:py-40"
      aria-label="歴史"
    >
      <KanjiWatermark character="歴" position="right" className="text-ai" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="歴史"
          title="一九六八年より"
          titleJp="継がれる手"
        />

        <div className="relative mt-20">
          <svg
            aria-hidden
            className="pointer-events-none absolute left-4 top-0 h-full md:left-1/2 md:-translate-x-1/2"
            width="2"
            height="100%"
            preserveAspectRatio="none"
            style={{ overflow: "visible" }}
          >
            <line
              ref={lineRef}
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="hsl(var(--gin))"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <ol className="flex flex-col gap-16 md:gap-24">
            {EVENTS.map((event, i) => {
              const onRight = i % 2 === 1;
              return (
                <li key={event.year} className="relative">
                  <span
                    aria-hidden
                    className="absolute left-4 top-3 z-10 -translate-x-1/2 md:left-1/2"
                  >
                    <span className="block h-3 w-3 rounded-full border border-gin bg-kinari shadow-[0_0_0_4px_hsl(var(--kinari))]" />
                  </span>

                  <div
                    ref={(el) => {
                      eventRefs.current[i] = el;
                    }}
                    className={cn(
                      "pl-12 md:w-1/2 md:pl-0",
                      onRight
                        ? "md:ml-auto md:pl-16 md:pr-0"
                        : "md:mr-auto md:pl-0 md:pr-16",
                    )}
                  >
                    <div
                      className={cn(
                        "flex flex-col gap-2",
                        onRight ? "md:items-start" : "md:items-end md:text-right",
                      )}
                    >
                      <span className="font-mono text-[48px] font-light leading-none text-ai md:text-[64px]">
                        {event.year}
                      </span>
                      <h3 className="font-jp text-[22px] leading-snug text-ai md:text-[26px]">
                        {event.title}
                      </h3>
                      <p className="max-w-[42ch] text-[14px] leading-relaxed text-ai/70">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
