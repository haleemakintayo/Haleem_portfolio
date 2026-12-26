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
  { id: 'experience', label: 'Experience', to: '/experience', icon: Briefcase },
  { id: 'resume', label: 'Resume', to: '/resume', icon: FileText },
];

export default function MobileBottomNav() {
  const location = useLocation();

  const getActiveId = (): DockItem['id'] => {
    if (location.pathname.startsWith('/projects')) return 'projects';
    if (location.pathname === '/resume') return 'resume';
    if (
      location.pathname === '/experience' ||
      (location.pathname === '/' && location.hash === '#experience')
    ) {
      return 'experience';
    }
    return 'home';
  };

  const activeId = getActiveId();

  const handleItemClick = (item: DockItem) => {
    if (location.pathname === item.to && !location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="mobile-bottom-dock md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-white/[0.08] bg-[#050505]/92 backdrop-blur-xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto max-w-lg grid grid-cols-4">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;

          return (
            <Link
              key={item.id}
              to={item.to}
              onClick={() => handleItemClick(item)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[56px] px-1 text-xs transition-colors active:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400 ${
                active ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-tab-indicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-10 rounded-full bg-emerald-400"
                />
              )}
              <Icon
                size={19}
                strokeWidth={active ? 2.2 : 1.75}
                className={active ? 'text-emerald-400' : 'text-current'}
              />
              <span className="leading-none whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
