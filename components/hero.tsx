"use client";

import { useEffect, useState } from "react";
import { Comment, PS1 } from "@/components/prompt";
import { Terminal } from "@/components/terminal";
import { identity } from "@/lib/content";

const WHOAMI = "whoami";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatLastLogin(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${DAYS[d.getDay()]} ${MONTHS[d.getMonth()]} ${d.getDate()} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${d.getFullYear()}`;
}

export function Hero() {
  // Server-rendered fallbacks keep the page complete without JS; the
  // client then makes the session feel live.
  const [lastLogin, setLastLogin] = useState("Tue Aug 18 08:42:11 2026");
  const [typed, setTyped] = useState(WHOAMI);

  useEffect(() => {
    setLastLogin(formatLastLogin(new Date(Date.now() - 1000 * 60 * 47)));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setTyped("");
    const timer = window.setInterval(() => {
      i++;
      setTyped(WHOAMI.slice(0, i));
      if (i >= WHOAMI.length) window.clearInterval(timer);
    }, 55);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="flex min-h-[92svh] flex-col justify-center py-16"
    >
      <p className="text-muted">
        <span className="select-none">$ </span>ssh mohammed@{identity.sshHost}
      </p>
      <p className="text-muted" suppressHydrationWarning>
        Last login: {lastLogin} from 172.16.0.4
      </p>

      <p className="mt-7" aria-hidden="true">
        <PS1 />
        <span className="text-term-amber">{typed}</span>
        {typed.length < WHOAMI.length && (
          <span className="-mb-0.5 ml-px inline-block h-[1.15em] w-[0.6em] bg-term-amber align-middle" />
        )}
      </p>
      <h1 className="text-[clamp(2.1rem,6vw,3.4rem)] font-bold leading-tight tracking-tight">
        {identity.name}
      </h1>
      <div className="mt-2 space-y-0.5">
        <Comment>
          {identity.role} · 5+ years · {identity.location}
        </Comment>
        <Comment>
          building intelligent systems — computer vision, full-stack, mobile
        </Comment>
        <Comment>
          see:{" "}
          {/* In-page links: plain blue, hover underline. Dotted underline is
              reserved for links that leave the session (external/mailto). */}
          <a
            href="#projects"
            className="not-italic text-term-blue hover:text-term-blue-bright hover:underline"
          >
            ~/projects
          </a>{" "}
          ·{" "}
          <a
            href="#contact"
            className="not-italic text-term-blue hover:text-term-blue-bright hover:underline"
          >
            ~/contact
          </a>
        </Comment>
      </div>

      <Terminal />
    </section>
  );
}
