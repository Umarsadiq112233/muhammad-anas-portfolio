"use client";
import { useEffect, useRef } from "react";

type V = [number, number, number];
// finger: base position, spread angle, bone lengths. Landmark order follows MediaPipe (0 wrist, 1-4 thumb, 5-8 index ...).
const FINGERS = [
  { base: [-0.3, -0.72, 0] as V, spread: -0.58, len: [0.4, 0.34, 0.3], ph: 0.0 },
  { base: [-0.34, -0.02, 0] as V, spread: -0.1, len: [0.52, 0.34, 0.28], ph: 0.6 },
  { base: [-0.06, 0.08, 0] as V, spread: 0.0, len: [0.58, 0.38, 0.3], ph: 1.2 },
  { base: [0.22, 0.0, 0] as V, spread: 0.1, len: [0.52, 0.34, 0.28], ph: 1.8 },
  { base: [0.46, -0.16, 0] as V, spread: 0.24, len: [0.42, 0.26, 0.24], ph: 2.4 },
];
const WRIST: V = [0, -1.05, 0];

function pose(t: number, still: boolean): V[] {
  const pts: V[] = [WRIST];
  const s = t / 1000;
  const cycle = (s % 9) ;
  FINGERS.forEach((f, i) => {
    const pulse = still ? 0 : Math.exp(-Math.pow(cycle - 2.2 - i * 0.28, 2) / 0.18);
    const idle = still ? 0 : 0.06 * Math.sin(s * 1.3 + f.ph);
    const c = [0.06 + idle + 0.45 * pulse, 0.1 + idle * 1.4 + 0.95 * pulse, 0.08 + idle * 1.6 + 0.65 * pulse];
    const thumb = i === 0;
    let a = 0;
    let p = [...f.base] as V;
    pts[thumb ? 1 : 5 + (i - 1) * 4] = [...p] as V;
    f.len.forEach((L, b) => {
      a += thumb ? c[b] * 0.7 : c[b];
      const sp = f.spread + (thumb ? 0.1 * Math.sin(s * 1.1) : 0);
      p = [p[0] + L * Math.sin(sp) * Math.cos(a), p[1] + L * Math.cos(sp) * Math.cos(a), p[2] + L * Math.sin(a)] as V;
      pts[(thumb ? 2 : 6 + (i - 1) * 4) + b] = [...p] as V;
    });
  });
  return pts;
}

const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [9, 10], [10, 11], [11, 12],
  [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];
const PALM = [0, 1, 5, 9, 13, 17];
const TIPS = new Set([4, 8, 12, 16, 20]);

export default function HandScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(0); });
    ro.observe(canvas);
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)); ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)); };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) loop(); });
    io.observe(canvas);

    function draw(t: number) {
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w / 2.5, h / 3.2);
      const bob = reduce ? 0 : Math.sin(t / 1500) * 0.07;
      const yaw = (reduce ? 0.25 : 0.32 * Math.sin(t / 2600)) + mx * 0.6;
      const pitch = -0.12 + my * 0.35 + (reduce ? 0 : 0.05 * Math.sin(t / 2100));
      const cy_ = Math.cos(yaw), sy_ = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const ox = w / 2, oy = h * 0.43;

      // base platform: glowing glass rings
      const px = w / 2, py = h * 0.9;
      for (let i = 0; i < 3; i++) {
        const k = reduce ? 0.5 : ((t / 3200 + i / 3) % 1);
        const rw = w * (0.2 + k * 0.32), rh = rw * 0.24;
        ctx.beginPath(); ctx.ellipse(px, py, rw, rh, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(110,175,255,${(1 - k) * 0.55})`; ctx.lineWidth = 2; ctx.stroke();
      }
      const g0 = ctx.createRadialGradient(px, py, 0, px, py, w * 0.3);
      g0.addColorStop(0, "rgba(120,185,255,.45)"); g0.addColorStop(1, "rgba(120,185,255,0)");
      ctx.fillStyle = g0; ctx.beginPath(); ctx.ellipse(px, py, w * 0.3, w * 0.075, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(px, py, w * 0.2, w * 0.05, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.5; ctx.stroke();

      const model = pose(t, reduce);
      const P = model.map(([x, y, z]) => {
        const x1 = x * cy_ + z * sy_, z1 = -x * sy_ + z * cy_;
        const y1 = (y + bob) * cp - z1 * sp, z2 = (y + bob) * sp + z1 * cp;
        const f = 4 / (4 + z2);
        return { x: ox + x1 * scale * f, y: oy - (y1 - 0.2) * scale * f, f, z: z2 };
      });

      // glass palm
      ctx.beginPath();
      PALM.forEach((i, k) => (k ? ctx.lineTo(P[i].x, P[i].y) : ctx.moveTo(P[i].x, P[i].y)));
      ctx.closePath();
      const pg = ctx.createLinearGradient(P[0].x, P[17].y, P[5].x, P[0].y);
      pg.addColorStop(0, "rgba(255,255,255,.55)"); pg.addColorStop(0.5, "rgba(190,215,250,.3)"); pg.addColorStop(1, "rgba(255,255,255,.4)");
      ctx.fillStyle = pg; ctx.fill();
      ctx.lineJoin = "round"; ctx.lineWidth = 26 * P[9].f * (scale / 180); ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.stroke();

      // glass finger tubes, far to near
      const order = BONES.map((b, i) => ({ b, z: (P[b[0]].z + P[b[1]].z) / 2, i })).sort((a, b) => b.z - a.z);
      const wBase = scale * 0.2;
      ctx.lineCap = "round";
      order.forEach(({ b: [a, c] }) => {
        const A = P[a], B = P[c];
        const wd = wBase * (A.f + B.f) / 2 * (a === 0 || (a < 18 && c % 4 === 1 && a === 5) ? 1.15 : 1);
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = wd; ctx.stroke();
        ctx.strokeStyle = "rgba(170,200,240,.55)"; ctx.lineWidth = wd * 0.82; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(A.x - wd * 0.2, A.y - wd * 0.1); ctx.lineTo(B.x - wd * 0.2, B.y - wd * 0.1);
        ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = Math.max(2, wd * 0.14); ctx.stroke();
      });

      // MediaPipe-style skeleton: glow, line, travelling light
      BONES.forEach(([a, c], i) => {
        const A = P[a], B = P[c];
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = "rgba(58,160,255,.22)"; ctx.lineWidth = 7; ctx.stroke();
        ctx.strokeStyle = "rgba(40,130,255,.95)"; ctx.lineWidth = 1.8; ctx.stroke();
        if (!reduce) {
          const k = (t / 1300 + i * 0.17) % 1;
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(A.x + (B.x - A.x) * k, A.y + (B.y - A.y) * k, 2.2, 0, 7); ctx.fill();
        }
      });
      P.forEach((p, i) => {
        const pulse = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(t / 420 + i * 0.7);
        const r = (TIPS.has(i) ? 5 : 3.6) * p.f * (1 + pulse * 0.25);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4.5);
        g.addColorStop(0, `rgba(80,170,255,${0.45 + pulse * 0.35})`); g.addColorStop(1, "rgba(80,170,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4.5, 0, 7); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
        ctx.fillStyle = "#2f8cff"; ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.55, 0, 7); ctx.fill();
      });
    }
    function loop() {
      cancelAnimationFrame(raf);
      const step = (t: number) => { draw(t); if (visible && !reduce) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    if (reduce) draw(0); else loop();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} className="h-full w-full" role="img" aria-label="Animated 3D glass hand with glowing MediaPipe-style landmark points" />;
}
