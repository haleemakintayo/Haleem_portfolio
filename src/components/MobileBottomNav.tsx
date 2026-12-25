import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, FolderKanban, Briefcase, FileText } from 'lucide-react';

interface DockItem {
  id: 'home' | 'projects' | 'experience' | 'resume';
  label: string;
  to: string;
  icon: typeof Home;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'home', label: 'Home', to: '/', icon: Home },
  { id: 'projects', label: 'Projects', to: '/projects', icon: FolderKanban },
  { id: 'experience', label: 'Work', to: '/#experience', icon: Briefcase },
  { id: 'resume', label: 'Resume', to: '/resume', icon: FileText },
];

export default function MobileBottomNav() {
  const location = useLocation();
  const [inExperienceSection, setInExperienceSection] = useState(false);

  useEffect(() => {
    if (location.pathname !== '/') {
      setInExperienceSection(false);
      return;
    }

    const experienceEl = document.getElementById('experience');
    if (!experienceEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInExperienceSection(Boolean(entry?.isIntersecting));
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0 }
    );

    observer.observe(experienceEl);
    return () => observer.disconnect();
  }, [location.pathname]);

  const getActiveId = (): DockItem['id'] => {
    if (location.pathname.startsWith('/projects')) return 'projects';
    if (location.pathname === '/resume') return 'resume';
    if (location.pathname === '/experience') return 'experience';
    if (location.pathname === '/' && (location.hash === '#experience' || inExperienceSection)) {
      return 'experience';
    }
    return 'home';
  };

  const activeId = getActiveId();

  const handleItemClick = (item: DockItem) => {
    if (item.id === 'home' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="mobile-bottom-dock md:hidden fixed inset-x-3 z-50 mx-auto max-w-md pointer-events-none"
      style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="pointer-events-auto grid grid-cols-4 gap-1 p-1.5 rounded-2xl bg-[#0a0a0c]/92 border border-white/[0.12] backdrop-blur-xl shadow-2xl shadow-black/80">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;

          return (
            <Link
              key={item.id}
              to={item.to}
              onClick={() => handleItemClick(item)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-xl text-xs font-medium transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                active ? 'text-emerald-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-nav-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-emerald-500/15 border border-emerald-500/25 -z-10"
                />
              )}
              <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
