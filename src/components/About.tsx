import React, { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { Reveal, SpotlightCard } from './Motion';
import { useLanguage } from '../context/LanguageContext';

const TERMINAL_COMMAND = 'cat about.txt';

export const About: React.FC = () => {
  const { data, t } = useLanguage();
  const { personal } = data;
  const terminalRef = useRef<HTMLDivElement | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = terminalRef.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedLength(TERMINAL_COMMAND.length);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || typedLength >= TERMINAL_COMMAND.length) return;
    const timer = window.setTimeout(() => {
      setTypedLength((prev) => prev + 1);
    }, 55);
    return () => window.clearTimeout(timer);
  }, [started, typedLength]);

  return (
    <section
      id="about"
      className="py-20 border-t border-neutral-200 dark:border-neutral-900 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-neutral-900 dark:text-white uppercase">
            {t.about.badge}
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            {t.about.title}
          </h3>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div ref={terminalRef} className="mt-12 max-w-3xl mx-auto">
          <SpotlightCard className="rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
              <div className="flex items-center gap-2 min-w-0">
                <Terminal className="w-4 h-4 text-neutral-900 dark:text-white shrink-0" />
                <span className="truncate">
                  farid@dev:~/about$ {TERMINAL_COMMAND.slice(0, typedLength)}
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-3.5 ml-1 align-middle bg-neutral-900 dark:bg-white animate-cursor-blink"
                  />
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              </div>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-base sm:text-lg">
              {personal.about}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800/80 text-sm">
              <div className="p-3 sm:p-0 rounded-lg sm:rounded-none bg-neutral-100 dark:bg-neutral-900/50 sm:bg-transparent sm:dark:bg-transparent">
                <span className="text-neutral-500 block text-xs">{t.about.roleLabel}</span>
                <span className="text-neutral-800 dark:text-neutral-200 font-medium">{personal.role}</span>
              </div>
              <div className="p-3 sm:p-0 rounded-lg sm:rounded-none bg-neutral-100 dark:bg-neutral-900/50 sm:bg-transparent sm:dark:bg-transparent">
                <span className="text-neutral-500 block text-xs">{t.about.locationLabel}</span>
                <span className="text-neutral-800 dark:text-neutral-200 font-medium">{personal.location}</span>
              </div>
              <div className="p-3 sm:p-0 rounded-lg sm:rounded-none bg-neutral-100 dark:bg-neutral-900/50 sm:bg-transparent sm:dark:bg-transparent">
                <span className="text-neutral-500 block text-xs">{t.about.focusLabel}</span>
                <span className="text-neutral-800 dark:text-neutral-200 font-medium">{t.about.focusValue}</span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </Reveal>
    </section>
  );
};
