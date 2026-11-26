import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, MapPin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { cn } from '../../lib/utils';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Our Story' },
  { to: '/menu', label: 'Menu' },
  { to: '/stores', label: 'Stores' },
  { to: '/offers', label: 'Highlights' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setIsSearchOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setIsSearchOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[#0D0907]/88 backdrop-blur-md py-2.5 shadow-lg shadow-black/25'
            : 'bg-transparent py-4'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className={cn(
              'font-display font-semibold tracking-wide text-[#FAF6F0] transition-transform duration-300 whitespace-nowrap shrink-0 origin-left',
              scrolled ? 'text-lg sm:text-xl scale-95' : 'text-lg sm:text-2xl'
            )}
          >
            Nothing Before Coffee
          </Link>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200',
                    isActive
                      ? 'text-[#E5B869]'
                      : 'text-[#EFE6DA]/80 hover:text-[#FAF6F0]'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#E5B869]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Search + Find a Café Primary Action */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search menu and stores"
              className="p-2 sm:p-2.5 rounded-lg text-[#EFE6DA]/85 hover:text-[#E5B869] hover:bg-[#1A120E] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/stores/nothing-before-coffee-in-gandhinagar-69167"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[40px]"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Gandhinagar Bar</span>
              <span className="sm:hidden">Gandhinagar</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg text-[#FAF6F0] hover:bg-[#1A120E] transition-colors min-h-[42px] min-w-[42px] flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-[#0D0907] flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#3D261C]/60 pb-4">
              <span className="font-display text-2xl font-semibold text-[#FAF6F0]">
                Nothing Before Coffee
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2.5 rounded-lg text-[#FAF6F0] hover:bg-[#1A120E] min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'block py-2.5 font-display text-3xl transition-colors',
                        isActive ? 'text-[#E5B869]' : 'text-[#FAF6F0] hover:text-[#E5B869]'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#3D261C]/60 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsSearchOpen(true);
                }}
                className="flex-1 py-3 px-4 rounded-lg border border-[#3D261C] text-sm font-medium text-[#FAF6F0]"
              >
                Search Menu
              </button>
              <Link
                to="/stores"
                className="flex-1 py-3 px-4 rounded-lg bg-[#C68642] text-[#0D0907] text-sm font-semibold text-center"
              >
                Find a Café
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
