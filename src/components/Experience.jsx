import { useEffect, useRef, useState } from 'react';
import { EXPERIENCE, EXPERIENCE_SECTION } from '../data/content';

export default function Experience() {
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
      id={EXPERIENCE_SECTION.id}
      className={`scroll-mt-24 px-4 py-14 transition-all duration-500 sm:px-6 sm:py-20 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#475569]">
          {EXPERIENCE_SECTION.label}
        </p>
        <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
          {EXPERIENCE_SECTION.heading}
        </h2>

        <div className="relative mt-8 space-y-5 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-white/85"
          />

          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="relative rounded-3xl border border-white/80 bg-white/60 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-8 -left-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0f172a] shadow-sm sm:-left-8"
              />

              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#0f172a]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-base font-medium text-[#334155]">
                    {item.company}
                  </p>
                </div>

                <p className="font-mono text-xs font-medium text-[#475569] sm:shrink-0 sm:pt-1 sm:text-right sm:text-sm sm:whitespace-nowrap">
                  {item.dates}
                </p>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#334155] sm:text-base">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f172a]/50"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
