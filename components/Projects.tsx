import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { profile, projects } from "@/lib/data";
import { Github } from "./BrandIcons";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <SectionHead title="Featured Projects" sub="Notable work in AI, computer vision and web development. Graphics are illustrations, not screenshots.">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass shine press mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">View GitHub profile <ArrowUpRight size={16} /></a>
      </SectionHead>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.12} className={p.featured ? "md:col-span-2" : ""}>
            <GlassCard className={`h-full overflow-hidden rounded-[1.8rem] ${p.featured ? "md:grid md:grid-cols-[1fr_1.2fr]" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.alt} width={800} height={500} loading={p.featured ? "eager" : "lazy"} decoding="async" className="aspect-[8/5] w-full object-cover" />
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold sm:text-2xl">{p.title}</h3>
                <p className="mt-3 text-ink/80">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => <li key={s} className="glass rounded-full px-3 py-1 text-xs font-semibold">{s}</li>)}
                </ul>
                {p.note && <p className="mt-4 flex gap-2 text-xs text-ink/65"><CheckCircle2 size={14} className="mt-0.5 shrink-0" />{p.note}</p>}
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass shine press mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"><Github size={16} /> GitHub</a>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
