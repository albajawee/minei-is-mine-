import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { TmuxBar } from "@/components/tmux-bar";

export default function Home() {
  return (
    <>
      <a href="#projects" className="skip-link">
        $ jump projects
      </a>
      <main className="mx-auto w-full max-w-[88ch] px-5 pb-28 sm:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <TmuxBar />
    </>
  );
}
