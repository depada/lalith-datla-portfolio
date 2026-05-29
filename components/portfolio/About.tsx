import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/content";

const points = [
  "Nearly 4 years of experience supporting cloud infrastructure and DevOps automation.",
  "Hands-on delivery across AWS and Azure with Terraform infrastructure-as-code practices.",
  "Focused on CI/CD pipeline automation, monitoring, cloud security, reliability, and cost awareness.",
  "Comfortable working with production support, runbooks, and cross-functional delivery teams.",
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="site-shell">
        <SectionHeading
          eyebrow="About"
          title="A calm, reliable cloud engineer profile with strong delivery fundamentals."
          description={profile.about}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="panel rounded-4xl p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-(--accent)">
              Working style
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              I bring a measured approach to cloud engineering: build repeatable
              systems, keep releases predictable, and design operational
              guardrails that help teams move faster without losing control.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <div
                key={point}
                className="rounded-4xl border border-[rgba(15,23,42,0.08)] bg-white/75 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
              >
                <p className="text-sm leading-7 text-slate-600">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
