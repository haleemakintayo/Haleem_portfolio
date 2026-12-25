import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  Bot, 
  ExternalLink, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  ShoppingBag, 
  GraduationCap,
  LayoutGrid,
  Layers3,
  Activity
} from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/PortfolioData';
import type { ProjectItem } from '../types';
import ProjectsShowcase from '../components/ProjectsShowcase';

const CATEGORIES = ["All", "Healthcare AI", "HealthTech", "AI & Automation", "E-Commerce", "Commercial", "EdTech", "Fandom & Web", "Fintech"] as const;

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"3d" | "grid">("grid");

  const filteredProjects = selectedCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((project) => project.tag === selectedCategory);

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

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-4 py-8 sm:py-12 md:px-8 max-w-7xl mx-auto w-full">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10 relative z-10">
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 sm:mb-4">
          Selected Works
        </h1>
        <p className="font-sans text-[#8a94a6] text-sm sm:text-base leading-relaxed">
          Production backends, client web apps, and AI agents with architecture notes, trade-offs, and outcomes.
        </p>

        {/* Filter controls & View Switcher */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 mt-6 sm:mt-8">
          {/* Category filter pills: horizontal snap-scroll rail on mobile */}
          <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0 w-[calc(100%+2rem)] sm:w-auto">
            <div className="flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap sm:justify-center no-scrollbar snap-x snap-mandatory py-1 pr-6 sm:pr-0">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                const count = category === "All" 
                  ? PROJECTS.length 
                  : PROJECTS.filter(p => p.tag === category).length;

                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 snap-start min-h-[44px] px-3.5 py-2 rounded-full text-xs font-mono transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isSelected
                        ? "bg-emerald-500 text-black font-semibold shadow-md shadow-black/40"
                        : "bg-[#0a0a0c]/80 text-[#8a94a6] hover:text-white border border-white/[0.08] hover:border-white/[0.2]"
                    }`}
                  >
                    <span>{category}</span>
                    <span className={`text-xs px-1.5 py-0.2 rounded-full tabular-nums ${
                      isSelected ? "bg-black/20 text-black" : "bg-white/[0.06] text-slate-400"
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="sm:hidden pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#050505] to-transparent"
            />
          </div>

          {/* View mode toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#0a0a0c]/90 border border-white/[0.08] text-xs font-mono sm:ml-2">
            <button
              onClick={() => setViewMode("3d")}
              className={`flex items-center gap-1.5 min-h-[44px] px-3.5 py-1 rounded-full transition-colors ${
                viewMode === "3d"
                  ? "bg-white/[0.1] text-white font-medium border border-white/[0.1]"
                  : "text-[#8a94a6] hover:text-white"
              }`}
              aria-label="3D Cover Flow View"
            >
              <Layers3 size={13} className={viewMode === "3d" ? "text-emerald-400" : ""} />
              <span>3D Deck</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 min-h-[44px] px-3.5 py-1 rounded-full transition-colors ${
                viewMode === "grid"
                  ? "bg-white/[0.1] text-white font-medium border border-white/[0.1]"
                  : "text-[#8a94a6] hover:text-white"
              }`}
              aria-label="Grid View"
            >
              <LayoutGrid size={13} className={viewMode === "grid" ? "text-emerald-400" : ""} />
              <span>Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 my-6">
        {viewMode === "3d" ? (
          /* 3D Cover Flow Showcase View */
          <motion.div
            key="3d-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectsShowcase projects={filteredProjects} />
          </motion.div>
        ) : (
          /* Classic Grid View */
          <motion.div 
            key="grid-view"
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project: ProjectItem) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between rounded-3xl bg-[#0a0a0c]/80 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-7 hover:border-emerald-500/30 transition-colors shadow-xl group"
                >
                  <div>
                    {/* Header tag, status & links */}
                    <div className="flex items-start justify-between gap-2.5 mb-3.5 sm:mb-4">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                        <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
                          {getCategoryIcon(project.tag)}
                          <span>{project.tag || "Full-Stack"}</span>
                        </div>
                        {project.status && (
                          <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-mono">
                            {project.status}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
                            aria-label="View source code on GitHub"
                          >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-colors"
                            aria-label="Visit live website"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Optional Screenshot Preview for Grid View */}
                    {project.imageUrl && (
                      <Link
                        to={`/projects/${project.id}`}
                        className="block mb-4 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#050505] aspect-[16/9] relative group-hover:border-white/20 transition-colors"
                      >
                        <img 
                          src={project.imageUrl} 
                          alt={project.title} 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      </Link>
                    )}

                    {/* Project title, subtitle & lead metric */}
                    <Link to={`/projects/${project.id}`} className="block">
                      <h2 className="font-heading text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {project.title}
                      </h2>
                    </Link>
                    {(project.subtitle || project.metrics?.[0]) && (
                      <p className="font-mono text-xs text-slate-400 mt-1 mb-3">
                        {project.subtitle}
                        {project.subtitle && project.metrics?.[0] ? ' · ' : ''}
                        {project.metrics?.[0] ? `${project.metrics[0].label}: ${project.metrics[0].value}` : ''}
                      </p>
                    )}

                    {/* Project description */}
                    <p className="text-sm text-[#8a94a6] leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Key engineering points */}
                    {project.points && project.points.length > 0 && (
                      <ul className="space-y-2 mb-6">
                        {project.points.map((point, index) => (
                          <li key={index} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Bottom: Tech Stack & Action buttons */}
                  <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="sm:hidden text-xs font-mono px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-400">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                      {project.techStack.slice(4).map((tech) => (
                        <span
                          key={tech}
                          className="hidden sm:inline-flex text-xs font-mono px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto shrink-0">
                      <Link
                        to={`/projects/${project.id}`}
                        className="inline-flex items-center justify-between sm:justify-start gap-1.5 w-full sm:w-auto px-4 py-2.5 sm:px-0 sm:py-1 min-h-[44px] rounded-xl sm:rounded-none bg-white/[0.04] sm:bg-transparent border border-white/[0.08] sm:border-0 text-xs font-mono text-white sm:text-slate-300 hover:text-emerald-400 transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                      >
                        <span>Read case study</span>
                        <ArrowUpRight size={14} className="text-emerald-400" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          <span>Visit live site</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Bottom CTA Card */}
      <div className="mt-12 sm:mt-16 rounded-3xl bg-gradient-to-br from-[#0a0a0c] via-[#0a0a0c] to-emerald-950/20 border border-white/[0.08] p-6 sm:p-8 text-center relative overflow-hidden z-10 shadow-2xl">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
          Hiring for a Full-Stack or AI Engineering role?
        </h2>
        <p className="text-[#8a94a6] text-sm max-w-lg mx-auto mb-6">
          Open to full-time engineering roles, backend API contracts, and AI product builds.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm shadow-lg shadow-black/40 transition-colors active:scale-95"
          >
            <span>Email Haleem</span>
            <ArrowUpRight size={16} />
          </a>
          <Link
            to="/resume"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white font-medium text-sm transition-colors active:scale-95"
          >
            <span>Read Resume</span>
            <ArrowUpRight size={14} className="text-emerald-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}

