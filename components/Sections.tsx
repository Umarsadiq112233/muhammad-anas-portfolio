import { ArrowUpRight, Award, BarChart3, Braces, Brain, Briefcase, Camera, Code2, Cpu, Database, Eye, FlaskConical, GitBranch, Globe, GraduationCap, Hand, Layers, Network, Palette, ScanEye, Sigma, Table2, Terminal, Boxes, Coffee, type LucideIcon } from "lucide-react";
import { certifications, education, experience, services, skillGroups } from "@/lib/data";
import { GlassCard } from "./GlassCard";
import { MediaPipeMark, OpenCVMark, PythonMark } from "./Marks";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const wrap = "mx-auto max-w-6xl px-5 py-20 sm:py-24";
const skillIcons: Record<string, LucideIcon> = {
  "Machine Learning": Brain, "Deep Learning": Layers, TensorFlow: Cpu, Keras: Boxes, "Scikit-learn": FlaskConical, "Data Science": BarChart3,
  CNN: Network, SQL: Database, JavaScript: Braces, HTML: Globe, CSS: Palette, "C++": Code2, Java: Coffee,
  Pandas: Table2, NumPy: Sigma, MySQL: Database, "Git / GitHub": GitBranch, MediaPipe: Hand, OpenCV: Camera,
};
function SkillIcon({ name }: { name: string }) {
  if (name === "Python") return <PythonMark size={18} />;
  if (name === "OpenCV") return <OpenCVMark size={18} />;
  if (name === "MediaPipe") return <MediaPipeMark size={18} />;
  const I = skillIcons[name.replace(/ \(.*\)$/, "")] ?? Terminal;
  return <I size={17} className="text-glow" />;
}

const badges = [
  { icon: GraduationCap, label: "Computer Science Graduate" },
  { icon: Brain, label: "AI / ML Developer" },
  { icon: ScanEye, label: "Computer Vision Builder" },
];

export function About() {
  return (
    <section id="about" className={wrap}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <GlassCard className="h-full rounded-[1.8rem] p-7 sm:p-9">
            <h2 className="font-display text-3xl font-bold">About Me</h2>
            <p className="mt-5 text-ink/85">
              I am Muhammad Anas, a Computer Science graduate focused on AI, machine learning and computer vision. I hold a BS from Sir Syed CASE Institute of Technology, Islamabad, and I enjoy building intelligent systems that solve real problems.
            </p>
            <p className="mt-4 text-ink/85">
              My main project is the AI component of a sign language detection system, where I collected the image dataset myself and worked on the CNN model end to end.
            </p>
            <ul className="mt-7 grid grid-cols-3 gap-3">
              {badges.map(({ icon: I, label }) => (
                <li key={label} className="glass grid place-items-center gap-2 rounded-2xl p-3 text-center text-xs font-semibold sm:text-sm">
                  <I size={26} className="text-glow" />{label}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.12}>
          <GlassCard className="h-full rounded-[1.8rem] p-7 sm:p-9">
            <h2 id="skills" className="font-display text-3xl font-bold">My Skills</h2>
            <div className="mt-5 space-y-5">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <h3 className="mb-2.5 font-display text-sm font-bold tracking-wide">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition hover:-translate-y-0.5"><SkillIcon name={s.replace(/ \(.*\)$/, "")} />{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={wrap}>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr_1fr]">
        <SectionHead title="Experience & Education" sub="My academic background, internship experience and certifications." />
        <div className="relative space-y-5 pl-8 before:absolute before:top-3 before:bottom-3 before:left-2 before:w-px before:bg-gradient-to-b before:from-glow before:to-transparent">
          <Reveal>
            <span className="absolute left-0.5 mt-8 h-3.5 w-3.5 rounded-full bg-glow shadow-[0_0_14px_#3aa0ff]" aria-hidden />
            <GlassCard className="flex gap-4 rounded-3xl p-6">
              <Briefcase className="mt-1 shrink-0 text-glow" size={26} />
              <div>
                <p className="font-mono text-xs text-ink/60">{experience.when}</p>
                <h3 className="font-display text-lg font-bold">{experience.role}</h3>
                <p className="text-sm font-medium text-steel">{experience.org}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-ink/80">{experience.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="absolute left-0.5 mt-8 h-3.5 w-3.5 rounded-full bg-glow shadow-[0_0_14px_#3aa0ff]" aria-hidden />
            <GlassCard className="flex gap-4 rounded-3xl p-6">
              <GraduationCap className="mt-1 shrink-0 text-glow" size={26} />
              <div>
                <p className="font-mono text-xs text-ink/60">Bachelor&apos;s degree</p>
                <h3 className="font-display text-lg font-bold">{education.degree}</h3>
                <p className="text-sm text-ink/80">{education.school}</p>
                <p className="mt-2 text-sm">CGPA <b>{education.cgpa}</b></p>
              </div>
            </GlassCard>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <GlassCard className="h-full rounded-3xl p-6">
            <h3 className="mb-3 font-display text-xl font-bold">Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((c, i) => {
                const body = (
                  <>
                    {c.thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.thumb} alt={`${c.name} certificate preview`} width={96} height={72} loading="lazy" decoding="async" className="h-[42px] w-14 shrink-0 rounded-lg object-cover ring-1 ring-white/30" />
                    ) : (
                      <Award size={22} className="shrink-0 text-glow" />
                    )}
                    <span className="min-w-0 text-sm"><b className="block">{c.name}</b><span className="text-ink/65">{c.issuer}{c.date ? ` · ${c.date}` : ""}</span></span>
                    {c.href && <ArrowUpRight size={16} className="ml-auto shrink-0 text-ink/60" />}
                  </>
                );
                return (
                  <li key={`${c.name}-${i}`}>
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="glass press flex items-center gap-3 rounded-2xl p-3.5">{body}</a>
                    ) : (
                      <div className="glass flex items-center gap-3 rounded-2xl p-3.5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

const serviceIcons = [Brain, Eye, Globe, Database];
export function Services() {
  return (
    <section id="services" className={wrap}>
      <SectionHead title="What I Offer" sub="Practical work in AI, computer vision, web and data." />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const I = serviceIcons[i];
          return (
            <Reveal key={s.title} delay={i * 0.09}>
              <GlassCard as="li" className="h-full rounded-3xl p-6 text-center">
                <span className="glass mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl"><I size={30} className="text-glow" /></span>
                <h3 className="font-display font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink/75">{s.text}</p>
              </GlassCard>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
