"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { BRAND } from "@/lib/constants";

/**
 * Hero — "The Split"
 *
 * Container: 200vh tall. Inside: position-sticky 100vh scene.
 * GSAP ScrollTrigger maps native scroll across the 200vh to a 0–1 progress
 * value applied imperatively to each layer via refs.
 *
 *   Stage A  (0    → 0.4)  Dark curtain slides off-screen left
 *   Stage B  (0.1  → 0.5)  Watch drifts from seam (50%) to 35%, scales 1→1.05
 *   Stage C  (0.3  → 0.4)  Heading words stagger in (right side)
 *   Stage D  (0.4  → 0.5)  Subtext block fades in + sakura accent line draws
 *   Stage E  (0.5  → 0.6)  CTA fades in
 *
 * Mobile (< md): split + curtain skipped entirely. Native kinari layout,
 * watch and text stacked, reveals driven by scroll progress with simpler
 * fade+slide.
 */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Re-normalize a global 0–1 progress into a per-stage 0–1 window.
const stage = (p: number, start: number, end: number) =>
  Math.max(0, Math.min(1, (p - start) / (end - start)));

const HEADING_WORDS = ["静寂が", "精度に", "出会う", "刻"];

export function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const darkRef = useRef<HTMLDivElement | null>(null);
  const seamLineRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLDivElement | null>(null);
  const watchRef = useRef<HTMLDivElement | null>(null);
  const watchImageRef = useRef<HTMLDivElement | null>(null);
  const headingWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sakuraLineRef = useRef<HTMLSpanElement | null>(null);
  const subtextRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Helper that imperatively applies a progress value to every layer.
    const apply = (p: number) => {
      // Curtain — only on desktop
      if (isDesktop && darkRef.current) {
        const s = stage(p, 0, 0.4);
        darkRef.current.style.transform = `translateX(${-100 * s}%)`;
      }
      if (seamLineRef.current) {
        seamLineRef.current.style.opacity = `${0.3 * (1 - stage(p, 0, 0.2))}`;
      }
      if (labelRef.current) {
        labelRef.current.style.opacity = `${1 - stage(p, 0, 0.25)}`;
      }
      if (taglineRef.current) {
        taglineRef.current.style.opacity = `${0.5 * (1 - stage(p, 0, 0.25))}`;
      }

      // Watch reposition
      if (watchRef.current) {
        if (isDesktop) {
          const s = stage(p, 0.1, 0.5);
          const leftPct = lerp(50, 35, s);
          const scale = lerp(1, 1.05, s);
          watchRef.current.style.left = `${leftPct}%`;
          watchRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
        } else {
          // Mobile: stays centered, scales slightly with progress.
          const scale = lerp(1, 1.03, stage(p, 0.1, 0.5));
          watchRef.current.style.left = `50%`;
          watchRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
        }
      }

      // Watch shadow — tight + dark when on dark side, soft + cool once revealed
      if (watchImageRef.current) {
        const s = stage(p, 0, 0.5);
        const blackShadow = 0.3 * (1 - s);
        const aiShadow = 0.15 * s;
        const blur = lerp(20, 40, s);
        const yOff = lerp(4, 8, s);
        watchImageRef.current.style.filter = `
          drop-shadow(0 ${yOff}px ${blur}px rgba(0,0,0,${blackShadow.toFixed(3)}))
          drop-shadow(0 ${yOff * 2}px ${blur * 1.5}px rgba(27,58,75,${aiShadow.toFixed(3)}))
        `;
      }

      // Heading words — stagger across 0.3 → 0.4
      headingWordRefs.current.forEach((el, i) => {
        if (!el) return;
        const wordStart = 0.3 + i * 0.025;
        const wordEnd = wordStart + 0.07;
        const s = stage(p, wordStart, wordEnd);
        el.style.opacity = `${s}`;
        el.style.transform = `translateY(${(1 - s) * 30}px)`;
      });

      // Sakura accent line — scaleX 0 → 1
      if (sakuraLineRef.current) {
        const s = stage(p, 0.42, 0.52);
        sakuraLineRef.current.style.transform = `scaleX(${s})`;
      }

      // Subtext block
      if (subtextRef.current) {
        const s = stage(p, 0.4, 0.5);
        subtextRef.current.style.opacity = `${s}`;
        subtextRef.current.style.transform = `translateY(${(1 - s) * 20}px)`;
      }

      // CTA
      if (ctaRef.current) {
        const s = stage(p, 0.5, 0.6);
        ctaRef.current.style.opacity = `${s}`;
        ctaRef.current.style.transform = `translateY(${(1 - s) * 15}px)`;
      }

      // Scroll indicator — fades on any progress
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = `${Math.max(0, 1 - p * 4)}`;
      }
    };

    // Reduced motion: jump to final state, no ScrollTrigger.
    if (prefersReducedMotion) {
      apply(1);
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.8,
      onUpdate: (self) => apply(self.progress),
    });

    // Initial paint at progress 0
    apply(0);

    // Watch float — continuous, gentle. Pause if reduced motion (handled above).
    let floatTween: gsap.core.Tween | null = null;
    if (watchImageRef.current) {
      floatTween = gsap.to(watchImageRef.current, {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // Recompute on resize to keep desktop/mobile branching honest
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      trigger.kill();
      floatTween?.kill();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: "200vh" }}
    >
      <section
        ref={sceneRef}
        aria-label="メインビジュアル"
        className="sticky top-0 h-screen w-full overflow-hidden bg-kinari"
      >
        {/* ── z-[2] LEFT half — solid black curtain, slides off on scroll ── */}
        <div
          aria-hidden
          ref={darkRef}
          className="absolute inset-y-0 left-0 z-[2] hidden w-1/2 md:block"
          style={{
            backgroundColor: "#0A0A0A",
            willChange: "transform",
          }}
        >
          {/* Seam hairline (visually attached to the curtain) */}
          <span
            ref={seamLineRef}
            aria-hidden
            className="absolute right-0 top-0 block w-px"
            style={{
              height: "40%",
              backgroundColor: "hsl(var(--gin))",
              opacity: 0.3,
            }}
          />
          {/* Bottom-left TAKUMI mark — leaves with the curtain */}
          <div ref={labelRef} className="absolute bottom-10 left-8 lg:bottom-12 lg:left-12">
            <span
              className="font-display uppercase text-gin"
              style={{ fontSize: "14px", letterSpacing: "0.3em" }}
            >
              {BRAND.name}{" "}
              <span className="font-jp" style={{ letterSpacing: "0.1em" }}>
                {BRAND.nameJp}
              </span>
            </span>
          </div>
          {/* Tagline whisper */}
          <div
            ref={taglineRef}
            className="absolute -translate-x-1/2"
            style={{ left: "50%", bottom: "22%" }}
          >
            <span
              className="font-jp text-gin"
              style={{ fontSize: "13px", letterSpacing: "0.15em" }}
            >
              時を紡ぐ
            </span>
          </div>
        </div>

        {/* ── z-[2] RIGHT half — solid kinari, fully opaque ──────────────── */}
        <div
          aria-hidden
          className="asanoha-hero-light absolute inset-y-0 right-0 z-[2] hidden w-1/2 md:block"
          style={{ backgroundColor: "#F5F0E8" }}
        />

        {/* ── z-[20] Right-side editorial text (revealed by progress) ───── */}
        <div
          className="
            absolute inset-y-0 right-0 z-[20]
            flex flex-col justify-center
            px-6 md:w-1/2 md:px-12 lg:px-20
          "
        >
          <div className="mx-auto w-full max-w-[460px] md:mx-0 md:ml-auto md:mr-12 lg:mr-20">
            <h1
              className="font-display font-light leading-[1.15] text-ai"
              style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
            >
              {HEADING_WORDS.slice(0, 2).map((word, i) => (
                <span
                  key={`r1-${word}`}
                  ref={(el) => {
                    headingWordRefs.current[i] = el;
                  }}
                  className="mr-3 inline-block opacity-0 will-change-transform"
                >
                  {word}
                </span>
              ))}
              <br />
              {HEADING_WORDS.slice(2).map((word, i) => (
                <span
                  key={`r2-${word}`}
                  ref={(el) => {
                    headingWordRefs.current[i + 2] = el;
                  }}
                  className="mr-3 inline-block opacity-0 will-change-transform"
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Sakura accent line */}
            <span
              ref={sakuraLineRef}
              aria-hidden
              className="mt-8 mb-6 block h-px bg-sakura"
              style={{
                width: "60px",
                transformOrigin: "left center",
                transform: "scaleX(0)",
              }}
            />

            <p
              ref={subtextRef}
              className="max-w-[380px] text-ai/60 opacity-0"
              style={{ fontSize: "16px", lineHeight: 1.7 }}
            >
              音を立てずに、時間を整える。<br />
              諏訪の山あいで、一つずつ仕立てています。
            </p>

            <div ref={ctaRef} className="mt-10 opacity-0">
              <a
                href="#collection"
                className="
                  group inline-flex items-center gap-3
                  border border-ai px-8 py-3.5
                  font-body uppercase text-ai transition-colors [transition-duration:400ms]
                  hover:bg-ai hover:text-kinari
                "
                style={{ fontSize: "13px", letterSpacing: "0.15em" }}
              >
                <span>時計を見る</span>
                <span
                  aria-hidden
                  className="transition-transform [transition-duration:400ms] group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        <motion.div
          className="absolute left-1/2 top-1/2 z-10 w-[380px] md:w-[480px] lg:w-[540px]"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
        >
          <Image
            src="/images/hero-watch.png"
            width={540}
            height={680}
            alt="TAKUMI 冬霞の腕時計"
            className="object-contain"
            style={{ filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.35))' }}
            priority
          />
        </motion.div>

        {/* ── z-[20] Mobile-only TAKUMI mark up top ─────────────────────── */}
        <div className="absolute left-1/2 top-8 z-[20] -translate-x-1/2 md:hidden">
          <span
            className="font-display uppercase text-ai/70"
            style={{ fontSize: "12px", letterSpacing: "0.3em" }}
          >
            {BRAND.name} <span className="font-jp">{BRAND.nameJp}</span>
          </span>
        </div>

        {/* ── z-[20] Scroll indicator (fades on scroll) ─────────────────── */}
        <div
          ref={scrollIndicatorRef}
          aria-hidden
          className="
            pointer-events-none absolute bottom-8 left-1/2 z-[20]
            flex -translate-x-1/2 flex-col items-center gap-3
          "
          style={{ willChange: "opacity" }}
        >
          <span
            className="block w-px animate-scroll-line origin-top"
            style={{ height: "40px", backgroundColor: "hsl(var(--gin) / 0.7)" }}
          />
          <span
            className="block h-1.5 w-1.5 animate-pulse rounded-full"
            style={{ backgroundColor: "hsl(var(--gin))" }}
          />
          <span
            className="font-mono uppercase text-gin/80"
            style={{ fontSize: "10px", letterSpacing: "0.2em" }}
          >
            スクロール
          </span>
        </div>

        {/* Live region for SR users in reduced-motion mode (final state visible immediately) */}
        {reducedMotion && (
          <span className="sr-only">TAKUMI、静かな時間を手首へ。</span>
        )}
      </section>
    </div>
  );
}
