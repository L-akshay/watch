"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-[120] w-full transition-all duration-500",
        scrolled
          ? "border-b border-ai/10 bg-kinari/88 shadow-[0_12px_40px_-30px_rgba(16,18,20,0.45)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <nav
        aria-label="主要ナビゲーション"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-12 lg:px-20"
      >
        <Link
          href="/"
          className="group flex items-baseline gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="font-mono text-[13px] tracking-[0.34em] text-ai transition-colors group-hover:text-beni">
            {BRAND.name}
          </span>
          <span className="font-jp text-[18px] text-ai/65">{BRAND.nameJp}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-jp text-[12px] tracking-[0.24em] text-ai/68 transition-colors hover:text-beni"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center border border-ai/15 bg-kinu/70 text-ai transition-colors hover:border-ai/35 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <div
        className={cn(
          "grid overflow-hidden border-t border-ai/10 bg-kinari/96 px-5 backdrop-blur-xl transition-all duration-400 md:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-ai/10 py-4 font-jp text-[15px] tracking-[0.2em] text-ai"
              >
                {link.label}
                <span aria-hidden className="text-ai/35">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
