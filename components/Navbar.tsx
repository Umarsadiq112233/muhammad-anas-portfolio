"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { nav } from "@/lib/data";
import { MaLogo } from "./Marks";

export function Navbar() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <motion.div animate={{ scale: scrolled ? 0.975 : 1, y: scrolled ? -2 : 0 }} transition={{ duration: reduce ? 0 : 0.35 }} className={`glass mx-auto max-w-6xl origin-top rounded-[1.6rem] ${scrolled ? "backdrop-blur-2xl [background-color:rgba(255,255,255,.35)]" : ""}`}>
        <nav aria-label="Main" className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#home" className="flex items-center gap-3 font-display font-semibold">
            <MaLogo size={28} /><span className="hidden sm:inline">Muhammad Anas</span>
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <li key={n.href} className="relative">
                {active === n.href && (
                  <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="glass absolute inset-0 rounded-full shadow-[0_0_18px_rgba(120,185,255,.55)]" />
                )}
                <a href={n.href} className="relative z-10 block rounded-full px-5 py-2 text-[15px] font-medium text-ink/85 hover:text-ink">{n.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={toggle} aria-label="Toggle light and dark theme" className="glass press grid h-10 w-10 place-items-center rounded-full">
              {dark ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button className="glass press grid h-10 w-10 place-items-center rounded-full lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        {open && (
          <ul className="flex flex-col gap-1 px-4 pb-4 lg:hidden">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className={`block rounded-xl px-4 py-3 font-medium ${active === n.href ? "glass" : ""}`}>{n.label}</a></li>
            ))}
          </ul>
        )}
      </motion.div>
    </header>
  );
}
