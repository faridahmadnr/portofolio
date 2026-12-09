import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { data, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-900 py-8 bg-neutral-50/80 dark:bg-neutral-950/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 text-center sm:text-left">
        <p>
          © {currentYear} {data.personal.name}. {t.footer.rights}
        </p>
        <p className="flex items-center justify-center sm:justify-start gap-1.5">
          {t.footer.builtWith}
        </p>
      </div>
    </footer>
  );
};
