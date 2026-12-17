import { profile } from "@/lib/data";
import { MaLogo } from "./Marks";

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10">
      <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl px-6 py-4 text-sm">
        <span className="flex items-center gap-3 font-semibold"><MaLogo size={22} />{profile.name}</span>
        <span className="text-ink/70">© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span className="text-ink/70">{profile.location}</span>
      </div>
    </footer>
  );
}
