'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Terminal as TerminalIcon } from 'lucide-react';
import { navLinks } from '@/lib/constants';
import { openCommandPalette } from '@/components/CommandPalette';
import { openAIChat } from '@/components/AIChatbot';
import { openTerminal } from '@/components/Terminal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  const pathname = usePathname();

  useEffect(() => {
    // Only setup observer if we are on the home page
    if (pathname !== '/') return;

    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Use a precise intersection line at 40% from top
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -59% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Give DOM a tiny moment to render the sections before querying
    const timeout = setTimeout(() => {
      ['hero', ...navLinks.map(l => l.id)].forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 100);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [pathname]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? 'w-[92%] max-w-5xl' : 'w-full px-6 max-w-7xl'
      }`}
      suppressHydrationWarning
    >
      <div
        className={`flex items-center justify-between px-5 md:px-6 py-3 transition-all duration-500 ease-in-out ${
          scrolled
            ? 'rounded-full border border-theme bg-theme-card/90 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'rounded-none border-transparent'
        }`}
      >
        {/* Brand */}
        <a
          href="/#hero"
          onClick={() => setOpen(false)}
          className="text-sm font-black tracking-tight text-theme uppercase shrink-0"
          style={{ fontFamily: 'var(--font-syne)', letterSpacing: '-0.02em' }}
          aria-label="Yashveer Singh — Home"
        >
          YASHVEER.SINGH
        </a>

        {/* Availability badge — desktop */}
        <div className="hidden xl:flex items-center gap-2 ml-4">
          <div className="relative flex items-center gap-2 border border-theme rounded-full px-3 py-1 bg-theme-card/50">
            <span className="relative flex w-1.5 h-1.5">
              <span className="radar-ring absolute inline-flex h-full w-full rounded-full bg-[var(--cyan)] opacity-60" />
              <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-[var(--cyan)]" />
            </span>
            <span
              className="text-[9px] font-bold uppercase tracking-widest text-[var(--cyan)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Available
            </span>
          </div>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-7 ml-auto shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              className="relative text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-200"
              style={{
                fontFamily: 'var(--font-mono)',
                color: active === link.id ? 'var(--text)' : 'var(--text-dim)',
              }}
            >
              {link.title}
              {active === link.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 h-[1px] w-full bg-[var(--cyan)]"
                  style={{ boxShadow: '0 0 8px rgba(34,211,238,0.6)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </a>
          ))}

          {/* Quick Search / Command Palette trigger */}
          <button
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:border-[var(--cyan)]/50 hover:bg-[var(--cyan)]/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] text-white/60 hover:text-white transition-all text-xs font-mono shrink-0 ml-2 group"
            aria-label="Open Command Palette (Ctrl+K)"
            title="Search & Commands (Ctrl+K)"
          >
            <Search size={12} className="text-white/40 group-hover:text-[var(--cyan)] transition-colors" />
            <span className="hidden lg:inline text-[11px] text-white/50 group-hover:text-white/80">Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] text-white/60 font-mono tracking-wider">⌘K</kbd>
          </button>
        </div>

        {/* Mobile search & toggle */}
        <div className="md:hidden flex items-center gap-2 ml-auto shrink-0">
          <button
            onClick={openCommandPalette}
            className="text-theme flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:border-[var(--cyan)]/40 hover:bg-[var(--cyan)]/10 transition-colors"
            aria-label="Open search"
            title="Search (Ctrl+K)"
          >
            <Search size={14} className="text-white/80" />
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="text-theme flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
          <motion.div animate={open ? 'open' : 'closed'} className="flex flex-col gap-1.5 w-5">
            <motion.span
              variants={{ open: { rotate: 45, y: 6 }, closed: { rotate: 0, y: 0 } }}
              className="block h-[1.5px] w-full bg-current origin-center transition-all"
            />
            <motion.span
              variants={{ open: { opacity: 0, x: -8 }, closed: { opacity: 1, x: 0 } }}
              className="block h-[1.5px] w-full bg-current"
            />
            <motion.span
              variants={{ open: { rotate: -45, y: -6 }, closed: { rotate: 0, y: 0 } }}
              className="block h-[1.5px] w-full bg-current origin-center transition-all"
            />
          </motion.div>
        </button>
      </div>
    </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute left-0 top-[calc(100%+8px)] w-full border border-theme bg-[#04060C]/95 backdrop-blur-xl rounded-2xl md:hidden shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 py-6 px-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="text-xs uppercase tracking-[0.2em] transition-colors"
                  style={{
                    color: active === link.id ? 'var(--cyan)' : 'var(--text-dim)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {link.title}
                </a>
              ))}

              {/* Mobile Quick Action Tools */}
              <div className="w-full pt-4 mt-2 border-t border-white/10 flex items-center justify-center gap-2">
                <button
                  onClick={() => {
                    setOpen(false);
                    openAIChat();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-[11px] font-mono hover:bg-purple-500/20 transition-all"
                >
                  <Sparkles size={12} className="text-purple-400" />
                  <span>Ask AI</span>
                </button>

                <button
                  onClick={() => {
                    setOpen(false);
                    openTerminal();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 text-[var(--cyan)] text-[11px] font-mono hover:bg-[var(--cyan)]/20 transition-all"
                >
                  <TerminalIcon size={12} />
                  <span>Terminal</span>
                </button>
              </div>

              <div className="flex items-center gap-2 mt-1 px-4 py-1.5 border border-[var(--cyan)]/20 rounded-full bg-[var(--cyan)]/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse" />
                <span className="text-[9px] uppercase tracking-widest text-[var(--cyan)]" style={{ fontFamily: 'var(--font-mono)' }}>
                  Available for work
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
