"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Brain, Briefcase, Play } from "lucide-react";
import { profile } from "@/lib/data";
import { GlassCard } from "./GlassCard";
import { MediaPipeMark, OpenCVMark, PythonMark } from "./Marks";
import { ProfileRing } from "./ProfileRing";

const HandScene = dynamic(() => import("./HandScene"), { ssr: false, loading: () => <div className="h-full w-full" /> });

function Chip({ className, rot, delay, label, children }: { className: string; rot: number; delay: number; label: string; children: React.ReactNode }) {
  return (
    <div className={`absolute ${className}`} style={{ transform: `translate3d(calc(var(--mx,0) * 18px), calc(var(--my,0) * 18px), 0)`, transition: "transform .3s ease-out" }}>
      <div className="float" style={{ animationDelay: `${delay}s` }}>
        <GlassCard max={14} className="grid w-[84px] place-items-center gap-1 rounded-[1.4rem] p-3 text-center sm:w-[112px] sm:p-4" >
          <div style={{ transform: `rotate(${rot}deg)` }} className="grid place-items-center gap-1">
            {children}
            <span className="text-[11px] font-semibold sm:text-sm">{label}</span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export function Hero({ photo }: { photo: string | null }) {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    stage.current.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  };
  const words = profile.name.split(" ");
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-4 px-5 pt-32 pb-16 lg:grid-cols-[1fr_1.05fr]">
      <div>
        <motion.p initial={reduce ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="glass shine mb-8 inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium">
          <Activity size={18} className="text-glow" /> Sign Language Detection, Live Tracking
        </motion.p>
        <h1 className="font-display text-[2.9rem] leading-[1.02] font-extrabold sm:text-6xl xl:text-[3.7rem]" aria-label={profile.name}>
          {words.map((word, wi) => (
            <span key={wi} className="mr-[0.28em] inline-block whitespace-nowrap">
              {Array.from(word).map((ch, i) => {
                const n = words.slice(0, wi).join(" ").length + (wi ? 1 : 0) + i;
                return (
                  <motion.span key={i} aria-hidden initial={reduce ? false : { opacity: 0, y: 46, rotateX: -70 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.7, delay: 0.15 + n * 0.045, ease: [0.22, 1, 0.36, 1] }} className="inline-block">
                    <span className="letter" style={{ animationDelay: `${1.6 + n * 0.07}s` }}>{ch}</span>
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.p initial={reduce ? false : { opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }} className="sheen-text mt-4 font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">
          {profile.role}
        </motion.p>
        <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }} className="mt-6 max-w-md text-lg text-ink/80">
          {profile.tagline}
        </motion.p>
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }} className="mt-9 flex flex-wrap gap-4">
          <a href="#contact" className="glass shine press inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold hover:brightness-105"><Briefcase size={20} /> Hire Me →</a>
          <a href="#projects" className="glass shine press inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold hover:brightness-105"><Play size={18} fill="currentColor" /> View Projects</a>
        </motion.div>
      </div>

      <div ref={stage} onPointerMove={onMove} className="relative mx-auto mt-6 h-[480px] w-full max-w-[620px] sm:h-[600px] lg:mt-0">
        <div className="absolute inset-y-0 left-[2%] w-[70%]"><HandScene /></div>
        <Chip className="top-[4%] left-[2%]" rot={-12} delay={0} label="Python"><PythonMark size={38} /></Chip>
        <Chip className="top-[0%] left-[40%] sm:left-[42%]" rot={8} delay={1.1} label="OpenCV"><OpenCVMark size={38} /></Chip>
        <Chip className="top-[62%] left-[0%]" rot={-10} delay={2} label="MediaPipe"><MediaPipeMark size={38} /></Chip>
        <Chip className="top-[68%] left-[44%] sm:left-[46%]" rot={7} delay={0.6} label="Machine Learning"><Brain size={36} className="text-glow" /></Chip>
        <div className="absolute top-[20%] right-0 w-[40%] max-w-[250px] sm:top-[16%]" style={{ transform: "translate3d(calc(var(--mx,0) * -10px), calc(var(--my,0) * -10px), 0)", transition: "transform .3s ease-out" }}>
          <ProfileRing photo={photo} />
        </div>
        <GlassCard max={6} className="absolute right-[2%] bottom-[8%] flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold sm:text-sm">
          <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glow opacity-70" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-glow" /></span>
          Live Tracking
        </GlassCard>
      </div>
    </section>
  );
}
