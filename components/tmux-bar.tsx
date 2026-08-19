"use client";

import { useEffect, useState } from "react";

const WINDOWS = [
  { id: "home", index: 0, label: "whoami", short: "who" },
  { id: "about", index: 1, label: "readme", short: "read" },
  { id: "skills", index: 2, label: "skills", short: "skill" },
  { id: "projects", index: 3, label: "projects", short: "proj" },
  { id: "contact", index: 4, label: "contact", short: "mail" },
] as const;

export function TmuxBar() {
  const [active, setActive] = useState("home");
  const [clock, setClock] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A slim horizontal band around the middle of the viewport decides
      // which "window" is current.
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    for (const w of WINDOWS) {
      const el = document.getElementById(w.id);
      if (el) observer.observe(el);
    }
    // On tall viewports the last section never reaches the deciding band, so
    // force it active when the page is scrolled to the bottom.
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        setActive(WINDOWS[WINDOWS.length - 1].id);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      setClock(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
    };
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-panel pb-[env(safe-area-inset-bottom)]"
    >
      {/* ch-based max-width must resolve against the 15px base font, so the
          13px text size lives on an inner wrapper. */}
      <div className="mx-auto w-full max-w-[88ch] px-5 sm:px-8">
        <div className="flex min-h-11 items-center justify-between gap-2 text-[13px]">
          <div className="flex items-center gap-3 overflow-x-auto sm:gap-4">
            <span
              aria-hidden="true"
              className="hidden shrink-0 text-term-green sm:inline"
            >
              [portfolio]
            </span>
            {WINDOWS.map((w) => {
              const isActive = active === w.id;
              return (
                <a
                  key={w.id}
                  href={`#${w.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`shrink-0 py-3 transition-colors duration-150 ${
                    isActive ? "text-term-amber" : "text-muted hover:text-fg"
                  }`}
                >
                  {/* Reserved 1ch cell so the row never shifts when the
                      active marker moves. */}
                  <span className="inline-block w-[1ch]">
                    {isActive ? "*" : ""}
                  </span>
                  {w.index}:
                  <span className="hidden min-[480px]:inline">{w.label}</span>
                  <span className="min-[480px]:hidden">{w.short}</span>
                </a>
              );
            })}
          </div>
          <div className="hidden shrink-0 items-center gap-3 text-muted min-[480px]:flex">
            <span className="hidden sm:inline">albajawee.com</span>
            <span aria-hidden="true" suppressHydrationWarning>
              {clock}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
