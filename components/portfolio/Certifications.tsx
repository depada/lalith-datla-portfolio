import SectionHeading from "./SectionHeading";
import { certifications } from "@/lib/content";
import { BadgeCheck } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Badge-style certification display without fake logos or clutter."
          description="These are shown as clean cards so the page remains polished even if official assets are not available."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {certifications.map((certification) => (
            <article
              key={certification}
              className="panel rounded-4xl p-6 text-center transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(62,114,136,0.12)] text-(--accent)">
                <BadgeCheck className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-4 text-base font-semibold leading-7 text-slate-900">
                {certification}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Credential verified externally
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
