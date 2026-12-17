"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const PATH = "M0,160 C120,80 240,80 360,160 S600,240 720,160 S960,80 1080,160 S1320,240 1440,160 L1440,320 L0,320 Z";

function Wave({ dur, dir, h, op, y, id }: { dur: number; dir: "l" | "r"; h: string; op: number; y: [number, number]; id: string }) {
  const { scrollY } = useScroll();
  const ty = useTransform(scrollY, [0, 1600], y);
  return (
    <motion.div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ height: h, y: ty, opacity: op }}>
      <svg className="wave h-full" style={{ width: "200%", animationName: dir === "l" ? "wave-left" : "wave-right", animationDuration: `${dur}s` }} viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--wave-a)" />
            <stop offset="1" stopColor="var(--wave-b)" />
          </linearGradient>
        </defs>
        <path d={PATH} fill={`url(#${id})`} />
        <path d={PATH.replace(/ L1440.*$/, "")} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </motion.div>
  );
}

export function Background() {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden style={{ background: "linear-gradient(160deg, var(--bg1) 0%, var(--bg2) 55%, var(--bg3) 100%)" }}>
      {/* soft floating glows */}
      <div className="absolute -top-24 left-[8%] h-[420px] w-[420px] rounded-full bg-white/50 blur-[90px]" style={{ animation: reduce ? undefined : "drift 18s ease-in-out infinite" }} />
      <div className="absolute top-[30%] right-[4%] h-[360px] w-[360px] rounded-full bg-sky-300/30 blur-[100px]" style={{ animation: reduce ? undefined : "drift 24s ease-in-out -6s infinite" }} />
      <div className="absolute bottom-[10%] left-[30%] h-[300px] w-[300px] rounded-full bg-blue-200/30 blur-[90px]" style={{ animation: reduce ? undefined : "drift 21s ease-in-out -12s infinite" }} />
      {/* light sheen crossing the whole scene */}
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" style={{ animation: reduce ? undefined : "sweep 16s linear infinite", transform: "translate3d(-60%,0,0) skewX(-18deg)" }} />
      {/* layered water-like glass waves */}
      <Wave id="w1" dur={46} dir="l" h="42vh" op={0.55} y={[0, -50]} />
      <Wave id="w2" dur={32} dir="r" h="32vh" op={0.7} y={[0, -90]} />
      <Wave id="w3" dur={22} dir="l" h="22vh" op={0.85} y={[0, -130]} />
    </div>
  );
}
