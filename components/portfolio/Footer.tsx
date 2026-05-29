export default function Footer() {
  return (
    <footer className="border-t border-[rgba(15,23,42,0.08)] bg-white/50 py-8">
      <div className="site-shell flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          (c) Lalith Datla. Built for a clean recruiter-friendly portfolio
          experience.
        </p>
        <p>
          Designed for fast loading, semantic structure, and easy Vercel
          deployment.
        </p>
      </div>
    </footer>
  );
}
