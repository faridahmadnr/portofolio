import React, { useEffect } from 'react';
import { Download, ExternalLink, FileText, MapPin, Mail, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const { data, t } = useLanguage();
  const { personal, skills, projects } = data;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const topSkills = skills.flatMap((cat) => cat.skills.slice(0, 2).map((s) => s.name));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.cvModal.ariaLabel}
      className="animate-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative w-full max-w-4xl h-[90dvh] sm:h-[88vh] flex flex-col bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white truncate">
                {t.cvModal.titlePrefix} — {personal.name}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                {personal.role} • {personal.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={personal.cvUrl}
              download={`${personal.name.replace(/\s+/g, '_')}_CV.pdf`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.cvModal.download}</span>
            </a>
            <a
              href={personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors"
              title={t.cvModal.newTabTitle}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.cvModal.newTab}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none transition-colors cursor-pointer"
              aria-label={t.cvModal.closeAria}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick CV Detail Summary */}
        <div className="px-4 py-3 sm:px-6 bg-neutral-50 dark:bg-neutral-900/50 border-b border-neutral-200 dark:border-neutral-800/80 shrink-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
              {personal.email}
            </span>
            <span className="text-neutral-500">
              {t.cvModal.featuredProjects(projects.length)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {topSkills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Embedded PDF Preview */}
        <div className="flex-1 bg-neutral-100 dark:bg-neutral-900 relative min-h-0">
          <iframe
            src={`${personal.cvUrl}#view=FitH`}
            title={`CV ${personal.name}`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
