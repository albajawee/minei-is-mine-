import { PromptHeading } from "@/components/prompt";
import { projects } from "@/lib/content";

function ManLabel({ children }: { children: string }) {
  return <p className="mt-4 font-bold uppercase tracking-wide">{children}</p>;
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-16">
      <PromptHeading
        id="projects-heading"
        command="ls -lt ~/projects"
        label="Projects"
      />

      {/* ls output: each name links to its man page below */}
      <div className="mb-8 overflow-x-auto">
        {projects.map((p) => (
          <p key={p.slug} className="whitespace-nowrap">
            <span aria-hidden="true" className="select-none text-muted">
              drwxr-xr-x&nbsp;&nbsp;
              <span className="hidden sm:inline">mohammed&nbsp;&nbsp;</span>
            </span>
            <a
              href={`#project-${p.slug}`}
              className="text-term-blue hover:text-term-blue-bright hover:underline"
            >
              {p.slug}/
            </a>
          </p>
        ))}
      </div>

      <div className="grid gap-6">
        {projects.map((p) => {
          const man = p.slug.toUpperCase();
          return (
            <article
              id={`project-${p.slug}`}
              key={p.slug}
              className="scroll-mt-8 rounded border border-border bg-panel p-6 transition-colors duration-150 hover:border-border-hover hover:bg-panel-hover sm:p-7"
            >
              <header
                aria-hidden="true"
                className="flex justify-between gap-2 text-[12.5px] text-muted"
              >
                <span className="truncate">{man}(1)</span>
                <span className="hidden min-[420px]:inline">
                  Projects Manual
                </span>
                <span className="hidden truncate sm:inline">{man}(1)</span>
              </header>

              <ManLabel>Name</ManLabel>
              <div className="pl-4 sm:pl-6">
                <h3 aria-label={p.name} className="inline font-bold">
                  {p.slug}
                </h3>
                {p.nameSecondary ? (
                  <>
                    {" "}
                    (
                    <span lang="ar" dir="rtl">
                      {p.nameSecondary}
                    </span>
                    )
                  </>
                ) : null}
                <span className="text-fg/75"> — {p.oneLiner}</span>
              </div>

              <ManLabel>Description</ManLabel>
              <p className="max-w-[72ch] pl-4 text-fg/75 sm:pl-6">
                {p.description}
              </p>

              <ManLabel>Stack</ManLabel>
              <p className="flex flex-wrap gap-2 pl-4 pt-1 sm:pl-6">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border bg-chip px-2 py-0.5 text-[13px]"
                  >
                    {tech}
                  </span>
                ))}
              </p>

              <ManLabel>Status</ManLabel>
              <p className="pl-4 text-fg/75 sm:pl-6">{p.status}</p>

              {p.link ? (
                <>
                  <ManLabel>See Also</ManLabel>
                  <p className="pl-4 sm:pl-6">
                    <a
                      href={p.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
                    >
                      {p.link.url} ↗
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </p>
                </>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
