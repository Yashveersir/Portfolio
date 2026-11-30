'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Copy, 
  ExternalLink, 
  FolderGit2, 
  Briefcase, 
  Compass, 
  Check, 
  ArrowRight,
  Code2,
  Terminal as TerminalIcon,
  Sparkles
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { toast } from './Toast';
import { openTerminal } from './Terminal';
import { openAIChat } from './AIChatbot';

interface CommandItem {
  id: string;
  title: string;
  category: 'Actions' | 'Navigation' | 'Projects' | 'Experience';
  keywords?: string[];
  icon: any;
  action: () => void;
  badge?: string;
}

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  }
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Global Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', handleCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      document.body.style.overflow = 'hidden';
      const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
      lenis?.stop();
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
      const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
      lenis?.start();
    };
  }, [isOpen]);

  // Keep selected item visible while navigating with arrow keys
  useEffect(() => {
    if (listRef.current && listRef.current.children[selectedIndex]) {
      const activeEl = listRef.current.children[selectedIndex] as HTMLElement;
      activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [selectedIndex]);

  const copyToClipboard = (text: string, label: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast(`Copied ${label}`, text, 'success');
    setTimeout(() => {
      setCopiedId(null);
      setIsOpen(false);
    }, 600);
  };

  const navigateTo = (hash: string) => {
    setIsOpen(false);
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = hash;
    }
  };

  const items: CommandItem[] = useMemo(() => [
    // Actions
    {
      id: 'action-ai',
      title: 'Ask Yashveer AI Copilot',
      category: 'Actions',
      keywords: ['ai', 'chat', 'bot', 'assistant', 'copilot', 'ask', 'question', 'hire'],
      icon: Sparkles,
      badge: '^/',
      action: () => {
        setIsOpen(false);
        openAIChat();
      },
    },
    {
      id: 'action-terminal',
      title: 'Open Developer Terminal',
      category: 'Actions',
      keywords: ['terminal', 'bash', 'cli', 'shell', 'neofetch', 'console'],
      icon: TerminalIcon,
      badge: '^`',
      action: () => {
        setIsOpen(false);
        openTerminal();
      },
    },
    {
      id: 'action-resume',
      title: 'Download Resume (PDF)',
      category: 'Actions',
      keywords: ['cv', 'resume', 'pdf', 'hire', 'download'],
      icon: FileText,
      badge: 'PDF',
      action: () => {
        setIsOpen(false);
        toast('Downloading Resume', 'Fetching latest official PDF...', 'info');
        const link = document.createElement('a');
        link.href = '/api/resume?download=1';
        link.download = 'Yashveer-Singh-Resume.pdf';
        link.click();
      },
    },
    {
      id: 'action-copy-email',
      title: 'Copy Direct Email',
      category: 'Actions',
      keywords: ['email', 'contact', 'mail', 'reach'],
      icon: Copy,
      badge: 'work.yashveersingh@gmail.com',
      action: () => copyToClipboard('work.yashveersingh@gmail.com', 'Email Address', 'action-copy-email'),
    },
    {
      id: 'action-copy-phone',
      title: 'Copy Phone Number',
      category: 'Actions',
      keywords: ['phone', 'mobile', 'call', 'whatsapp'],
      icon: Copy,
      badge: '+91 8873394750',
      action: () => copyToClipboard('+91 8873394750', 'Phone Number', 'action-copy-phone'),
    },
    {
      id: 'action-github',
      title: 'Open GitHub Profile',
      category: 'Actions',
      keywords: ['github', 'code', 'git', 'repos'],
      icon: FaGithub,
      badge: '@Yashveersir',
      action: () => {
        setIsOpen(false);
        window.open('https://github.com/Yashveersir', '_blank');
      },
    },
    {
      id: 'action-linkedin',
      title: 'Open LinkedIn Profile',
      category: 'Actions',
      keywords: ['linkedin', 'network', 'profile'],
      icon: FaLinkedin,
      badge: 'Yashveer Singh',
      action: () => {
        setIsOpen(false);
        window.open('https://www.linkedin.com/in/yashveer-singh-41bb36280', '_blank');
      },
    },

    // Navigation
    {
      id: 'nav-about',
      title: 'Identity & Editorial Bio',
      category: 'Navigation',
      keywords: ['about', 'bio', 'who', 'cgpa', 'education'],
      icon: Compass,
      action: () => navigateTo('#about'),
    },
    {
      id: 'nav-skills',
      title: 'Tech Stack & Systems Architecture',
      category: 'Navigation',
      keywords: ['stack', 'tech', 'skills', 'tools', 'languages', 'docker', 'node', 'react'],
      icon: Code2,
      action: () => navigateTo('#skills'),
    },
    {
      id: 'nav-projects',
      title: 'Selected Engineering Projects',
      category: 'Navigation',
      keywords: ['projects', 'work', 'code', 'showcase'],
      icon: FolderGit2,
      action: () => navigateTo('#projects'),
    },
    {
      id: 'nav-certifications',
      title: 'Credentials & Certifications Archive',
      category: 'Navigation',
      keywords: ['certifications', 'credentials', 'anthropic', 'ibm', 'diploma'],
      icon: FileText,
      action: () => navigateTo('#certifications'),
    },
    {
      id: 'nav-experience',
      title: 'Work Experience & Timeline',
      category: 'Navigation',
      keywords: ['experience', 'career', 'internships', 'jobs', 'obrive', 'uptoskills'],
      icon: Briefcase,
      action: () => navigateTo('#experience'),
    },
    {
      id: 'nav-contact',
      title: 'Initiate Contact & Channels',
      category: 'Navigation',
      keywords: ['contact', 'form', 'message', 'chat', 'hire'],
      icon: ArrowRight,
      action: () => navigateTo('#contact'),
    },

    // Projects
    {
      id: 'proj-present-ai',
      title: 'Present AI — Video Evaluation Pipeline',
      category: 'Projects',
      keywords: ['present ai', 'whisper', 'mediapipe', 'ffmpeg', 'gemini'],
      icon: FolderGit2,
      badge: 'AI Pipeline',
      action: () => navigateTo('#projects'),
    },
    {
      id: 'proj-taskflow',
      title: 'TaskFlow — Real-Time Multi-Tenant Kanban',
      category: 'Projects',
      keywords: ['taskflow', 'kanban', 'socket.io', 'docker', 'mern'],
      icon: FolderGit2,
      badge: 'Socket.IO',
      action: () => navigateTo('#projects'),
    },
    {
      id: 'proj-green-valley',
      title: 'Green Valley Farm — E-Commerce Platform',
      category: 'Projects',
      keywords: ['green valley', 'farm', 'ecommerce', 'otp', 'postgresql'],
      icon: FolderGit2,
      badge: 'Next.js',
      action: () => navigateTo('#projects'),
    },
    {
      id: 'proj-ledger',
      title: 'Ledger System — Financial REST API',
      category: 'Projects',
      keywords: ['ledger', 'financial', 'bank', 'acid', 'jwt'],
      icon: FolderGit2,
      badge: 'REST API',
      action: () => navigateTo('#projects'),
    },

    // Experience
    {
      id: 'exp-obrive',
      title: 'Obrive Industries — Full Stack Lead',
      category: 'Experience',
      keywords: ['obrive', 'lead', 'gps', 'nestjs', 'redis', 'swarm'],
      icon: Briefcase,
      badge: 'Current',
      action: () => navigateTo('#experience'),
    },
    {
      id: 'exp-uptoskills',
      title: 'Uptoskills — Full Stack Developer Intern',
      category: 'Experience',
      keywords: ['uptoskills', 'intern', 'full stack', 'certificate'],
      icon: Briefcase,
      badge: 'Aug 2026',
      action: () => navigateTo('#experience'),
    },
  ], []);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.badge?.toLowerCase().includes(q) ||
        item.keywords?.some((k) => k.toLowerCase().includes(q))
    );
  }, [items, query]);

  // Handle arrow navigation
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-[150] flex items-start justify-center pt-20 md:pt-28 px-4 sm:px-6"
          data-lenis-prevent="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-[#020408]/85 backdrop-blur-xl"
          />

          {/* Palette Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            data-lenis-prevent="true"
            className="relative w-full max-w-2xl bg-[#050811] border border-[var(--cyan)]/35 rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(34,211,238,0.2)] overflow-hidden flex flex-col"
          >
            {/* Subtle blueprint grid background */}
            <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />

            {/* Top search input */}
            <div className="relative flex items-center px-6 py-4 border-b border-white/10">
              <Search className="w-5 h-5 text-[var(--cyan)] shrink-0 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command, project, skill, or press ESC..."
                className="w-full bg-transparent text-white placeholder-white/40 text-sm md:text-base font-dm-sans border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 shadow-none ring-0"
              />
              <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/10 text-[10px] text-white/50 font-mono tracking-widest uppercase">
                ESC
              </kbd>
            </div>

            {/* Results list */}
            <div
              ref={listRef}
              data-lenis-prevent="true"
              onWheel={(e) => e.stopPropagation()}
              className="max-h-[380px] overflow-y-auto overscroll-contain p-3 space-y-1 cert-scrollbar relative z-10"
            >
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-white/40 text-sm font-dm-sans">
                  No matching commands found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  const Icon = item.icon;
                  const isCopied = copiedId === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-all duration-150 group ${
                        isSelected
                          ? 'bg-[var(--cyan)]/15 border border-[var(--cyan)]/30 text-white'
                          : 'bg-transparent text-white/70 hover:text-white border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[var(--cyan)] text-black'
                              : 'bg-white/5 text-white/60 group-hover:text-white'
                          }`}
                        >
                          {isCopied ? <Check size={16} /> : <Icon size={16} />}
                        </div>

                        <div className="flex flex-col min-w-0">
                          <span
                            className={`text-sm font-medium font-syne truncate ${
                              isSelected ? 'text-white' : 'text-white/80'
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-4">
                        {item.badge && (
                          <span
                            className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border transition-colors ${
                              isSelected
                                ? 'border-[var(--cyan)]/50 text-[var(--cyan)] bg-[var(--cyan)]/10'
                                : 'border-white/10 text-white/40 bg-white/5'
                            }`}
                          >
                            {isCopied ? 'Copied!' : item.badge}
                          </span>
                        )}
                        <ArrowRight
                          size={14}
                          className={`transition-transform duration-200 ${
                            isSelected
                              ? 'text-[var(--cyan)] translate-x-0.5 opacity-100'
                              : 'opacity-0 -translate-x-1'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer keyboard hints */}
            <div className="px-6 py-3 border-t border-white/5 bg-black/40 flex items-center justify-between text-[11px] font-mono text-white/40">
              <div className="flex items-center gap-4">
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">↑↓</kbd> navigate
                </span>
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">↵</kbd> select
                </span>
              </div>
              <span className="text-[var(--cyan)]/80 font-bold tracking-wider">
                YASHVEER // SYSTEM HUD
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
