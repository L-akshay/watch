"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

type Quote = {
  text: string;
  author: string;
  role: string;
};

const QUOTES: Quote[] = [
  {
    text: "派手ではないのに、ふと目がいく。手首に置いたとき、急がずにつくられた時計だと自然にわかります。",
    author: "田中 由紀",
    role: "時計編集者",
  },
  {
    text: "文字盤に入る光がとてもきれいです。新品なのに、どこか前から知っていたもののような落ち着きがあります。",
    author: "マーカス・ハイドルン",
    role: "時計評論家",
  },
  {
    text: "時間を確認するためだけではなく、少し立ち止まるために見たくなる時計です。そこが、とても好きです。",
    author: "森 明子",
    role: "建築家",
  },
];

const ROTATE_MS = 6000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % QUOTES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-kinu py-24 md:py-32 lg:py-40"
      aria-label="声"
    >
      <div className="mx-auto max-w-[1100px] px-6 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="声"
          title="身につけ、読み、記憶する"
          titleJp="時の余韻"
          align="center"
        />

        {reducedMotion ? (
          <div className="mt-16 flex flex-col gap-16">
            {QUOTES.map((q) => (
              <QuoteCard key={q.author} quote={q} />
            ))}
          </div>
        ) : (
          <div className="relative mt-16 min-h-[280px] md:min-h-[260px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={QUOTES[index].author}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <QuoteCard quote={QUOTES[index]} />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {!reducedMotion && (
          <div className="mt-12 flex items-center justify-center gap-3">
            {QUOTES.map((q, i) => (
              <button
                key={q.author}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}番目の声を表示`}
                aria-pressed={index === i}
                className={cn(
                  "h-2 w-2 rounded-full border border-ai/30 transition-all duration-500",
                  index === i
                    ? "scale-125 border-sakura bg-sakura"
                    : "bg-transparent hover:border-ai/60",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function QuoteCard({ quote }: { quote: Quote }) {
  return (
    <figure className="relative px-6 text-center md:px-12">
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 select-none font-jp text-[160px] leading-none text-sakura/30 md:text-[200px]"
      >
        「
      </span>

      <blockquote className="relative font-jp text-[24px] leading-[1.7] text-ai md:text-[32px]">
        {quote.text}
      </blockquote>

      <figcaption className="mt-8 flex flex-col items-center gap-1">
        <span className="font-jp text-[13px] tracking-[0.3em] text-ai">
          {quote.author}
        </span>
        <span className="font-jp text-[11px] tracking-[0.25em] text-ai/55">
          {quote.role}
        </span>
      </figcaption>
    </figure>
  );
}
