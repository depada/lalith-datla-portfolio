import SectionHeading from "./SectionHeading";
import { contact } from "@/lib/content";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-pad pb-20">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Contact"
          title="A clean closing section for recruiters and hiring managers to start a conversation."
          description={contact.note}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="panel rounded-4xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${contact.email}`}
                className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/80 p-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <Mail className="h-5 w-5 text-(--accent)" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Email
                </p>
                <p className="mt-2 text-base font-medium text-slate-900">
                  {contact.email}
                </p>
              </a>

              <a
                href={`https://${contact.linkedIn}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/80 p-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <ExternalLink
                  className="h-5 w-5 text-(--accent)"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                  LinkedIn
                </p>
                <p className="mt-2 text-base font-medium text-slate-900">
                  {contact.linkedIn}
                </p>
              </a>
            </div>

            <div className="mt-4 rounded-3xl border border-[rgba(15,23,42,0.08)] bg-(--lavender) p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Resume
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-base font-medium text-slate-900">
                  {contact.resume}
                </p>
                <a
                  href="/Resume.docx"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white! shadow-[0_16px_30px_rgba(8,15,26,0.2)]"
                >
                  Open Resume
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <aside className="panel rounded-4xl p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-(--accent)">
              Best fit roles
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <li>Cloud Engineer</li>
              <li>DevOps Engineer</li>
              <li>Infrastructure Automation Engineer</li>
              <li>Cloud Operations / Production Support</li>
            </ul>
            <div className="mt-6 rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/70 p-5">
              <p className="text-sm leading-7 text-slate-600">
                Open to conversations about cloud security, automation, release
                engineering, observability, and platform reliability work.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
