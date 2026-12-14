import { useEffect, useMemo, useRef, useState } from 'react';
import { CONTACT, CONTACT_SECTION } from '../data/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);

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

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const visibleSocials = useMemo(
    () => CONTACT.socials.filter((social) => Boolean(social.url?.trim())),
    []
  );

  async function handleCopyEmail() {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

  return (
    <section
      ref={sectionRef}
      id={CONTACT_SECTION.id}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      className={`scroll-mt-24 px-4 pt-14 pb-10 transition-all duration-700 sm:px-6 sm:pt-20 sm:pb-12 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/85 bg-[#fafaf9]/90 p-6 text-[#0f172a] shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-12">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#475569]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#F598F2]"
          />
          <span>{CONTACT_SECTION.label}</span>
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
          {CONTACT_SECTION.heading}
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
          {CONTACT_SECTION.subtitle}
        </p>

        <div className="mt-8 flex flex-col gap-4 min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex min-h-[44px] items-center break-all text-[clamp(1.05rem,4.5vw,1.65rem)] font-bold tracking-tight text-[#0f172a] transition-colors hover:text-[#334155]"
            >
              {CONTACT.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-150 ${
                copied
                  ? 'border-[#F598F2] bg-[#F598F2]/20 text-[#0f172a]'
                  : 'border-[#0f172a]/12 bg-white text-[#0f172a] shadow-sm hover:border-[#F598F2] hover:bg-white'
              }`}
            >
              <span>
                {copied ? CONTACT_SECTION.copiedLabel : CONTACT_SECTION.copyLabel}
              </span>
            </button>
          </div>

          <a
            href={CONTACT.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-full bg-[#0f172a] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F598F2] hover:text-[#0f172a]"
          >
            <span>{CONTACT_SECTION.resumeButtonLabel}</span>
            <span aria-hidden="true" className="text-xs">
              ↗
            </span>
          </a>
        </div>

        {visibleSocials.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-6">
            {visibleSocials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline-slide inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#1e293b] transition-colors hover:text-[#0f172a]"
              >
                <span>{social.label}</span>
                <span aria-hidden="true" className="text-xs text-[#475569]">
                  ↗
                </span>
              </a>
            ))}
          </div>
        )}

        <footer className="mt-10 flex flex-col gap-2 border-t border-[#0f172a]/10 pt-6 font-mono text-xs text-[#475569] min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
          <p>{CONTACT_SECTION.footerLeft}</p>
          <p>{CONTACT_SECTION.footerRight}</p>
        </footer>
      </div>
    </section>
  );
}
