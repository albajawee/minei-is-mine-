"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { PS1 } from "@/components/prompt";
import { about, identity, projects, skillGroups, social } from "@/lib/content";

type Line = { id: number; node: ReactNode };

const MAX_LINES = 400;

const COMMANDS = [
  "help",
  "whoami",
  "cat",
  "tree",
  "ls",
  "open",
  "contact",
  "social",
  "history",
  "clear",
  "pwd",
  "echo",
  "date",
  "exit",
] as const;

const HELP_ROWS: Array<[string, string]> = [
  ["help", "show this list"],
  ["whoami", "who am I"],
  ["cat README.md", "about me"],
  ["tree ~/skills", "technical skills"],
  ["ls ~/projects", "list projects"],
  ["open <project>", "jump to a project"],
  ["contact", "how to reach me"],
  ["social", "profiles"],
  ["history", "session history"],
  ["clear", "clear scrollback (Ctrl+L)"],
  ["exit", "close session"],
];

function scrollToProject(slug: string) {
  const el = document.getElementById(`project-${slug}`);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  el.classList.add("ring-flash");
  window.setTimeout(() => el.classList.remove("ring-flash"), 1200);
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [closed, setClosed] = useState(false);
  const history = useRef<string[]>([]);
  const histIdx = useRef<number | null>(null);
  const draft = useRef("");
  const vimPending = useRef(false);
  const nextId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const push = useCallback((...nodes: ReactNode[]) => {
    setLines((prev) => {
      const added = nodes.map((node) => ({ id: nextId.current++, node }));
      const all = [...prev, ...added];
      return all.length > MAX_LINES ? all.slice(all.length - MAX_LINES) : all;
    });
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const projectLink = useCallback(
    (slug: string) => (
      <button
        key={slug}
        type="button"
        onClick={() => scrollToProject(slug)}
        className="text-term-blue hover:text-term-blue-bright hover:underline"
      >
        {slug}/
      </button>
    ),
    []
  );

  const printProject = useCallback(
    (slug: string) => {
      const p = projects.find((x) => x.slug === slug);
      if (!p) return false;
      push(
        <div className="mt-1">
          <p className="font-bold">
            {p.name}
            {p.nameSecondary ? (
              <>
                {" "}
                <span lang="ar" dir="rtl">
                  {p.nameSecondary}
                </span>
              </>
            ) : null}
          </p>
          <p className="max-w-[70ch] text-fg/75">{p.description}</p>
          <p>
            <span className="text-muted">stack: </span>
            {p.stack.join(" · ")}
          </p>
          <p>
            <span className="text-muted">status: </span>
            {p.status}
          </p>
          {p.link ? (
            <p>
              <span className="text-muted">link: </span>
              <a
                href={p.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
              >
                {p.link.label} ↗
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </p>
          ) : null}
        </div>
      );
      scrollToProject(slug);
      return true;
    },
    [push]
  );

  const run = useCallback(
    (raw: string) => {
      const input = raw.trim();
      push(
        <p>
          <PS1 />
          <span className="text-term-amber">{raw}</span>
        </p>
      );
      if (!input) return;

      history.current.push(input);
      histIdx.current = null;
      draft.current = "";

      const lower = input.toLowerCase();
      const [cmd, ...args] = lower.split(/\s+/);
      const arg = args.join(" ");

      const wasVimPending = vimPending.current;
      vimPending.current = false;

      if (wasVimPending && (lower === ":q!" || lower === ":q" || lower === ":wq")) {
        push(<p>wise.</p>);
        return;
      }

      switch (cmd) {
        case "help":
          push(
            <div className="grid grid-cols-[minmax(11ch,16ch)_1fr] gap-x-4">
              {HELP_ROWS.map(([c, d]) => (
                <div key={c} className="contents">
                  <span className="text-term-green">{c}</span>
                  <span className="text-muted">{d}</span>
                </div>
              ))}
            </div>
          );
          return;

        case "whoami":
          push(
            <p>
              {identity.name}
              <span className="text-muted"> — {identity.role}</span>
            </p>
          );
          return;

        case "pwd":
          push(<p>/home/mohammed</p>);
          return;

        case "date":
          push(<p>{new Date().toString()}</p>);
          return;

        case "echo":
          push(<p>{input.slice(4).trim() || " "}</p>);
          return;

        case "about":
          push(
            <p className="font-medium">
              <span className="text-muted"># </span>
              {about.heading}
            </p>,
            ...about.paragraphs.map((t, i) => (
              <p key={i} className="max-w-[70ch] text-fg/75">
                {t}
              </p>
            ))
          );
          return;

        case "cat": {
          if (!arg) {
            push(<p className="text-muted">usage: cat &lt;file&gt;</p>);
            return;
          }
          if (arg.replace(/^\.\//, "").startsWith("readme")) {
            push(
              <p className="font-medium">
                <span className="text-muted"># </span>
                {about.heading}
              </p>,
              ...about.paragraphs.map((t, i) => (
                <p key={i} className="max-w-[70ch] text-fg/75">
                  {t}
                </p>
              ))
            );
            return;
          }
          const slug = arg
            .replace(/^~?\/?(projects\/)?/, "")
            .replace(/\.md$/, "");
          if (printProject(slug)) return;
          push(
            <p>
              <span className="text-term-red">cat: </span>
              {arg}: No such file or directory
            </p>
          );
          return;
        }

        case "ls": {
          if (arg && !/projects\/?$/.test(arg) && arg !== "-la" && arg !== "-l") {
            push(
              <p>
                <span className="text-term-red">ls: </span>
                {arg}: No such file or directory
              </p>
            );
            return;
          }
          push(
            <p className="flex flex-wrap gap-x-6 gap-y-0">
              {projects.map((p) => projectLink(p.slug))}
            </p>
          );
          return;
        }

        case "open": {
          if (!arg) {
            push(<p className="text-muted">usage: open &lt;project&gt;</p>);
            return;
          }
          if (printProject(arg.replace(/\/$/, ""))) return;
          push(
            <p>
              <span className="text-term-red">open: </span>
              {arg}: not found — try{" "}
              <span className="text-term-green">ls ~/projects</span>
            </p>
          );
          return;
        }

        case "tree":
        case "skills":
          push(
            <div className="leading-[1.4]">
              {skillGroups.map((g) => (
                <div key={g.id}>
                  <p className="text-term-blue">{g.id}/</p>
                  {g.items.map((item, i) => (
                    <p key={item}>
                      <span aria-hidden="true" className="text-muted">
                        {i === g.items.length - 1 ? "└── " : "├── "}
                      </span>
                      {item.toLowerCase()}
                    </p>
                  ))}
                </div>
              ))}
              <p className="text-muted">
                {skillGroups.length} directories,{" "}
                {skillGroups.reduce((n, g) => n + g.items.length, 0)} files
              </p>
            </div>
          );
          return;

        case "contact":
          push(
            <div>
              <p>
                <span className="inline-block w-[10ch] text-muted">email</span>
                <a
                  href={`mailto:${identity.email}`}
                  className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
                >
                  {identity.email}
                </a>
              </p>
              <p>
                <span className="inline-block w-[10ch] text-muted">work</span>
                <a
                  href={`mailto:${identity.workEmail}`}
                  className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
                >
                  {identity.workEmail}
                </a>
              </p>
              <p>
                <span className="inline-block w-[10ch] text-muted">phone</span>
                <a
                  href={identity.phoneHref}
                  className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
                >
                  {identity.phone}
                </a>
              </p>
              <p>
                <span className="inline-block w-[10ch] text-muted">
                  location
                </span>
                {identity.location}
              </p>
            </div>
          );
          return;

        case "social":
          push(
            <div>
              {social.map((s) => (
                <p key={s.id}>
                  <span className="inline-block w-[10ch] text-muted">
                    {s.id}
                  </span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
                  >
                    {s.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}{" "}
                    ↗<span className="sr-only"> (opens in new tab)</span>
                  </a>
                </p>
              ))}
            </div>
          );
          return;

        case "history":
          push(
            <div>
              {history.current.map((h, i) => (
                <p key={i}>
                  <span className="mr-3 text-muted">
                    {String(i + 1).padStart(3, " ")}
                  </span>
                  {h}
                </p>
              ))}
            </div>
          );
          return;

        case "clear":
          setLines([]);
          return;

        case "neofetch":
          push(
            <div className="mt-1">
              <p className="text-term-green">mohammed@{identity.sshHost}</p>
              <p className="text-muted">----------------------</p>
              {(
                [
                  ["os", `${identity.sshHost} v2.0`],
                  ["host", "Vercel (static export)"],
                  ["shell", "Next.js 15 · React 19 · Tailwind 4"],
                  ["uptime", "5+ years in production"],
                  ["langs", "Python · Java · Kotlin · JS/TS"],
                  ["focus", "AI/ML · full-stack · mobile"],
                  ["role", identity.currentRole],
                  ["location", identity.location],
                  ["contact", identity.email],
                ] as const
              ).map(([k, v]) => (
                <p key={k}>
                  <span className="inline-block w-[9ch] text-term-green">
                    {k}
                  </span>
                  {v}
                </p>
              ))}
            </div>
          );
          return;

        case "sudo":
          push(
            <p>
              mohammed is not in the sudoers file. This incident will be
              reported.
            </p>
          );
          return;

        case "vim":
        case "vi":
        case "nano":
        case "emacs":
          vimPending.current = true;
          push(
            <p className="text-muted">
              opening {cmd}... if I let you in, neither of us is getting out.
              try <span className="text-term-amber">:q!</span>
            </p>
          );
          return;

        case "exit":
        case "logout":
          push(
            <p>logout</p>,
            <p className="text-muted">
              Connection to {identity.sshHost} closed.
            </p>
          );
          setClosed(true);
          inputRef.current?.blur();
          return;

        default:
          push(
            <p>
              <span className="text-term-red">bash: </span>
              {cmd}: command not found — try{" "}
              <span className="text-term-green">help</span>
            </p>
          );
      }
    },
    [push, printProject, projectLink]
  );

  const complete = useCallback(() => {
    const v = value;
    const lower = v.toLowerCase();
    let candidates: string[] = [];
    let prefix = "";

    const projectCtx = lower.match(/^(open\s+|cat\s+(?:~?\/?projects\/)?)(.*)$/);
    if (projectCtx) {
      prefix = v.slice(0, projectCtx[1].length);
      const part = projectCtx[2];
      candidates = projects.map((p) => p.slug).filter((s) => s.startsWith(part));
    } else if (!lower.includes(" ")) {
      candidates = COMMANDS.filter((c) => c.startsWith(lower));
    }

    if (candidates.length === 1) {
      setValue(prefix + candidates[0] + (projectCtx ? "" : " "));
    } else if (candidates.length > 1) {
      push(
        <p>
          <PS1 />
          <span className="text-term-amber">{v}</span>
        </p>,
        <p className="text-muted">{candidates.join("  ")}</p>
      );
    }
  }, [value, push]);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        run(value);
        setValue("");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const h = history.current;
        if (!h.length) return;
        if (histIdx.current === null) {
          draft.current = value;
          histIdx.current = h.length - 1;
        } else if (histIdx.current > 0) {
          histIdx.current--;
        }
        setValue(h[histIdx.current]);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const h = history.current;
        if (histIdx.current === null) return;
        if (histIdx.current < h.length - 1) {
          histIdx.current++;
          setValue(h[histIdx.current]);
        } else {
          histIdx.current = null;
          setValue(draft.current);
        }
      } else if (e.key === "Tab") {
        // Only claim Tab for completion when there is something to complete;
        // Shift+Tab and Tab-on-empty keep normal focus movement (WCAG 2.1.2).
        if (e.shiftKey || value === "") return;
        e.preventDefault();
        complete();
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        setLines([]);
      } else if (e.key === "Escape") {
        inputRef.current?.blur();
      }
    },
    [value, run, complete]
  );

  const focusInput = useCallback(() => {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    // The scrollback + prompt are one click target on pointer-fine devices;
    // on touch, only tapping the input row raises the keyboard. The log div
    // is always mounted so the live region exists before the first output,
    // and stays focusable so keyboards can scroll it in every browser.
    <div className="mt-6">
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={lines.length > 0 ? 0 : -1}
        className="max-h-[45svh] overflow-y-auto overscroll-contain"
        onClick={(e) => {
          if (closed) return;
          if (window.matchMedia("(pointer: fine)").matches) focusInput();
          else e.stopPropagation();
        }}
      >
        {lines.map((l) => (
          <div key={l.id}>{l.node}</div>
        ))}
      </div>
      {closed ? null : (
      <div className="flex items-baseline" onClick={focusInput}>
        <PS1 />
        {!focused && value === "" && (
          <span
            aria-hidden="true"
            className="cursor-blink -mb-0.5 inline-block h-[1.15em] w-[0.6em] self-center bg-term-amber"
          />
        )}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            histIdx.current = null;
          }}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label="Terminal input. Type help and press Enter to list available commands. Tab autocompletes; press Escape or Tab on an empty line to leave the terminal."
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          placeholder={focused ? "" : "type 'help' …"}
          className="min-w-0 flex-1 bg-transparent text-[16px] text-term-amber caret-term-amber outline-none placeholder:text-muted focus-visible:outline-none"
        />
      </div>
      )}
    </div>
  );
}
