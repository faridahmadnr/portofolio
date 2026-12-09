import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  FolderGit2,
  X,
  Users,
  CheckCircle2,
  Key,
  FileText,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Layers,
  Terminal,
  Play,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { Reveal, SpotlightCard } from './Motion';
import { useLanguage } from '../context/LanguageContext';

export const Projects: React.FC = () => {
  const { data, t } = useLanguage();
  const { projects } = data;

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [demoProjectId, setDemoProjectId] = useState<string | null>(null);
  const [videoProjectId, setVideoProjectId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? null;
  const demoProject = projects.find((p) => p.id === demoProjectId) ?? null;
  const videoProject = projects.find((p) => p.id === videoProjectId) ?? null;

  const INITIAL_COUNT = 4;
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;
  const remainingCount = projects.length - INITIAL_COUNT;

  // Close modal on ESC key (prioritize top-most modal)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (videoProjectId) {
          setVideoProjectId(null);
        } else if (demoProjectId) {
          setDemoProjectId(null);
        } else {
          setSelectedProjectId(null);
        }
      }
    };

    if (selectedProjectId || demoProjectId || videoProjectId) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProjectId, demoProjectId, videoProjectId]);

  return (
    <section id="projects" className="py-20 border-t border-neutral-200 dark:border-neutral-900 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-neutral-900 dark:text-white uppercase">
            {t.projects.badge}
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            {t.projects.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {t.projects.subtitle}
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((project, idx) => (
          <Reveal key={project.id} delay={(idx % 4) * 90} className="h-full">
            <SpotlightCard
              onClick={() => setSelectedProjectId(project.id)}
              className="group h-full flex flex-col rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-neutral-200/60 dark:hover:shadow-neutral-950/50"
            >
              <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800/80">
                {project.imageUrl && !failedImages[project.id] ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200/70 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900/80 text-neutral-500 dark:text-neutral-400 px-6 text-center">
                    <div className="p-3 rounded-xl bg-white/80 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 shadow-sm">
                      <Terminal className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-200">
                        {project.id === 'pad1-web-tracker' ? 'event-tracker.js' : project.title}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-500">
                        {project.subtitle || 'System Architecture'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-6 pt-5 space-y-4 flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white group-hover:bg-neutral-200 dark:group-hover:bg-neutral-800 transition-colors">
                      <FolderGit2 className="w-5 h-5 text-neutral-900 dark:text-white" />
                    </div>
                    {project.role && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
                        {project.role}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 sm:gap-2 text-neutral-500 dark:text-neutral-400" onClick={(e) => e.stopPropagation()}>
                    {project.videoUrl && (
                      <button
                        type="button"
                        onClick={() => setVideoProjectId(project.id)}
                        className="p-2 -m-1 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                        aria-label={t.projects.watchVideo}
                        title={t.projects.watchVideo}
                      >
                        <Play className="w-4 h-4" />
                      </button>
                    )}
                    {project.deckUrl && project.deckUrl !== '#' && (
                      <a
                        href={project.deckUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 -m-1 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-900 transition-colors"
                        aria-label="Slide Deck"
                        title="Slide Deck"
                      >
                        <FileText className="w-4 h-4" />
                      </a>
                    )}
                    {project.githubRepos &&
                      project.githubRepos.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors"
                          aria-label={repo.label}
                          title={repo.label}
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>{repo.shortLabel || repo.label}</span>
                        </a>
                      ))}
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 -m-1 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-900 transition-colors"
                        aria-label="GitHub Repository"
                        title="GitHub"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      project.embedInModal ? (
                        <button
                          type="button"
                          onClick={() => setDemoProjectId(project.id)}
                          className="p-2 -m-1 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                          aria-label={t.projects.openDemoPopupAria}
                          title={t.projects.openDemoAria}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      ) : (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 -m-1 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-900 transition-colors"
                          aria-label="Live Demo"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )
                    )}
                  </div>
                </div>

                <div>
                  {project.subtitle && (
                    <p className="text-xs font-mono text-neutral-500 mb-1">
                      {project.subtitle}
                    </p>
                  )}
                  <h4 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 mx-6 mb-6 pt-4 border-t border-neutral-200 dark:border-neutral-900 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-neutral-500 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">
                  <span>{project.teamSize || t.projects.detailFallback}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-neutral-900 dark:text-white group-hover:translate-x-1 transition-transform">
                    {t.projects.viewDetail} <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Show More / Show Less Toggle Button */}
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-neutral-200/80 dark:hover:bg-neutral-800/80 transition-all text-xs font-mono font-medium shadow-sm dark:shadow-lg dark:shadow-black/40 cursor-pointer"
          >
            {showAll ? (
              <>
                <span>{t.projects.showLess}</span>
                <ChevronUp className="w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:-translate-y-0.5 transition-transform" />
              </>
            ) : (
              <>
                <span>{t.projects.viewAll(remainingCount)}</span>
                <ChevronDown className="w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-y-0.5 transition-transform" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="animate-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="animate-modal-panel relative w-full max-w-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
              <div className="space-y-1.5">
                {selectedProject.subtitle && (
                  <span className="inline-block px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                    {selectedProject.subtitle}
                  </span>
                )}
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProjectId(null)}
                className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none transition-colors"
                aria-label={t.projects.closeModalAria}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.imageUrl && !failedImages[selectedProject.id] && (
              <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 aspect-video">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [selectedProject.id]: true }))
                  }
                />
              </div>
            )}

            {/* Meta Tags: Role & Team */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800/80 text-sm">
              <div className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300">
                <Layers className="w-4 h-4 text-neutral-900 dark:text-white shrink-0" />
                <div>
                  <span className="block text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
                    {t.projects.roleLabel}
                  </span>
                  <span className="font-medium text-neutral-900 dark:text-white">
                    {selectedProject.role || t.projects.contributorFallback}
                  </span>
                </div>
              </div>

              {selectedProject.teamSize && (
                <div className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300 border-t sm:border-t-0 sm:border-l border-neutral-200 dark:border-neutral-800 pt-2 sm:pt-0 sm:pl-3">
                  <Users className="w-4 h-4 text-neutral-900 dark:text-white shrink-0" />
                  <div>
                    <span className="block text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
                      {t.projects.teamLabel}
                    </span>
                    <span className="font-medium text-neutral-900 dark:text-white">{selectedProject.teamSize}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Long Description */}
            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                {t.projects.summaryLabel}
              </h5>
              <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed">
                {selectedProject.longDescription || selectedProject.description}
              </p>
            </div>

            {/* Key Contributions */}
            {selectedProject.keyContributions && selectedProject.keyContributions.length > 0 && (
              <div className="space-y-3">
                <h5 className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  {t.projects.contributionsLabel}
                </h5>
                <ul className="space-y-2.5">
                  {selectedProject.keyContributions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Demo Credentials Box */}
            {selectedProject.demoCredentials && selectedProject.demoCredentials.length > 0 && (
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                  <Key className="w-4 h-4 text-neutral-900 dark:text-white" />
                  <span>{t.projects.demoTitle}</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  {t.projects.demoSubtitle}
                </p>
                <div className="grid grid-cols-1 gap-2 pt-1">
                  {selectedProject.demoCredentials.map((cred, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 text-xs gap-1 sm:gap-4"
                    >
                      <span className="font-semibold text-neutral-900 dark:text-white">{cred.role}</span>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-neutral-600 dark:text-neutral-400">
                        <span>Email: <span className="text-neutral-900 dark:text-neutral-200">{cred.email}</span></span>
                        <span>Pass: <span className="text-neutral-900 dark:text-neutral-200">{cred.pass}</span></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                {t.projects.techLabel}
              </h5>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center gap-3">
              {selectedProject.liveUrl && (
                selectedProject.embedInModal ? (
                  <button
                    type="button"
                    onClick={() => setDemoProjectId(selectedProject.id)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold text-sm hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors w-full sm:w-auto cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t.projects.openLiveDemo}
                  </button>
                ) : (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold text-sm hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors w-full sm:w-auto"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t.projects.openLiveDemo}
                  </a>
                )
              )}
              {selectedProject.videoUrl && (
                <button
                  type="button"
                  onClick={() => setVideoProjectId(selectedProject.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white font-semibold text-sm hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors w-full sm:w-auto cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  {t.projects.watchVideo}
                </button>
              )}
              {selectedProject.deckUrl && selectedProject.deckUrl !== '#' && (
                <a
                  href={selectedProject.deckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white font-semibold text-sm hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors w-full sm:w-auto"
                >
                  <FileText className="w-4 h-4" />
                  {t.projects.viewDeck}
                </a>
              )}
              {selectedProject.githubRepos &&
                selectedProject.githubRepos.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-700 text-sm font-medium transition-colors w-full sm:w-auto"
                  >
                    <GithubIcon className="w-4 h-4" />
                    {repo.label}
                  </a>
                ))}
              {selectedProject.githubUrl && selectedProject.githubUrl !== '#' && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-sm transition-colors w-full sm:w-auto"
                >
                  <GithubIcon className="w-4 h-4" />
                  {t.projects.viewRepo}
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Embedded Live Demo Modal */}
      {demoProject && demoProject.liveUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live Demo ${demoProject.title}`}
          className="animate-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setDemoProjectId(null)}
        >
          <div
            className="animate-modal-panel relative w-full max-w-5xl h-[88dvh] sm:h-[85vh] flex flex-col bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-5 sm:py-3.5 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shrink-0">
              <div className="min-w-0">
                {demoProject.subtitle && (
                  <p className="text-[10px] sm:text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
                    {demoProject.subtitle}
                  </p>
                )}
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white truncate">
                  {demoProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <a
                  href={demoProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors"
                  title={t.projects.openNewTabTitle}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.projects.openNewTab}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDemoProjectId(null)}
                  className="p-1.5 sm:p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none transition-colors cursor-pointer"
                  aria-label={t.projects.closeDemoAria}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <iframe
              src={demoProject.liveUrl}
              title={demoProject.title}
              className="w-full flex-1 border-0 bg-black"
              allow="autoplay; fullscreen"
            />
          </div>
        </div>
      )}

      {/* Embedded Video Demo Modal */}
      {videoProject && videoProject.videoUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.projects.watchVideo}: ${videoProject.title}`}
          className="animate-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setVideoProjectId(null)}
        >
          <div
            className="animate-modal-panel relative w-full max-w-4xl flex flex-col bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-5 sm:py-3.5 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shrink-0">
              <div className="min-w-0">
                {videoProject.subtitle && (
                  <p className="text-[10px] sm:text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
                    {videoProject.subtitle}
                  </p>
                )}
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white truncate">
                  {videoProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <a
                  href={videoProject.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors"
                  title={t.projects.openNewTabTitle}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.projects.openNewTab}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setVideoProjectId(null)}
                  className="p-1.5 sm:p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none transition-colors cursor-pointer"
                  aria-label={t.projects.closeVideoAria}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="bg-black flex items-center justify-center">
              <video
                key={videoProject.videoUrl}
                src={videoProject.videoUrl}
                poster={videoProject.imageUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full max-h-[78dvh] aspect-video object-contain bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
