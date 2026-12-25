import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/PortfolioData';

interface NavLinkItem {
  name: string;
  to: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { name: 'About', to: '/' },
  { name: 'Projects', to: '/projects' },
  { name: 'Experience', to: '/#experience' },
  { name: 'Resume', to: '/resume' },
  { name: 'Contact', to: '/#contact' },
];

export default function Navbar() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const isLinkActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to === '/#experience') return location.pathname === '/experience' || (location.pathname === '/' && location.hash === '#experience');
    if (to === '/#contact') return location.pathname === '/' && location.hash === '#contact';
    if (to === '/projects') return location.pathname.startsWith('/projects');
    return location.pathname === to;
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/[0.06] bg-[#050505]/85 backdrop-blur-md"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 md:h-16 items-center justify-between">
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="font-heading text-xl font-bold tracking-tight text-white hover:text-slate-200 transition-colors inline-flex items-center min-h-[44px]"
              aria-label="Home"
            >
              Haleem<span className="text-emerald-400">.dev</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-8">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.to);
                return (
                  <Link
                    key={link.name}
                    to={link.to}
                    className={`relative py-1.5 text-sm font-medium transition-colors ${
                      active ? 'text-white' : 'text-[#8a94a6] hover:text-white'
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-emerald-400 after:transition-transform after:duration-250 after:ease-out ${
                      active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Quick CV Download Button */}
            <a
              href="/Akintayo_Haleem_Opeyemi_Resume.pdf"
              download="Akintayo_Haleem_Opeyemi_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 text-xs font-mono transition-colors active:scale-95 shadow-sm"
              title="Download CV"
            >
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Quick Actions (Bottom dock handles primary navigation) */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="/Akintayo_Haleem_Opeyemi_Resume.pdf"
              download="Akintayo_Haleem_Opeyemi_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Download Resume PDF"
            >
              <Download size={14} />
              <span>CV</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.06] border border-white/[0.1] text-slate-200 hover:text-white active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Email Haleem"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full bg-emerald-400/80 origin-left pointer-events-none"
      />
    </nav>
  );
}
