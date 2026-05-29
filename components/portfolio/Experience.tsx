import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Timeline-style experience built around impact, reliability, and delivery discipline."
          description="The roles below are written for quick recruiter scanning: role, company, duration, and the kind of work that shaped the profile."
        />

        <div className="mt-10 space-y-5">
          {experience.map((item, index) => (
            <article
              key={item.role}
              className="panel relative overflow-hidden rounded-4xl p-6 sm:p-8"
            >
              <div className="absolute left-6 top-0 h-full w-px bg-linear-to-b from-(--accent) via-slate-200 to-transparent" />
              <div className="relative pl-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-(--accent)">
                      {index === 0
                        ? "Most recent"
                        : index === 1
                          ? "Earlier role"
                          : "Foundational role"}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-600">
                      {item.company}
                    </p>
                  </div>
                  <div className="rounded-full border border-[rgba(15,23,42,0.08)] bg-white/80 px-4 py-2 text-sm font-medium text-slate-600">
                    {item.duration}
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-3 lg:grid-cols-2">
                  {item.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="rounded-2xl border border-[rgba(15,23,42,0.08)] bg-white/70 px-4 py-3 text-sm leading-7 text-slate-600"
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
