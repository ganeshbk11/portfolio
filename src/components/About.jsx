import { useEffect, useRef, useState } from 'react';
import { ABOUT, ABOUT_SECTION } from '../data/content';

export default function About() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || isVisible || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id={ABOUT_SECTION.id}
      className={`scroll-mt-24 px-4 py-14 transition-all duration-500 sm:px-6 sm:py-20 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#475569]">
          {ABOUT_SECTION.label}
        </p>
        <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
          {ABOUT_SECTION.heading}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-3xl border border-white/80 bg-white/60 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:p-8 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#334155] sm:text-lg sm:leading-relaxed">
              {ABOUT.bio}
            </p>

            <div className="mt-6">
              <a
                href={ABOUT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-5 py-2.5 text-sm font-medium text-[#0f172a] shadow-[0_4px_16px_rgba(15,23,42,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_24px_rgba(15,23,42,0.1)]"
              >
                <span>{ABOUT_SECTION.resumeButtonLabel}</span>
                <span aria-hidden="true" className="text-xs text-[#475569]">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/80 bg-white/60 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-bold tracking-tight text-[#0f172a]">
              {ABOUT_SECTION.toolboxHeading}
            </h3>

            <div className="mt-5 space-y-5">
              {ABOUT.toolbox.map((group) => (
                <div key={group.category}>
                  <h4 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#475569]">
                    {group.category}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/85 bg-white/75 px-3 py-1 font-mono text-xs font-medium text-[#1e293b]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
