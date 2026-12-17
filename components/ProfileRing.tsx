"use client";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

export function ProfileRing({ photo }: { photo: string | null }) {
  const reduce = useReducedMotion();
  return (
    <div className="float relative aspect-square w-full" style={{ animationDelay: "0.4s" }}>
      {/* rotating glossy light around the ring */}
      <div className="absolute inset-0 rounded-full p-[5px]" style={{ background: "conic-gradient(from 0deg, rgba(255,255,255,.1), rgba(255,255,255,.95) 12%, rgba(120,185,255,.5) 25%, rgba(255,255,255,.1) 45%, rgba(255,255,255,.9) 70%, rgba(255,255,255,.1))", animation: reduce ? undefined : "spin 9s linear infinite", willChange: "transform", WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px))", mask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px))" }} aria-hidden />
      <div className="glass absolute inset-[7px] overflow-hidden rounded-full">
        {photo ? (
          <Image src={photo} alt="Muhammad Anas" fill priority sizes="(min-width:1024px) 280px, 160px" className="scale-[1.14] object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center font-display text-6xl font-bold text-ink/70">MA</div>
        )}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/35 via-transparent to-transparent" aria-hidden />
      </div>
    </div>
  );
}
