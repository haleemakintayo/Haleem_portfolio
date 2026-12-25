import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, FileText, CheckCircle2, GraduationCap, Briefcase, Award } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, EXPERIENCES, HONORS } from '../data/PortfolioData';
import NextStepCard from '../components/NextStepCard';

export default function Resume() {
  const [activeTab, setActiveTab] = useState<'preview' | 'structured'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'structured' : 'preview'
  );
  const resumePdfPath = '/Akintayo_Haleem_Opeyemi_Resume.pdf';

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-4 py-6 sm:py-10 md:px-8 max-w-5xl mx-auto w-full">
      {/* Top Header / Actions Bar */}
      <div className="relative z-10 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#0a0a0c]/80 border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white hover:border-emerald-500/30 transition-colors shadow-md active:scale-95 self-start"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        {/* View / Download Actions */}
        <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
          <a
            href={resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 whitespace-nowrap rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white transition-colors active:scale-95"
          >
            <ExternalLink size={14} className="shrink-0" />
            <span className="sm:hidden">Open PDF</span>
            <span className="hidden sm:inline">Open in Tab</span>
          </a>

          <a
            href={resumePdfPath}
            download="Akintayo_Haleem_Opeyemi_Resume.pdf"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-5 whitespace-nowrap rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs font-mono shadow-lg shadow-black/40 transition-colors active:scale-95"
          >
            <Download size={14} className="shrink-0" />
            <span className="sm:hidden">Download</span>
            <span className="hidden sm:inline">Download PDF</span>
          </a>
        </div>
      </div>

      {/* Hero Header Card */}
      <div className="relative z-10 rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-10 mb-6 sm:mb-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm sm:text-base font-semibold text-emerald-400 mt-1">
              {PERSONAL_INFO.role}
            </p>
            <p className="text-xs sm:text-sm text-[#8a94a6] mt-2 max-w-xl">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Tab Switcher (PDF Preview vs Structured View) */}
          <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-full bg-[#050505] border border-white/[0.08] text-xs font-mono w-full sm:w-auto self-start md:self-auto">
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-3.5 whitespace-nowrap rounded-full transition-colors ${
                activeTab === 'preview'
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FileText size={13} className="shrink-0" />
              <span className="sm:hidden">PDF</span>
              <span className="hidden sm:inline">PDF Document</span>
            </button>
            <button
              onClick={() => setActiveTab('structured')}
              className={`flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-3.5 whitespace-nowrap rounded-full transition-colors ${
                activeTab === 'structured'
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Briefcase size={13} className="shrink-0" />
              <span className="sm:hidden">Structured</span>
              <span className="hidden sm:inline">Structured View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10">
        {activeTab === 'preview' ? (
          /* Live PDF Embedded Viewer (desktop) + clean mobile fallback */
          <div className="native-cursor rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-4 sm:p-5 shadow-2xl overflow-hidden">
            {/* Desktop inline iframe */}
            <div className="hidden md:block w-full h-[85vh] rounded-2xl overflow-hidden bg-[#050505] border border-white/[0.06]">
              <iframe
                src={`${resumePdfPath}#toolbar=1&navpanes=0`}
                title="Akintayo Haleem Resume PDF"
                className="w-full h-full border-0"
              />
            </div>

            {/* Mobile fallback (inline PDF iframes render blank across mobile browsers) */}
            <div className="md:hidden py-8 px-4 rounded-2xl bg-[#050505] border border-white/[0.06] text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FileText size={22} />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-white">
                  1-Page Resume PDF
                </h2>
                <p className="text-xs text-[#8a94a6] mt-1.5 max-w-xs mx-auto leading-relaxed">
                  Inline PDF previews often appear blank on mobile browsers. Open or download the file directly, or browse the structured view.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 max-w-xs mx-auto pt-1">
                <a
                  href={resumePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors active:scale-95"
                >
                  <ExternalLink size={15} />
                  <span>Open PDF</span>
                </a>
                <a
                  href={resumePdfPath}
                  download="Akintayo_Haleem_Opeyemi_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-white font-medium text-xs font-mono transition-colors active:scale-95"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab('structured')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>Switch to Structured View</span>
                </button>
              </div>
            </div>

            <div className="mt-3 hidden md:flex items-center justify-between px-2 text-xs font-mono text-slate-400">
              <span>PDF Viewer</span>
              <a
                href={resumePdfPath}
                download="Akintayo_Haleem_Opeyemi_Resume.pdf"
                className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
              >
                <span>Download direct copy</span>
                <Download size={12} />
              </a>
            </div>
          </div>
        ) : (
          /* Structured Overview Breakdown */
          <div className="space-y-5 sm:space-y-6">
            
            {/* Education */}
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-white font-heading text-xl font-bold">
                <GraduationCap size={18} className="text-emerald-400" />
                <h2>Education</h2>
              </div>
              <div className="p-4 rounded-2xl bg-[#050505] border border-white/[0.06]">
                <h3 className="font-heading text-base font-bold text-white">
                  {PERSONAL_INFO.education.school}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-400 mt-0.5">
                  {PERSONAL_INFO.education.degree}
                </p>
                <span className="inline-block text-xs font-mono text-slate-400 mt-2 bg-white/[0.04] px-2.5 py-0.5 rounded border border-white/[0.06]">
                  {PERSONAL_INFO.education.graduationYear}
                </span>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-white font-heading text-xl font-bold">
                <CheckCircle2 size={18} className="text-emerald-400" />
                <h2>Technical Competencies</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS.map((category) => (
                  <div key={category.category} className="p-4 rounded-2xl bg-[#050505] border border-white/[0.06]">
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2 font-semibold">
                      {category.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience */}
            <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-white font-heading text-xl font-bold">
                <Briefcase size={18} className="text-emerald-400" />
                <h2>Work Experience</h2>
              </div>
              <div className="space-y-4">
                {EXPERIENCES.map((exp, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#050505] border border-white/[0.06]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <h3 className="font-heading text-base font-bold text-white">
                        {exp.role} · <span className="text-emerald-400">{exp.company}</span>
                      </h3>
                      <span className="text-xs font-mono text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2 my-3">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8a94a6] leading-relaxed">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                    {exp.techStack && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.04]">
                        {exp.techStack.map(t => (
                          <span key={t} className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.03] text-slate-400">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Honors & Awards */}
            {HONORS && HONORS.length > 0 && (
              <div className="rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-8 shadow-xl">
                <div className="flex items-center gap-2 mb-4 text-white font-heading text-xl font-bold">
                  <Award size={18} className="text-emerald-400" />
                  <h2>Leadership & Honors</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HONORS.map((h, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#050505] border border-white/[0.06]">
                      <div className="text-sm font-bold text-white">{h.title}</div>
                      <div className="text-xs font-mono text-slate-400 mt-0.5">{h.organization}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>

      {/* Guided Next Step */}
      <div className="relative z-10">
        <NextStepCard
          to="/projects"
          label="Open projects"
          title="See the work behind the resume"
          description="Inspect screenshots, architecture decisions, and live deployments."
        />
      </div>

    </div>
  );
}
