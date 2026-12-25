import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface NextStepCardProps {
  to: string;
  label: string;
  title: string;
  description: string;
  secondaryTo?: string;
  secondaryLabel?: string;
}

export default function NextStepCard({
  to,
  label,
  title,
  description,
  secondaryTo,
  secondaryLabel,
}: NextStepCardProps) {
  return (
    <div className="mt-10 sm:mt-14 space-y-3">
      <Link
        to={to}
        className="group rounded-2xl sm:rounded-3xl bg-[#0a0a0c]/85 border border-white/[0.1] hover:border-emerald-500/35 p-5 sm:p-7 flex items-center justify-between gap-4 active:scale-[0.99] transition-colors shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <div className="min-w-0">
          <p className="font-heading text-lg sm:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
            {title}
          </p>
          <p className="text-xs sm:text-sm text-[#8a94a6] mt-1 leading-relaxed">
            {description}
          </p>
          <span className="inline-flex items-center gap-1 mt-3 text-xs font-mono text-emerald-400">
            {label}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="w-11 h-11 rounded-full bg-emerald-500 group-hover:bg-emerald-400 text-black flex items-center justify-center shrink-0 shadow-lg shadow-black/40 transition-colors"
        >
          <ArrowUpRight size={18} />
        </span>
      </Link>

      {secondaryTo && secondaryLabel && (
        <div className="flex justify-center sm:justify-start">
          <Link
            to={secondaryTo}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span>{secondaryLabel}</span>
            <ArrowUpRight size={13} className="text-emerald-400" />
          </Link>
        </div>
      )}
    </div>
  );
}
