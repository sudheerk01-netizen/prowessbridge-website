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

      <div className="h-[74px] w-full border-b border-[#C3DDF2]/80 bg-[#F0F8FF]/84 backdrop-blur-xl shadow-[0_6px_28px_-14px_rgba(11,45,82,0.14)]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo (Light-background vector lockup for crisp Ice Blue contrast) */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A91]/50 rounded-lg"
            aria-label="ProwessBridge Tech Home"
          >
            <img
              src="/assets/brand-logo-light.svg"
              alt="ProwessBridge Tech Pvt Ltd"
              className="h-9 sm:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
              width={204}
              height={40}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 rounded-full border border-[#C3DDF2] bg-white/75 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              const isRose = item.accent === 'rose';
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-4 py-1.5 text-sm font-semibold transition-colors duration-200 rounded-full ${
                    active
                      ? isRose
                        ? 'text-[#B81D53]'
                        : 'text-[#0B2239]'
                      : 'text-[#3F5E7D] hover:text-[#0B2239]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 -z-10 rounded-full border ${
                        isRose
                          ? 'bg-[#FFEAF2] border-[#E63973]/35 shadow-[0_6px_16px_-6px_rgba(230,57,115,0.3)]'
                          : 'bg-[#DCF1FC] border-[#2CAAB0]/45 shadow-[0_6px_16px_-6px_rgba(2,132,199,0.28)]'
                      }`}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {isRose && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? 'bg-[#E63973]' : 'bg-[#E63973]/65'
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
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-4.5 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(2,132,199,0.45)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_14px_28px_-6px_rgba(2,132,199,0.55)] cursor-pointer"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#C3DDF2] bg-white/85 p-2.5 text-[#0B2239] hover:border-[#0284C7]/50 transition-colors cursor-pointer"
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
            className="md:hidden border-b border-[#C3DDF2] bg-[#F2F9FF]/96 backdrop-blur-2xl shadow-xl"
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
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      active
                        ? isRose
                          ? 'bg-[#FFEAF2] text-[#B81D53] border border-[#E63973]/30'
                          : 'bg-[#DCF1FC] text-[#0B2239] border border-[#0284C7]/30'
                        : 'text-[#33506D] hover:bg-white hover:text-[#0B2239] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {isRose && <span className="h-2 w-2 rounded-full bg-[#E63973]" />}
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-[#C3DDF2]">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-4 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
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
