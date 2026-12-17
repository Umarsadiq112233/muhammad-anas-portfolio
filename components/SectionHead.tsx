import { Reveal } from "./Reveal";

export function SectionHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-8">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 max-w-md text-ink/75">{sub}</p>}
      {children}
    </Reveal>
  );
}
