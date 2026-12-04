import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/procxel', label: 'ProCXel', accent: 'rose' as const },
  { to: '/careers', label: 'Careers' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleContactClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Delicate 2px 4-color brand spectrum hairline */}
      <div className="brand-spectrum-hairline h-[2px] w-full" aria-hidden="true" />

      <div className="h-[74px] w-full border-b border-white/[0.08] bg-[#040811]/82 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADCE2]/60 rounded-lg"
            aria-label="ProwessBridge Tech Home"
          >
            <img
              src="/assets/brand-logo-dark.svg"
              alt="ProwessBridge Tech Pvt Ltd"
              className="h-9 sm:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-95"
              width={204}
              height={40}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#081120]/80 p-1.5"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              const isRose = item.accent === 'rose';
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full ${
                    active
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 -z-10 rounded-full border ${
                        isRose
                          ? 'bg-[#E63973]/18 border-[#FF5E95]/40 shadow-[0_0_20px_-4px_rgba(230,57,115,0.55)]'
                          : 'bg-[#2CAAB0]/16 border-[#4ADCE2]/35 shadow-[0_0_20px_-4px_rgba(44,170,176,0.5)]'
                      }`}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {isRose && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? 'bg-[#FF5E95]' : 'bg-[#E63973]/75'
                        }`}
                      />
                    )}
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={handleContactClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2CAAB0] px-4 py-2 text-sm font-semibold text-[#040811] shadow-[0_8px_24px_-6px_rgba(44,170,176,0.6)] transition-all duration-200 hover:bg-[#4ADCE2] hover:shadow-[0_12px_28px_-6px_rgba(74,220,226,0.65)] cursor-pointer"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-white/10 bg-[#081120] p-2.5 text-slate-200 hover:border-[#4ADCE2]/40 hover:text-white transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden border-b border-white/10 bg-[#060D1A]/96 backdrop-blur-2xl shadow-2xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 space-y-2">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.to);
                const isRose = item.accent === 'rose';
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? isRose
                          ? 'bg-[#E63973]/15 text-white border border-[#FF5E95]/30'
                          : 'bg-[#2CAAB0]/15 text-white border border-[#4ADCE2]/30'
                        : 'text-slate-300 hover:bg-white/[0.04] hover:text-white border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {isRose && <span className="h-2 w-2 rounded-full bg-[#FF5E95]" />}
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2CAAB0] px-4 py-3 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors cursor-pointer"
                >
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
