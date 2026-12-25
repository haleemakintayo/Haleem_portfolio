import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  ArrowUpRight, 
  Bot, 
  TrendingUp, 
  ShoppingBag, 
  GraduationCap, 
  Layers, 
  Briefcase, 
  Calendar, 
  CheckCircle2, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ExternalLink,
  Activity
} from 'lucide-react';
import { PROJECTS } from '../data/PortfolioData';
import { normalizeScreenshots } from '../lib/utils';

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const [selectedScreenshotIdx, setSelectedScreenshotIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const expandBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  const projectIndex = PROJECTS.findIndex(p => p.id === id);
  const project = PROJECTS[projectIndex];

  const screenshots = normalizeScreenshots(
    project?.screenshots,
    project?.imageUrl,
    project?.title
  );

  const nextScreenshot = useCallback(() => {
    if (screenshots.length > 0) {
      setSelectedScreenshotIdx((prev) => (prev + 1) % screenshots.length);
    }
  }, [screenshots.length]);

  const prevScreenshot = useCallback(() => {
    if (screenshots.length > 0) {
      setSelectedScreenshotIdx((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    }
  }, [screenshots.length]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStartRef.current || screenshots.length < 2) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
        if (deltaX < 0) nextScreenshot();
        else prevScreenshot();
      }
    },
    [screenshots.length, nextScreenshot, prevScreenshot]
  );

  useEffect(() => {
    setSelectedScreenshotIdx(0);
    setIsLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLightboxOpen) {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        nextScreenshot();
      } else if (e.key === 'ArrowLeft') {
        prevScreenshot();
      } else if (e.key === 'Tab' && isLightboxOpen && lightboxRef.current) {
        const focusable = Array.from(
          lightboxRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, nextScreenshot, prevScreenshot]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeLightboxBtnRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      expandBtnRef.current?.focus();
    };
  }, [isLightboxOpen]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : PROJECTS[0];

  const getCategoryIcon = (tag?: string) => {
    switch (tag) {
      case "Healthcare AI":
      case "HealthTech":
        return <Activity size={15} className="text-emerald-400" />;
      case "AI & Automation":
        return <Bot size={15} className="text-emerald-400" />;
      case "Fintech":
        return <TrendingUp size={15} className="text-emerald-400" />;
      case "E-Commerce":
        return <ShoppingBag size={15} className="text-emerald-400" />;
      case "EdTech":
        return <GraduationCap size={15} className="text-emerald-400" />;
      case "Fandom & Web":
        return <Sparkles size={15} className="text-emerald-400" />;
      default:
        return <Layers size={15} className="text-emerald-400" />;
    }
  };

  const activeShot = screenshots[selectedScreenshotIdx] || screenshots[0];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-4 py-6 sm:py-10 md:px-8 max-w-5xl mx-auto w-full">
      {/* Back Navigation Bar */}
      <div className="relative z-10 mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#0a0a0c]/80 border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white hover:border-emerald-500/30 transition-colors shadow-md active:scale-95"
        >
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white transition-colors active:scale-95"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>Source Code</span>
            </a>
          )}
          {project.demoVideoUrl && (
            <a
              href={project.demoVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white transition-colors active:scale-95"
            >
              <ExternalLink size={13} />
              <span>Watch demo</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs font-mono shadow-lg shadow-black/40 transition-colors active:scale-95"
            >
              <span>Visit live site</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Main Header Banner Card */}
      <div className="relative z-10 rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 md:p-12 mb-6 sm:mb-10 shadow-2xl overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
            {getCategoryIcon(project.tag)}
            <span>{project.tag || "Engineering"}</span>
          </span>
          {project.status && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-emerald-300 text-xs font-mono">
              {project.status}
            </span>
          )}
          {project.timeline && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-mono">
              <Calendar size={13} className="text-emerald-400" />
              <span>{project.timeline}</span>
            </span>
          )}
          {project.role && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-mono">
              <Briefcase size={13} className="text-emerald-400" />
              <span>{project.role}</span>
            </span>
          )}
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="font-sans text-lg sm:text-xl text-slate-300 font-medium mb-6">
            {project.subtitle}
          </p>
        )}
        <p className="text-sm sm:text-base text-[#8a94a6] leading-relaxed max-w-3xl text-pretty">
          {project.overview || project.description}
        </p>

        {/* Impact & Scope Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mt-6 sm:mt-8">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3.5 sm:p-4 rounded-2xl bg-[#050505] border border-white/[0.08]"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {metric.label}
                </div>
                <div className="font-heading text-lg font-bold text-white mt-1 tabular-nums">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/[0.06]">
          {project.techStack.map(tech => (
            <span
              key={tech}
              className="text-xs font-mono px-3 py-1 rounded-lg bg-[#050505] border border-white/[0.08] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Screenshot Gallery Viewer */}
      {screenshots.length > 0 && activeShot && (
        <div className="relative z-10 mb-6 sm:mb-10 rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-4 sm:p-8 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
            <div className="flex flex-wrap items-baseline gap-2 min-w-0">
              <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2">
                <span>Screenshots</span>
                <span className="text-xs font-mono text-slate-400 font-normal tabular-nums">
                  ({selectedScreenshotIdx + 1} of {screenshots.length})
                </span>
              </h2>
              {screenshots.length > 1 && (
                <span className="sm:hidden text-xs font-mono text-slate-400">
                  Swipe or tap arrows
                </span>
              )}
            </div>
            <button
              ref={expandBtnRef}
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-white border border-white/[0.06] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              title="Expand full screen"
              aria-label="Expand full-screen preview"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          {/* Main Screenshot Stage */}
          <div
            className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#050505] group touch-pan-y select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedScreenshotIdx}
                src={activeShot.src}
                alt={activeShot.alt}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
            </AnimatePresence>

            {/* Desktop side arrows (hidden on mobile so screenshot edges stay unobstructed) */}
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevScreenshot}
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] items-center justify-center rounded-full bg-black/75 hover:bg-black/90 border border-white/15 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-opacity"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={nextScreenshot}
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] items-center justify-center rounded-full bg-black/75 hover:bg-black/90 border border-white/15 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-opacity"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Mobile controls below the image so no screenshot pixels are covered */}
          {screenshots.length > 1 && (
            <div className="flex sm:hidden items-center justify-between gap-2 mt-3">
              <button
                type="button"
                onClick={prevScreenshot}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.1] text-white active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-xs font-mono text-slate-300 tabular-nums">
                {selectedScreenshotIdx + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                onClick={nextScreenshot}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.1] text-white active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* Active Screenshot Caption */}
          {activeShot.caption && (
            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeShot.caption}
            </p>
          )}

          {/* Thumbnails Row */}
          {screenshots.length > 1 && (
            <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
              {screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedScreenshotIdx(idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  aria-current={selectedScreenshotIdx === idx ? 'true' : undefined}
                  className={`relative flex-shrink-0 w-20 sm:w-24 aspect-[16/10] rounded-xl overflow-hidden border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    selectedScreenshotIdx === idx
                      ? "border-emerald-400 ring-2 ring-emerald-400/30 shadow-lg scale-102"
                      : "border-white/[0.08] opacity-60 hover:opacity-100"
                  }`}
                >
                  <img 
                    src={shot.src} 
                    alt={shot.alt} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top" 
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Lightbox Full Screen Modal */}
      <AnimatePresence>
        {isLightboxOpen && activeShot && (
          <motion.div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} full-screen preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setIsLightboxOpen(false)}
          >
            <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-6 flex items-center justify-between gap-4">
              {screenshots.length > 1 ? (
                <span className="text-xs font-mono text-slate-300 bg-white/[0.08] px-3 py-1.5 rounded-full tabular-nums">
                  {selectedScreenshotIdx + 1} / {screenshots.length}
                </span>
              ) : (
                <span />
              )}
              <button
                ref={closeLightboxBtnRef}
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close full-screen preview"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/[0.1] hover:bg-white/[0.2] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <X size={22} />
              </button>
            </div>
            <div
              className="relative max-w-6xl max-h-[82vh] w-full flex flex-col items-center justify-center gap-4 touch-pan-y select-none"
              onClick={e => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                draggable={false}
                className="max-w-full max-h-[70vh] sm:max-h-[76vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
              />
              {activeShot.caption && (
                <p className="text-xs sm:text-sm text-slate-300 text-center max-w-2xl px-2">
                  {activeShot.caption}
                </p>
              )}
              {screenshots.length > 1 && (
                <div className="flex items-center gap-3 mt-1">
                  <button
                    type="button"
                    onClick={prevScreenshot}
                    aria-label="Previous screenshot"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/[0.1] hover:bg-white/[0.2] border border-white/15 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="sm:hidden text-xs font-mono text-slate-400">
                    Swipe to browse
                  </span>
                  <button
                    type="button"
                    onClick={nextScreenshot}
                    aria-label="Next screenshot"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/[0.1] hover:bg-white/[0.2] border border-white/15 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Problem & Approach */}
      {(project.challenge || project.solution) && (
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10">
          {project.challenge && (
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <h2 className="font-heading text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span>The Problem</span>
              </h2>
              <p className="text-sm text-[#8a94a6] leading-relaxed text-pretty">
                {project.challenge}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <h2 className="font-heading text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>How I Built It</span>
              </h2>
              <p className="text-sm text-[#8a94a6] leading-relaxed text-pretty">
                {project.solution}
              </p>
            </div>
          )}
        </div>
      )}

      {/* What I Built Breakdown */}
      {project.features && project.features.length > 0 && (
        <div className="relative z-10 mb-6 sm:mb-10 rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-10 shadow-2xl">
          <h2 className="font-heading text-2xl font-bold text-white mb-5 sm:mb-6">
            What I Built
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {project.features.map((feature, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-[#050505] border border-white/[0.06] hover:border-emerald-500/20 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2 text-white font-semibold text-base font-heading">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                  <h3>{feature.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-[#8a94a6] leading-relaxed pl-6">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Decisions & Outcome */}
      {(project.outcome || (project.tradeoffs && project.tradeoffs.length > 0)) && (
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {project.tradeoffs && project.tradeoffs.length > 0 && (
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <h2 className="font-heading text-xl font-bold text-white mb-4">
                Key Decisions
              </h2>
              <ul className="space-y-3">
                {project.tradeoffs.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#8a94a6] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.outcome && (
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <h2 className="font-heading text-xl font-bold text-white mb-3 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span>Outcome</span>
              </h2>
              <p className="text-sm text-[#8a94a6] leading-relaxed text-pretty">
                {project.outcome}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Next / Previous Project Footer Navigation */}
      <div className="relative z-10 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <Link
          to={`/projects/${nextProject.id}`}
          className="order-1 sm:order-2 group flex items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl bg-[#0a0a0c]/85 border border-emerald-500/25 hover:border-emerald-400/50 transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <div className="min-w-0 sm:text-right sm:ml-auto">
            <span className="text-xs font-mono uppercase text-emerald-400 flex items-center sm:justify-end gap-1">
              Next Project <ChevronRight size={13} />
            </span>
            <span className="font-heading text-base font-bold text-white block mt-1">
              {nextProject.title}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="sm:hidden w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0"
          >
            <ChevronRight size={18} />
          </span>
        </Link>

        <Link
          to={`/projects/${prevProject.id}`}
          className="order-2 sm:order-1 group flex items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl bg-[#0a0a0c]/80 border border-white/[0.08] hover:border-white/[0.18] transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <div className="min-w-0">
            <span className="text-xs font-mono uppercase text-slate-400 flex items-center gap-1 group-hover:text-emerald-400 transition-colors">
              <ChevronLeft size={13} /> Previous Project
            </span>
            <span className="font-heading text-base font-bold text-white block mt-1">
              {prevProject.title}
            </span>
          </div>
        </Link>
      </div>

    </div>
  );
}
