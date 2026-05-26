"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "div" | "span";
  onClick?: () => void;
};

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  as = "button",
  onClick,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, (v) => v * strength), {
    stiffness: 200,
    damping: 18,
    mass: 0.5,
  });
  const y = useSpring(useTransform(my, (v) => v * strength), {
    stiffness: 200,
    damping: 18,
    mass: 0.5,
  });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - (r.left + r.width / 2));
    my.set(e.clientY - (r.top + r.height / 2));
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const Comp = motion[as] as typeof motion.button;

  return (
    <Comp
      ref={ref as never}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ x, y }}
      className={cn("inline-flex select-none items-center gap-2", className)}
    >
      {children}
    </Comp>
  );
}
