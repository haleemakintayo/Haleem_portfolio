import { ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO, PROJECTS } from '../data/PortfolioData';
import haleemImg from '../assets/Haleem.png';
import GithubStatsCard from './GithubStatsCard';

export default function BentoHero() {
  const featuredList = PROJECTS.filter((project) => project.featured).slice(0, 2);
  const featuredProjects = featuredList.length > 0 ? featuredList : PROJECTS.slice(0, 2);

  return (
    <section className="relative min-h-[calc(100dvh-3.5rem)] px-4 pt-5 pb-10 sm:py-10 md:px-8 max-w-6xl mx-auto w-full flex flex-col gap-6 sm:gap-8 justify-center">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* TOP ROW: Hero Intro Card + Portrait Photo Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
        
        {/* LEFT: Intro Bio Card (Spans 7 cols on desktop) */}
        <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#0e0e12]/90 via-[#0a0a0c]/85 to-[#06140e]/40 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div>
            {/* Desktop status indicator */}
            <div className="hidden lg:inline-flex items-center gap-2 mb-5 text-xs font-mono text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Open to Full-Stack &amp; AI Engineering roles</span>
            </div>

            <h1 className="font-heading text-[28px] sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.14]">
              Full-Stack &amp; AI Engineer building production backends, React apps, and AI systems.
            </h1>

            <p className="mt-4 sm:mt-6 text-[#8a94a6] text-sm sm:text-base leading-relaxed max-w-xl text-pretty">
              I'm Akintayo Haleem. Over the past 3 years, I've built Python backends, React applications, and AI workflows across e-commerce, fintech, and healthcare.
            </p>

            {/* Subtle mobile availability line tucked cleanly beneath bio */}
            <p className="lg:hidden mt-4 inline-flex items-center gap-2 text-xs font-sans text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>Open to Full-Stack &amp; AI roles</span>
            </p>
          </div>

          {/* Actions & Social Links Row */}
          <div className="mt-7 lg:mt-10 pt-5 lg:pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5">
            <Link
              to="/projects"
              className="min-h-[48px] w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors shadow-lg shadow-black/40 active:scale-95 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <span>Explore Projects ({PROJECTS.length})</span>
              <ArrowUpRight size={16} />
            </Link>

            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
              <Link
                to="/resume"
                className="min-h-[44px] justify-center px-4 sm:px-5 py-2.5 whitespace-nowrap rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white font-medium text-sm transition-colors active:scale-95 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">Read Resume</span>
                <ArrowUpRight size={14} className="text-emerald-400 shrink-0" />
              </Link>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="min-h-[44px] justify-center px-4 sm:px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-slate-200 hover:text-white font-medium text-sm transition-colors active:scale-95 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Mail size={14} className="text-emerald-400 shrink-0" />
                <span>Email</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center sm:justify-start gap-2.5 pt-1 sm:pt-0">
              <a
                href="https://github.com/haleemakintayo"
                target="_blank"
                rel="noreferrer"
                className="h-11 w-11 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white flex items-center justify-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label="GitHub Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="h-11 w-11 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white flex items-center justify-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hidden sm:flex h-11 w-11 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white items-center justify-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label="Send Email"
              >
                <Mail size={16} />
              </a>
              <a
                href="https://x.com/haleemakintayo"
                target="_blank"
                rel="noreferrer"
                className="h-11 w-11 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white flex items-center justify-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label="Twitter Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-8.495-6.618 8.495H.83l8.63-9.87L0 1.153h7.594l5.243 7.792 6.063-7.792Zm-1.292 19.49h2.039L6.486 2.773H4.298l13.311 17.87Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: Haleem's Portrait Photo Card */}
        <div className="flex lg:col-span-5 aspect-square sm:aspect-[4/3] lg:aspect-auto rounded-3xl bg-[#0a0a0c]/80 border border-white/[0.08] overflow-hidden shadow-2xl relative group items-center justify-center lg:min-h-full">
          <img
            src={haleemImg}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover object-[50%_18%] lg:object-center brightness-[0.94] contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
          />
          {/* Soft dark scrim anchored low so the face stays clear and text sits cleanly over the shirt */}
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#050505]/95 via-[#050505]/50 to-transparent pointer-events-none" />
          
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="font-heading text-sm font-semibold text-white tracking-wide">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-xs font-sans font-medium text-emerald-300 bg-black/65 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
              Full-Stack &amp; AI Engineer
            </span>
          </div>
        </div>

      </div>

      {/* BOTTOM ROW: Bento Grid of Featured Works + Live GitHub Activity */}
      <div className="relative z-10 mt-2 sm:mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white">Selected Work &amp; GitHub Activity</h2>
            <p className="text-xs font-mono text-slate-400 mt-0.5">Recent projects and live GitHub activity.</p>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex text-xs font-mono text-emerald-400 hover:text-emerald-300 items-center gap-1 transition-colors min-h-[44px]"
          >
            <span>View all projects ({PROJECTS.length})</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-[#0a0a0c]/80 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-7 flex flex-col justify-between hover:border-emerald-500/30 transition-colors shadow-xl group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3.5 sm:mb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                        {project.tag}
                      </span>
                      {project.metrics?.[0] && (
                        <span className="text-xs font-mono text-slate-400">
                          · {project.metrics[0].value}
                        </span>
                      )}
                    </div>
                    <Link to={`/projects/${project.id}`} className="block">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="h-11 w-11 rounded-full bg-white/[0.08] hover:bg-emerald-400 hover:text-black text-white flex items-center justify-center transition-colors shrink-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    aria-label={`Read case study for ${project.title}`}
                  >
                    <ArrowUpRight size={17} />
                  </Link>
                </div>

                <p className="text-xs sm:text-sm text-[#8a94a6] leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] space-y-3">
                <div className="flex items-center gap-1.5 flex-wrap">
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

                <Link
                  to={`/projects/${project.id}`}
                  className="md:hidden w-full min-h-[44px] px-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-white flex items-center justify-between active:scale-[0.99] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Read case study</span>
                  <ArrowUpRight size={14} className="text-emerald-400" />
                </Link>
              </div>
            </div>
          ))}

          {/* 3rd Card: Real-time Live GitHub Stats Card */}
          <GithubStatsCard username="haleemakintayo" />
        </div>

        {/* Mobile full-width all-projects button */}
        <Link
          to="/projects"
          className="md:hidden mt-4 w-full min-h-[48px] rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-white font-medium text-sm flex items-center justify-between px-5 active:scale-[0.99] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span>Explore all {PROJECTS.length} projects</span>
          <ArrowUpRight size={17} className="text-emerald-400" />
        </Link>
      </div>
    </section>
  );
}

