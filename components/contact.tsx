import { Comment, PromptHeading, PS1 } from "@/components/prompt";
import { identity, social } from "@/lib/content";

const rows: Array<{ key: string; label: string; href?: string; external?: boolean }> = [
  { key: "email", label: identity.email, href: `mailto:${identity.email}` },
  { key: "work", label: identity.workEmail, href: `mailto:${identity.workEmail}` },
  { key: "phone", label: identity.phone, href: identity.phoneHref },
  { key: "location", label: identity.location },
  ...social.map((s) => ({
    key: s.id,
    label: s.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""),
    href: s.url,
    external: true,
  })),
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16">
      <PromptHeading
        id="contact-heading"
        command="cat ~/.config/contact"
        label="Contact"
      />

      <div className="grid grid-cols-[minmax(7ch,11ch)_1fr] gap-y-1">
        {rows.map((row) => (
          <div key={row.key} className="contents">
            <span className="text-muted">{row.key}</span>
            {row.href ? (
              <a
                href={row.href}
                {...(row.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="wrap-break-word text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
              >
                {/* Break long URLs at path boundaries, never mid-token. */}
                {row.label.split("/").map((part, i, parts) => (
                  <span key={i}>
                    {part}
                    {i < parts.length - 1 ? (
                      <>
                        /<wbr />
                      </>
                    ) : null}
                  </span>
                ))}
                {row.external ? (
                  <>
                    {" "}↗
                    <span className="sr-only"> (opens in new tab)</span>
                  </>
                ) : null}
              </a>
            ) : (
              <span>{row.label}</span>
            )}
          </div>
        ))}
      </div>

      <footer className="mt-16">
        <p aria-hidden="true">
          <PS1 />
          <span className="text-term-amber">exit</span>
        </p>
        <p aria-hidden="true">logout</p>
        <p aria-hidden="true" className="text-muted">
          Connection to {identity.sshHost} closed.
        </p>
        <div className="mt-4">
          <Comment>
            © 2026 Mohammed Albajawee — built from scratch with Next.js, no
            template
          </Comment>
        </div>
      </footer>
    </section>
  );
}
