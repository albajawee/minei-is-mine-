import type { ReactNode } from "react";

/**
 * The shell prompt string. On narrow screens it collapses from
 * `mohammed@albajawee:~$` to `~$` — the way engineers shorten their own PS1.
 */
export function PS1() {
  return (
    <span aria-hidden="true" className="select-none whitespace-nowrap">
      <span className="hidden text-term-green sm:inline">
        mohammed@albajawee
      </span>
      <span className="hidden text-muted sm:inline">:~$&nbsp;</span>
      <span className="text-muted sm:hidden">~$&nbsp;</span>
    </span>
  );
}

/**
 * A section heading rendered as a prompt line. The command text is the
 * visual h2; `label` gives assistive tech the plain section name.
 */
export function PromptHeading({
  command,
  label,
  id,
}: {
  command: string;
  label: string;
  id?: string;
}) {
  return (
    <h2 id={id} aria-label={label} className="mb-6">
      <span aria-hidden="true">
        <PS1 />
        <span className="text-term-amber">{command}</span>
      </span>
    </h2>
  );
}

/** A muted shell-comment line: `# …` with the hash in green. */
export function Comment({ children }: { children: ReactNode }) {
  return (
    <p className="italic text-muted">
      <span aria-hidden="true" className="not-italic text-term-green">
        #{" "}
      </span>
      {children}
    </p>
  );
}
