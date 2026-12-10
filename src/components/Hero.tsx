import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, FileText, GraduationCap, Mail, RefreshCw } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenCv: () => void;
}

const FLIP_LOCK_MS = 600;
const CORE_STACK = ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Supabase', 'PostgreSQL'];

export const Hero: React.FC<HeroProps> = ({ onOpenCv }) => {
  const { data, t } = useLanguage();
  const { personal, socialLinks } = data;
  const [imageError, setImageError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const isFlippedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  isFlippedRef.current = isFlipped;

  const roles = t.hero.roles;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [roles.length]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const triggerFlip = (nextFlipped: boolean) => {
      isFlippedRef.current = nextFlipped;
      setIsFlipped(nextFlipped);
      isAnimatingRef.current = true;
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => {
        isAnimatingRef.current = false;
      }, FLIP_LOCK_MS);
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;

      const atTop = window.scrollY <= 4;
      if (!atTop) return;

      if (isAnimatingRef.current) {
        e.preventDefault();
        return;
      }

      if (e.deltaY > 0 && !isFlippedRef.current) {
        e.preventDefault();
        triggerFlip(true);
      } else if (e.deltaY < 0 && isFlippedRef.current) {
        e.preventDefault();
        triggerFlip(false);
      }
    };

    const handleScroll = () => {
      if (window.innerWidth < 768) return;
      if (window.scrollY > 40 && !isFlippedRef.current && !isAnimatingRef.current) {
        isFlippedRef.current = true;
        setIsFlipped(true);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  const handleCardFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <section id="hero" className="relative py-20 md:py-28 overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid" />
      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div
              className="animate-hero-in inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
              style={{ animationDelay: '0ms' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/75 dark:bg-white/75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-white" />
              </span>
              {t.hero.available}
            </div>

            <h1
              className="animate-hero-in text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-tight"
              style={{ animationDelay: '90ms' }}
            >
              {t.hero.greeting}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-400">
                {personal.name}
              </span>
            </h1>

            <div className="animate-hero-in" style={{ animationDelay: '180ms' }}>
              <p className="text-lg sm:text-2xl font-medium text-neutral-700 dark:text-neutral-300 min-h-[1.75rem] sm:min-h-[2rem]">
                <span key={roleIndex} className="inline-block animate-role-slide">
                  {roles[roleIndex]}
                </span>
              </p>
            </div>

            <p
              className="animate-hero-in text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto md:mx-0 leading-relaxed"
              style={{ animationDelay: '270ms' }}
            >
              {personal.headline}
            </p>

            <div
              className="animate-hero-in flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center md:justify-start gap-3 sm:gap-4 pt-4"
              style={{ animationDelay: '360ms' }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold text-sm hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors shadow-sm w-full sm:w-auto"
              >
                {t.hero.viewWork}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-semibold text-sm hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors w-full sm:w-auto"
              >
                <Mail className="w-4 h-4" />
                {t.hero.contactMe}
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-sm transition-colors w-full sm:w-auto cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                {t.hero.cv}
              </button>
            </div>

            <div
              className="animate-hero-in flex items-center justify-center md:justify-start gap-5 pt-6 text-neutral-500"
              style={{ animationDelay: '450ms' }}
            >
              {socialLinks.find((s) => s.platform === 'GitHub') && (
                <a
                  href={socialLinks.find((s) => s.platform === 'GitHub')?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 dark:hover:text-white hover:-translate-y-0.5 transition-all"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
              )}
              {socialLinks.find((s) => s.platform === 'LinkedIn') && (
                <a
                  href={socialLinks.find((s) => s.platform === 'LinkedIn')?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 dark:hover:text-white hover:-translate-y-0.5 transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              )}
              {socialLinks.find((s) => s.platform === 'Instagram') && (
                <a
                  href={socialLinks.find((s) => s.platform === 'Instagram')?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 dark:hover:text-white hover:-translate-y-0.5 transition-all"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                className="hover:text-neutral-900 dark:hover:text-white hover:-translate-y-0.5 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Vertical Rectangular Portrait Card (3:4) with 3D Scroll/Click Flip */}
          <div
            className="animate-hero-in relative w-56 sm:w-60 md:w-64 lg:w-[17rem] select-none group perspective-1200"
            style={{ animationDelay: '180ms' }}
          >
            {/* Ambient Outer Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-b from-neutral-300/45 via-neutral-200/15 to-transparent dark:from-white/[0.12] dark:via-white/[0.04] dark:to-transparent blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            />

            <div
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={t.hero.cardBack.flipAria}
              onClick={handleCardFlip}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardFlip();
                }
              }}
              style={{ transform: `rotateY(${isFlipped ? 180 : 0}deg)` }}
              className="relative w-full aspect-[3/4] preserve-3d cursor-pointer transition-transform duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white rounded-2xl"
            >
              {/* FRONT FACE */}
              <div className="absolute inset-0 backface-hidden">
                {/* Rectangular 3:4 Card Border & Portrait */}
                <div className="relative w-full h-full rounded-2xl bg-gradient-to-b from-neutral-100/95 via-neutral-50 to-neutral-200/75 dark:from-neutral-900/95 dark:via-neutral-900/70 dark:to-neutral-950 border border-neutral-200/90 dark:border-neutral-800 group-hover:border-neutral-400 dark:group-hover:border-neutral-700 shadow-xl dark:shadow-2xl dark:shadow-black/60 overflow-hidden transition-colors duration-300">
                  {/* Subtle Internal Grid & Studio Backlight behind head */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid opacity-60" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-6 h-40 rounded-full bg-white/70 dark:bg-white/[0.12] blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-neutral-400/50 dark:via-white/25 to-transparent"
                  />

                  {personal.avatarUrl && !imageError ? (
                    <>
                      <img
                        src={personal.avatarUrl}
                        alt={personal.name}
                        onError={() => setImageError(true)}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[118%] max-w-none h-auto object-contain origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.035] drop-shadow-[0_14px_22px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_10px_24px_rgba(255,255,255,0.08)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-neutral-200/40 dark:from-neutral-950/65 to-transparent"
                      />
                    </>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
                      <div className="w-20 h-20 mx-auto rounded-full bg-neutral-200 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 flex items-center justify-center text-3xl font-bold text-neutral-900 dark:text-white">
                        FA
                      </div>
                      <p className="font-semibold text-neutral-900 dark:text-white text-sm pt-2">{personal.name}</p>
                      <p className="text-xs text-neutral-500">{personal.location}</p>
                    </div>
                  )}
                </div>

                {/* Top Badge: GPA / IPK 3.66 */}
                <div className="absolute -right-3 sm:-right-5 top-5 sm:top-6 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-neutral-200/90 dark:border-neutral-700/80 shadow-lg text-xs font-mono font-semibold text-neutral-900 dark:text-white transition-transform duration-500 group-hover:-translate-y-1">
                  <Award className="w-3.5 h-3.5 text-neutral-900 dark:text-white shrink-0" />
                  <span>{t.hero.gpaBadge}</span>
                </div>

                {/* Bottom Badge: Program & University */}
                <div className="absolute -left-3 sm:-left-5 bottom-5 sm:bottom-6 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-neutral-200/90 dark:border-neutral-700/80 shadow-lg text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-transform duration-500 group-hover:-translate-y-1">
                  <GraduationCap className="w-3.5 h-3.5 text-neutral-900 dark:text-white shrink-0" />
                  <span>{t.hero.eduBadge}</span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="absolute inset-0 backface-hidden rounded-2xl bg-white/95 dark:bg-neutral-950/95 border border-neutral-200 dark:border-neutral-800 shadow-xl dark:shadow-2xl dark:shadow-black/60 p-4 sm:p-5 flex flex-col justify-between overflow-hidden"
                style={{ transform: 'rotateY(180deg)' }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid opacity-40" />

                <div className="relative z-10 space-y-3 text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{t.hero.cardBack.status}</span>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      {t.hero.cardBack.focusLabel}
                    </p>
                    <p className="text-xs sm:text-[13px] font-semibold text-neutral-900 dark:text-white mt-0.5">
                      {t.hero.cardBack.focusValue}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-1.5">
                      {t.hero.cardBack.stackLabel}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {CORE_STACK.map((item) => (
                        <span
                          key={item}
                          className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      {t.hero.cardBack.baseLabel}
                    </p>
                    <p className="text-xs text-neutral-700 dark:text-neutral-300 mt-0.5">
                      {t.hero.cardBack.baseValue}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-2.5 border-t border-neutral-200/80 dark:border-neutral-800/80 space-y-2 text-left">
                  <p className="text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {t.hero.cardBack.beyondText}
                  </p>
                  <div className="flex items-center justify-end gap-1 text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                    <RefreshCw className="w-3 h-3" />
                    <span>{t.hero.cardBack.flipHint}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
