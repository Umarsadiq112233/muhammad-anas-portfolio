import fs from "node:fs";
import path from "node:path";
import dynamic from "next/dynamic";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/Sections";
import { Footer } from "@/components/Footer";

// Below-the-fold sections are split into separate chunks and loaded after the hero.
const Projects = dynamic(() => import("@/components/Projects").then((m) => m.Projects));
const Experience = dynamic(() => import("@/components/Sections").then((m) => m.Experience));
const Services = dynamic(() => import("@/components/Sections").then((m) => m.Services));
const Contact = dynamic(() => import("@/components/Contact").then((m) => m.Contact));

function findPhoto() {
  for (const ext of ["webp", "jpg", "jpeg", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", `profile.${ext}`))) return `/profile.${ext}`;
  }
  return null;
}

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero photo={findPhoto()} />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
