import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Users,
  X,
} from 'lucide-react';
import { Reveal, SpotlightCard } from './Motion';
import { useLanguage } from '../context/LanguageContext';

export const Experience: React.FC = () => {
  const { data, t } = useLanguage();
  const { education, experiences, certifications } = data;
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  const selectedCert = certifications.find((c) => c.id === selectedCertId) ?? null;
  const previewSrc = selectedCert
    ? selectedCert.embedUrl || (selectedCert.fileUrl ? `${selectedCert.fileUrl}#view=FitH` : null)
    : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCertId) {
        setSelectedCertId(null);
      }
    };

    if (selectedCertId) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCertId]);

  return (
    <section
      id="experience"
      className="py-20 border-t border-neutral-200 dark:border-neutral-900 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-neutral-900 dark:text-white uppercase">
            {t.experience.badge}
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            {t.experience.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {t.experience.subtitle}
          </p>
        </div>
      </Reveal>

      <div className="mt-12 max-w-3xl mx-auto space-y-12">
        {/* 1. Education */}
        <div className="space-y-4">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <GraduationCap className="w-4 h-4 text-neutral-900 dark:text-white" />
              <span>{t.experience.educationHeading}</span>
            </div>
          </Reveal>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <SpotlightCard
                  href={edu.href}
                  className={`flex gap-4 p-6 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 transition-all duration-300 ${
                    edu.href
                      ? 'hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-0.5'
                      : 'hover:border-neutral-300 dark:hover:border-neutral-700'
                  }`}
                >
                  <div className="mt-1 p-2 h-fit rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                      <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                        {edu.institution}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        {edu.gpa && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                            {edu.gpa}
                          </span>
                        )}
                        <span className="text-xs font-mono text-neutral-500">
                          {edu.period}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {edu.description}
                    </p>
                    {edu.highlights && edu.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {edu.highlights.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 2. Organizations & Leadership */}
        <div className="space-y-4">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <Users className="w-4 h-4 text-neutral-900 dark:text-white" />
              <span>{t.experience.orgHeading}</span>
            </div>
          </Reveal>

          <div className="space-y-4">
            {experiences.map((exp, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <SpotlightCard
                  href={exp.href}
                  className={`flex gap-4 p-6 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 transition-all duration-300 ${
                    exp.href
                      ? 'hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-0.5'
                      : 'hover:border-neutral-300 dark:hover:border-neutral-700'
                  }`}
                >
                  <div className="mt-1 p-2 h-fit rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h4 className="text-base font-semibold text-neutral-900 dark:text-white flex items-center gap-1.5">
                        <span>{exp.role}</span>
                        {exp.href && (
                          <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors shrink-0" />
                        )}
                      </h4>
                      <span className="text-xs font-mono text-neutral-500">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {exp.company}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 pt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 3. Licenses & Certifications */}
        {certifications.length > 0 && (
          <div className="space-y-4">
            <Reveal>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                <Award className="w-4 h-4 text-neutral-900 dark:text-white" />
                <span>{t.experience.certHeading}</span>
              </div>
            </Reveal>

            <div className="space-y-4">
              {certifications.map((cert, idx) => {
                const hasPreview = Boolean(cert.embedUrl || cert.fileUrl);
                return (
                <Reveal key={cert.id} delay={idx * 90}>
                  <SpotlightCard
                    onClick={() => hasPreview && setSelectedCertId(cert.id)}
                    className={`flex gap-4 p-6 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 transition-all duration-300 ${
                      hasPreview
                        ? 'hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-0.5 cursor-pointer'
                        : 'hover:border-neutral-300 dark:hover:border-neutral-700'
                    }`}
                  >
                    <div className="mt-1 p-2 h-fit rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="space-y-2.5 flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                            {cert.title}
                          </h4>
                          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                            {cert.issuer}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-mono text-neutral-500">
                            {cert.date}
                            {cert.duration ? ` • ${cert.duration}` : ''}
                          </span>
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                              aria-label={t.experience.verifyCredential}
                              title={t.experience.verifyCredential}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>

                      {cert.skills && cert.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded text-[11px] font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-200/80 dark:border-neutral-900 text-xs">
                        {cert.credentialId ? (
                          <span className="font-mono text-neutral-500 truncate">
                            {t.experience.credentialIdLabel}: {cert.credentialId}
                          </span>
                        ) : (
                          <span />
                        )}
                        {hasPreview && (
                          <span className="inline-flex items-center gap-1 font-medium text-neutral-900 dark:text-white group-hover:translate-x-0.5 transition-transform">
                            <FileText className="w-3.5 h-3.5" />
                            <span>{t.experience.viewCertificate}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && previewSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          className="animate-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedCertId(null)}
        >
          <div
            className="animate-modal-panel relative w-full max-w-4xl h-[88dvh] sm:h-[85vh] flex flex-col bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white truncate">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                    {selectedCert.issuer}
                    {selectedCert.date ? ` • ${selectedCert.date}` : ''}
                    {selectedCert.credentialId ? ` • ID: ${selectedCert.credentialId}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.experience.verifyCredential}</span>
                  </a>
                )}
                {selectedCert.fileUrl && (
                  <a
                    href={selectedCert.fileUrl}
                    download={`${selectedCert.id}.pdf`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors"
                    title={t.experience.downloadCert}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.experience.downloadCert}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCertId(null)}
                  className="p-1.5 sm:p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none transition-colors cursor-pointer"
                  aria-label={t.experience.closeCertAria}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <iframe
              src={previewSrc}
              title={selectedCert.title}
              allowFullScreen
              className="w-full flex-1 border-0 bg-white dark:bg-neutral-900"
            />
          </div>
        </div>
      )}
    </section>
  );
};
