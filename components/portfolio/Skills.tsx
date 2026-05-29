import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/lib/content";

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Organized capabilities that map cleanly to cloud engineering and DevOps roles."
          description="The skill set is grouped to make scanning easy for recruiters while still showing the technical breadth expected from cloud operations, automation, and support work."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.label}
              className="panel rounded-4xl p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-slate-950">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[rgba(15,23,42,0.08)] bg-white/80 px-3 py-1.5 text-sm font-medium text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
