import { PromptHeading } from "@/components/prompt";
import { skillGroups } from "@/lib/content";

export function Skills() {
  const totalFiles = skillGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16">
      <PromptHeading
        id="skills-heading"
        command="tree ~/skills -L 2"
        label="Skills"
      />
      <p className="text-muted">/home/mohammed/skills</p>
      <ul className="mt-2 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <li key={group.id}>
            <p className="font-medium text-term-blue">{group.id}/</p>
            {/* Tighter leading lets the ├/└ rails read as continuous lines. */}
            <ul className="leading-[1.4]">
              {group.items.map((item, i) => (
                <li key={item}>
                  <span aria-hidden="true" className="select-none text-muted">
                    {i === group.items.length - 1 ? "└── " : "├── "}
                  </span>
                  {item.toLowerCase()}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-muted">
        {skillGroups.length} directories, {totalFiles} files
      </p>
    </section>
  );
}
