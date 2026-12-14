import { SITE_META, SKILLS, SOCIAL_LINKS } from '../data/content';

const MARQUEE_HALF = [...SKILLS, ...SKILLS, ...SKILLS];

function SkillStripItems({ prefix }) {
  return MARQUEE_HALF.map((skill, idx) => (
    <span
      key={`${prefix}-${skill}-${idx}`}
      className="inline-flex items-center gap-4 px-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#1e293b] sm:px-6 sm:text-sm"
    >
      <span>{skill}</span>
      <span aria-hidden="true" className="text-[#64748b]/60">
        •
      </span>
    </span>
  ));
}

export default function Hero() {
  return (
    <section
      id="top"
      className="-mt-[74px] flex min-h-screen flex-col justify-between pt-24 pb-8"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#334155] sm:text-sm">
          {SITE_META.roleLabel}
        </p>

        <h1 className="mt-4 max-w-full font-bold leading-[0.95] tracking-tight text-[#0f172a] text-[clamp(3.25rem,14vw,7.5rem)]">
          {SITE_META.name}
        </h1>

        <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#1e293b] sm:text-xl">
          {SITE_META.tagline}
        </p>

        <div className="mt-8 flex max-w-md flex-wrap items-center justify-center gap-2.5 sm:max-w-none sm:gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-4 py-2 text-sm font-medium text-[#0f172a] shadow-[0_4px_16px_rgba(15,23,42,0.06)] backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_24px_rgba(15,23,42,0.1)]"
            >
              <span>{link.label}</span>
              <span aria-hidden="true" className="text-xs text-[#475569]">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>

      <div
        aria-label="Core skills"
        className="skills-marquee w-full overflow-hidden border-y border-white/80 bg-white/60 py-4 shadow-[0_8px_32px_rgba(15,23,42,0.06)] backdrop-blur-md"
      >
        <div className="skills-marquee-track">
          <div className="flex shrink-0 items-center">
            <SkillStripItems prefix="a" />
          </div>
          <div
            aria-hidden="true"
            className="skills-marquee-duplicate flex shrink-0 items-center"
          >
            <SkillStripItems prefix="b" />
          </div>
        </div>
      </div>
    </section>
  );
}
