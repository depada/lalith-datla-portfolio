import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Projects / Impact"
          title="Representative work themes aligned with cloud engineering and production operations."
          description="These cards present the kind of work shown in the profile without inventing specific company projects or fake metrics."
        />

        <div className="mt-10 grid gap-4 xl:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="panel rounded-4xl p-6 sm:p-8 transition-transform duration-200 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-slate-950">
                {project.title}
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/70 p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-(--accent)">
                    Problem
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/70 p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-(--accent)">
                    Solution
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.1fr]">
                <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-(--lavender) p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-700">
                    Tools used
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-white/85 px-3 py-1.5 text-sm font-medium text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/70 p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-(--accent)">
                    Business impact
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {project.impact}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
