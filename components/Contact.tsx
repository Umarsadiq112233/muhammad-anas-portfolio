"use client";
import { useState } from "react";
import { Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/lib/data";
import { Github, Linkedin } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

type State = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

export function Contact() {
  const [state, setState] = useState<State>({ kind: "idle" });
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { form.reset(); setState({ kind: "ok", msg: "Thanks! Your message was sent." }); return; }
      if (json.error === "not_configured") {
        const body = encodeURIComponent(`${data.message}\n\n- ${data.name} (${data.email})`);
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + data.name)}&body=${body}`;
        setState({ kind: "ok", msg: "Opening your email app to send the message." });
        return;
      }
      setState({ kind: "error", msg: json.error || "Something went wrong." });
    } catch {
      setState({ kind: "error", msg: "Network error. Please email me directly." });
    }
  }
  const field = "glass w-full rounded-2xl px-4 py-3 text-ink placeholder:text-ink/45 focus:outline-none focus:ring-2 focus:ring-glow/60";
  const social = [
    { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
    { href: profile.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: profile.github, label: "GitHub", icon: Github },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <GlassCard max={3} className="rounded-[1.8rem] p-7 sm:p-9">
            <h2 className="font-display text-3xl font-bold">Get In Touch</h2>
            <p className="mt-2 mb-6 text-ink/75">Let&apos;s discuss your next project or opportunity.</p>
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <label className="sr-only" htmlFor="name">Your name</label>
              <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" className={field} placeholder="Your Name" />
              <label className="sr-only" htmlFor="email">Your email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="Your Email" />
              <label className="sr-only" htmlFor="message">Your message</label>
              <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} className={field} placeholder="Your Message" />
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <button disabled={state.kind === "sending"} className="glass shine press inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold disabled:opacity-60">
                {state.kind === "sending" ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />} Send Message →
              </button>
              <p role="status" aria-live="polite" className={`min-h-5 text-sm ${state.kind === "error" ? "text-red-600" : "text-ink/80"}`}>{state.msg}</p>
            </form>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.12}>
          <ul className="flex h-full flex-row justify-around gap-4 lg:flex-col lg:justify-center">
            {social.map(({ href, label, icon: I }) => (
              <li key={label}>
                <GlassCard className="rounded-3xl">
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 p-5">
                    <span className="glass grid h-12 w-12 place-items-center rounded-full"><I size={22} /></span>
                    <span className="hidden font-semibold sm:block">{label}</span>
                  </a>
                </GlassCard>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
