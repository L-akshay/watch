"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { KanjiWatermark } from "@/components/shared/KanjiWatermark";

type Step = {
  number: string;
  nameJp: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    nameJp: "設計",
    subtitle: "線から始まる",
    description:
      "最初は、一本の線から。何度も描き直しながら、手首に自然に馴染む形を探していきます。",
    image:
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "和紙に時計の設計図を描く職人",
  },
  {
    number: "02",
    nameJp: "機芯",
    subtitle: "鼓動を組む",
    description:
      "小さな部品が少しずつ居場所を見つけ、やがて一つの鼓動になります。見えない場所ほど、丁寧に。",
    image:
      "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "時計ムーブメントの歯車の接写",
  },
  {
    number: "03",
    nameJp: "研磨",
    subtitle: "面に光を置く",
    description:
      "光の入り方を見ながら、金属の面を整えます。ほんの一手で印象が変わる、静かな緊張のある工程です。",
    image:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "金属を研磨する職人の手元",
  },
  {
    number: "04",
    nameJp: "組立",
    subtitle: "一人、一機",
    description:
      "一人の職人が、一本の時計に最後まで向き合います。小さな違和感を見逃さないための、昔ながらのやり方です。",
    image:
      "https://images.unsplash.com/photo-1518131672697-613becd4fab5?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "時計を組み立てる職人",
  },
  {
    number: "05",
    nameJp: "検査",
    subtitle: "静けさを確かめる",
    description:
      "精度、防水、磁気、温度。数字で確かめたあと、最後は人の目と手で確かめてからお届けします。",
    image:
      "https://images.unsplash.com/photo-1495704907664-81f74a7efd9b?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "精度検査を行う機器",
  },
];

export function Craftsmanship() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      if (prefersReducedMotion) {
        track.style.transform = "none";
        return;
      }

      const getDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      counterRefs.current.forEach((el, i) => {
        if (!el) return;
        const target = parseInt(STEPS[i].number, 10);
        const obj = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          containerAnimation: tween,
          start: "left 70%",
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              v: target,
              duration: 1.2,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = String(Math.round(obj.v)).padStart(2, "0");
              },
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative h-screen w-full overflow-hidden bg-sumi text-kinari"
      aria-label="匠の技"
    >
      <KanjiWatermark character="匠" position="center" className="text-kinari" />

      <div className="pointer-events-none absolute left-6 top-10 z-30 flex flex-col gap-1 md:left-12 md:top-14 lg:left-20">
        <span className="font-jp text-[12px] tracking-[0.3em] text-gin/80">
          匠の旅路
        </span>
        <span className="font-jp text-[14px] tracking-[0.2em] text-gin/60">
          職人の手から時へ
        </span>
      </div>

      <div
        ref={trackRef}
        className="relative z-10 flex h-full items-center will-change-transform"
        style={{ paddingLeft: "10vw", paddingRight: "10vw" }}
      >
        {STEPS.map((step, i) => (
          <article
            key={step.number}
            className="relative flex h-[78vh] w-[80vw] shrink-0 items-stretch md:w-[42vw] lg:w-[34vw]"
            style={{ marginRight: i === STEPS.length - 1 ? 0 : "4vw" }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -left-2 -top-6 select-none font-display text-[200px] font-light leading-none text-gin/15 md:text-[260px]"
            >
              <span
                ref={(el) => {
                  counterRefs.current[i] = el;
                }}
              >
                00
              </span>
            </span>

            <div className="relative flex h-full w-full flex-col overflow-hidden rounded-sm border border-gin/15">
              <div className="relative h-[60%] w-full overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 34vw, (min-width: 768px) 42vw, 80vw"
                  quality={85}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-sumi/30 via-transparent to-sumi/60" />
              </div>

              <div className="flex flex-1 flex-col gap-3 bg-sumi/80 p-6 backdrop-blur-sm md:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-jp text-[30px] font-bold leading-none text-kinari md:text-[36px]">
                    {step.nameJp}
                  </span>
                  <span className="font-jp text-[12px] tracking-[0.25em] text-gin/70">
                    {step.subtitle}
                  </span>
                </div>
                <p className="mt-2 max-w-[40ch] text-[14px] leading-relaxed text-gin/80">
                  {step.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 text-gin/60">
        <span aria-hidden className="font-jp text-[10px] tracking-[0.3em]">
          巻物をめくるように
        </span>
        <span aria-hidden className="block h-px w-12 bg-gin/40" />
        <span aria-hidden className="font-jp text-[10px] tracking-[0.3em]">
          横へ進む
        </span>
      </div>
    </section>
  );
}
