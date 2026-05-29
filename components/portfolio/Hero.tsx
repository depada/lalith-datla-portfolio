import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  ShieldCheck,
  Wind,
  Workflow,
} from "lucide-react";
import { profile } from "@/lib/content";

const highlights = [
  "AWS",
  "Azure",
  "Terraform",
  "CI/CD",
  "Security",
  "Observability",
];

export default function Hero() {
  return (
    <section id="top" className="section-pad pt-10 sm:pt-16">
      <div className="site-shell grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div className="max-w-3xl">
          <div className="fade-up inline-flex items-center gap-2 rounded-full border border-[rgba(15,23,42,0.08)] bg-white/72 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            <Cloud className="h-4 w-4 text-(--accent)" aria-hidden="true" />
            Cloud-forward portfolio for recruiters and engineering teams
          </div>

          <h1 className="fade-up-delay-1 mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="fade-up-delay-2 mt-4 max-w-2xl text-lg font-medium text-(--accent-strong) sm:text-xl">
            {profile.title}
          </p>

          <p className="fade-up-delay-2 mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="fade-up-delay-2 mt-8 flex flex-wrap gap-3">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white! shadow-[0_10px_20px_rgba(8,15,26,0.14)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-(--accent-strong)"
            >
              View Experience
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(15,23,42,0.14)] bg-white/92 px-5 py-3 text-sm font-medium text-slate-900! shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              Contact Me
            </a>
          </div>

          <div className="fade-up-delay-2 mt-8 flex flex-wrap gap-2">
            {highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(15,23,42,0.08)] bg-(--surface-strong) px-4 py-2 text-sm font-medium text-slate-600 shadow-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 text-(--accent)"
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="fade-up-delay-2 relative">
          <div className="panel relative overflow-hidden rounded-4xl p-5 sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(47,114,146,0.14),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(170,183,255,0.10),transparent_36%)]" />
            <div className="absolute left-8 top-12 h-px w-28 bg-linear-to-r from-transparent via-[rgba(255,255,255,0.7)] to-transparent" />
            <div className="absolute right-10 top-24 h-px w-20 rotate-12 bg-linear-to-r from-transparent via-[rgba(255,255,255,0.6)] to-transparent" />

            <div className="relative space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                    Cloud portrait
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-950">
                    Confident, calm, and infrastructure-minded.
                  </p>
                </div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-(--accent-strong) shadow-sm">
                  <Wind className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative overflow-hidden rounded-4xl border border-[rgba(15,23,42,0.08)] bg-slate-950/90 p-3 shadow-[0_12px_24px_rgba(8,15,26,0.14)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(47,114,146,0.18),transparent_40%)]" />
                  <div
                    className="relative min-h-85 overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.14)] bg-[linear-gradient(180deg,rgba(14,28,44,0.15),rgba(14,28,44,0.6))]"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(14,28,44,0.10), rgba(14,28,44,0.58)), url('/lalith-photo.png')",
                      backgroundPosition: "center top",
                      backgroundSize: "cover",
                    }}
                    aria-label="Portrait of Lalith Datla"
                  >
                    <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80 backdrop-blur-sm">
                      Lalith Photo
                    </div>
                    <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-semibold text-white/85 backdrop-blur-sm">
                      LD
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(4,10,18,0.72))] px-4 pb-4 pt-12 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                        Lalith Datla
                      </p>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-white/82">
                        Cloud Engineer and DevOps Engineer focused on secure
                        automation, resilient delivery, and production
                        stability.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    {
                      title: "Infrastructure as Code",
                      copy: "Terraform-led provisioning with repeatable standards.",
                      icon: Workflow,
                    },
                    {
                      title: "Security Baseline",
                      copy: "IAM discipline, governance, and audit-friendly delivery.",
                      icon: ShieldCheck,
                    },
                  ].map(({ title, copy, icon: Icon }) => (
                    <div
                      key={title}
                      className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/88 p-4 shadow-sm"
                    >
                      <Icon
                        className="h-5 w-5 text-(--accent)"
                        aria-hidden="true"
                      />
                      <h3 className="mt-3 text-base font-semibold text-slate-900">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {copy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-(--surface-strong) p-4">
                <p className="text-sm font-medium text-slate-500">Core focus</p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    "AWS",
                    "Azure",
                    "Terraform",
                    "Jenkins",
                    "CloudWatch",
                    "Grafana",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-2xl bg-(--lavender) px-3 py-2 text-center text-sm font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
