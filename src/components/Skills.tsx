import React, { useState, useEffect, useRef } from 'react';
import { Reveal, SpotlightCard } from './Motion';
import { TechIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export const Skills: React.FC = () => {
  const { data, t } = useLanguage();
  const { skills } = data;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const marqueeTech = [
    'FastAPI',
    'React.js',
    'Python',
    'PostgreSQL',
    'Supabase',
    'Docker',
    'TypeScript',
    'Next.js',
    'Tailwind CSS',
    'Linux VPS',
    'IoT Telemetry',
    'Laravel',
    'Git / GitHub',
    'Figma',
    'REST APIs',
  ];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 border-t border-neutral-200 dark:border-neutral-900 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <Reveal>
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-neutral-900 dark:text-white uppercase">
            {t.skills.badge}
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            {t.skills.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {t.skills.subtitle}
          </p>
        </div>
      </Reveal>

      {/* Infinite Horizontal Running Marquee */}
      <Reveal delay={80}>
        <div className="relative mt-10 overflow-hidden py-3 before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-16 before:bg-gradient-to-r before:from-background before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-16 after:bg-gradient-to-l after:from-background after:to-transparent">
          <div className="animate-marquee flex items-center gap-3">
            {[...marqueeTech, ...marqueeTech].map((tech, idx) => (
              <div
                key={idx}
                aria-hidden={idx >= marqueeTech.length}
                className="group/pill flex items-center gap-2.5 px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-mono whitespace-nowrap hover:border-neutral-400 dark:hover:border-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-all cursor-default"
              >
                <TechIcon
                  name={tech}
                  className="w-4 h-4 shrink-0 text-neutral-600 dark:text-neutral-400 group-hover/pill:text-neutral-950 dark:group-hover/pill:text-white transition-colors"
                />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Categorized Skills Grid with Animated Fill */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((category, idx) => (
          <Reveal key={category.category} delay={idx * 100} className="h-full">
            <SpotlightCard className="h-full rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 p-6 space-y-6 hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1 transition-all duration-300 shadow-sm dark:shadow-lg dark:shadow-black/40">
              <h4 className="text-base font-semibold text-neutral-900 dark:text-white border-b border-neutral-200 dark:border-neutral-800/80 pb-3 flex items-center justify-between">
                <span>{category.category}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 group-hover:bg-neutral-900 dark:group-hover:bg-white transition-colors"></span>
              </h4>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-neutral-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-neutral-900 dark:bg-white rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
