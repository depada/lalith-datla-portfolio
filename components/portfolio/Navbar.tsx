import { ArrowRight, Cloud } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
] as const;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(15,23,42,0.08)] bg-[rgba(242,247,252,0.92)] backdrop-blur-md">
      <div className="site-shell flex items-center justify-between gap-4 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent-strong),var(--accent))] text-white shadow-[0_12px_22px_rgba(30,58,95,0.18)]">
            <Cloud className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
              Lalith Datla
            </span>
            <span className="block text-xs text-slate-500">
              Cloud Engineer | DevOps Engineer
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-(--accent-strong)"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white! shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-(--accent-strong)"
        >
          Contact Me
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="site-shell flex flex-wrap items-center gap-2 pb-4 lg:hidden">
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="rounded-full border border-[rgba(15,23,42,0.08)] bg-white/72 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm"
          >
            {label}
          </a>
        ))}
      </div>
    </header>
  );
}
