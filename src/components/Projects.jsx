import { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS, PROJECTS_SECTION } from '../data/content';

function ProjectCard({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  const hasImage = Boolean(project.image?.trim()) && !imgFailed;
  const hasGithub = Boolean(project.github?.trim());
  const hasLive = Boolean(project.live?.trim());

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/60 shadow-[0_12px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-white/70 bg-gradient-to-br from-sky-200/80 via-white/60 to-indigo-200/75">
        {hasImage ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="select-none px-6 text-center text-2xl font-extrabold leading-tight tracking-tight text-[#0f172a]/15 sm:text-3xl"
          >
            {project.title}
          </span>
        )}

        {hasLive && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/95 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 shadow-sm backdrop-blur-md">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            {PROJECTS_SECTION.liveBadgeLabel}
          </span>
        )}

        <span className="absolute top-3 right-3 rounded-full border border-white/85 bg-white/80 px-2.5 py-1 font-mono text-xs font-medium text-[#334155] backdrop-blur-md">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tight text-[#0f172a]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/85 bg-white/75 px-3 py-1 font-mono text-xs font-medium text-[#1e293b]"
            >
              {tag}
            </span>
          ))}
        </div>

        {(hasGithub || hasLive) && (
          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
            {hasGithub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-4 py-2 text-sm font-medium text-[#0f172a] shadow-[0_4px_16px_rgba(15,23,42,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_24px_rgba(15,23,42,0.1)]"
              >
                <span>{PROJECTS_SECTION.githubButtonLabel}</span>
                <span aria-hidden="true" className="text-xs text-[#475569]">
                  ↗
                </span>
              </a>
            )}

            {hasLive && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0f172a] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1e293b]"
              >
                <span>{PROJECTS_SECTION.visitButtonLabel}</span>
                <span aria-hidden="true" className="text-xs text-white/80">
                  ↗
                </span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState(PROJECTS_SECTION.allFilterLabel);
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

  const filterOptions = useMemo(() => {
    const unique = new Set(PROJECTS.flatMap((project) => project.filters));
    return [PROJECTS_SECTION.allFilterLabel, ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === PROJECTS_SECTION.allFilterLabel) {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      ref={sectionRef}
      id={PROJECTS_SECTION.id}
      className={`scroll-mt-24 px-4 py-14 transition-all duration-500 sm:px-6 sm:py-20 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
            {PROJECTS_SECTION.heading}
          </h2>
          <span
            aria-live="polite"
            className="font-mono text-sm font-medium text-[#475569]"
          >
            {String(filteredProjects.length).padStart(2, '0')}
          </span>
        </div>

        <div
          role="group"
          aria-label="Filter projects"
          className="mt-6 flex flex-wrap gap-2.5"
        >
          {filterOptions.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'border-[#0f172a] bg-[#0f172a] text-white shadow-sm'
                    : 'border-white/90 bg-white/80 text-[#0f172a] shadow-[0_4px_16px_rgba(15,23,42,0.06)] backdrop-blur-md hover:bg-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div
          key={activeFilter}
          className="projects-fade-in mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
