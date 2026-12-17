"use client";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function GlassCard({ children, className = "", max = 7, as: Tag = "div" }: { children: React.ReactNode; className?: string; max?: number; as?: "div" | "article" | "li" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(0)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  const T = Tag as "div";
  return (
    <T ref={ref} onPointerMove={move} onPointerLeave={leave} className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} glass shine transition-transform duration-200 ease-out will-change-transform ${className}`}>
      {children}
    </T>
  );
}
