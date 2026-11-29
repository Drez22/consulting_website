import Link from "next/link";

export default function ResourceFooter() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 px-6 py-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-white text-sm font-semibold tracking-tight">Drezdan Analytics LLC</span>
        <nav className="flex items-center gap-6">
          {[["AI Outside the 9–5", "/ai-outside-the-9-to-5"], ["How I Create Value", "/projects"], ["Contact", "/#contact"]].map(([label, href]) => (
            <Link key={label} href={href} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-slate-700">&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
