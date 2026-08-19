import type { ReactNode } from "react";
import { PromptHeading } from "@/components/prompt";
import { about } from "@/lib/content";

const TECH_NAMES = ["Python", "MATLAB", "Java", "React", "Kotlin"];

/** Inline-code chip, the way `cat` shows backticked markdown. */
function Code({ children }: { children: string }) {
  return (
    <code className="rounded-[3px] bg-panel px-1">
      <span aria-hidden="true" className="text-muted">
        `
      </span>
      {children}
      <span aria-hidden="true" className="text-muted">
        `
      </span>
    </code>
  );
}

/** Wraps known tech names in code chips; text stays identical to content.ts. */
function chipTech(text: string): ReactNode[] {
  const pattern = new RegExp(`\\b(${TECH_NAMES.join("|")})\\b`, "g");
  const parts = text.split(pattern);
  return parts.map((part, i) =>
    TECH_NAMES.includes(part) ? <Code key={i}>{part}</Code> : part
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16">
      <PromptHeading id="about-heading" command="cat README.md" label="About" />
      <p className="font-medium">
        <span aria-hidden="true" className="text-muted">
          #{" "}
        </span>
        {about.heading}
      </p>
      {about.paragraphs.map((text, i) => (
        <p key={i} className="mt-4 max-w-[70ch] text-fg/85">
          {chipTech(text)}
        </p>
      ))}
    </section>
  );
}
