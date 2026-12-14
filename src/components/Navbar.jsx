import { NAV_CTA, NAV_LINKS, SITE_META } from '../data/content';

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-5xl items-center justify-between rounded-full border border-white/80 bg-white/70 px-3 py-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-5"
      >
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center rounded-full px-3 text-base font-bold tracking-tight text-[#0f172a] transition-opacity hover:opacity-75"
        >
          {SITE_META.name}
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 min-[810px]:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium text-[#1e293b] transition-colors hover:bg-white/75 hover:text-[#0f172a]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={NAV_CTA.href}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0f172a] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#1e293b] active:scale-[0.98]"
          >
            {NAV_CTA.label}
          </a>
        </div>
      </nav>
    </header>
  );
}
