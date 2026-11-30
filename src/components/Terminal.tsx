'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Minus, Square, CornerDownLeft, Sparkles, Bot } from 'lucide-react';
import { toast } from './Toast';
import { openAIChat } from './AIChatbot';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export function openTerminal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-portfolio-terminal'));
  }
}

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [cmdIndex, setCmdIndex] = useState<number>(-1);
  const [enteredCommands, setEnteredCommands] = useState<string[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  // Global toggle listener: Ctrl + ` or CustomEvent
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.key === '~' || e.key.toLowerCase() === 'j')) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-portfolio-terminal', handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-portfolio-terminal', handleCustomOpen);
    };
  }, []);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  // Initial welcome message on first open
  useEffect(() => {
    if (history.length === 0) {
      setHistory([
        {
          command: 'init',
          output: (
            <div className="space-y-2 text-white/80">
              <div className="text-[var(--cyan)] font-bold flex items-center gap-2">
                <Sparkles size={14} />
                <span>YASHVEER OS v2.6.4 (AlmaLinux x86_64)</span>
              </div>
              <p className="text-white/60 text-xs">
                Welcome to Yashveer Singh&apos;s interactive developer shell. Type{' '}
                <span className="text-[var(--cyan)] font-bold">&apos;help&apos;</span> to see available commands or{' '}
                <span className="text-amber-400 font-bold">&apos;neofetch&apos;</span> for system profile.
              </p>
            </div>
          ),
        },
      ]);
    }
  }, [history.length]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setEnteredCommands((prev) => [...prev, trimmed]);
    setCmdIndex(-1);

    const parts = trimmed.split(' ');
    const root = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    let output: React.ReactNode = null;

    switch (root) {
      case 'help':
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs py-1">
            <div><span className="text-purple-400 font-bold">ai [prompt]</span> - Launch Yashveer AI Copilot</div>
            <div><span className="text-[var(--cyan)] font-bold">neofetch</span> - System specs & developer profile</div>
            <div><span className="text-[var(--cyan)] font-bold">skills</span> - Categorized tech stack & tools</div>
            <div><span className="text-[var(--cyan)] font-bold">projects</span> - Production deployed systems</div>
            <div><span className="text-[var(--cyan)] font-bold">experience</span> - Career trajectory & leadership</div>
            <div><span className="text-[var(--cyan)] font-bold">resume</span> - Download official PDF resume</div>
            <div><span className="text-[var(--cyan)] font-bold">contact</span> - Direct channels & coordinates</div>
            <div><span className="text-[var(--cyan)] font-bold">whoami</span> - Current session user identity</div>
            <div><span className="text-[var(--cyan)] font-bold">sudo [cmd]</span> - Privileged administration command</div>
            <div><span className="text-[var(--cyan)] font-bold">clear</span> - Clear terminal buffer</div>
            <div><span className="text-[var(--cyan)] font-bold">exit</span> - Close terminal window</div>
          </div>
        );
        break;

      case 'ai':
      case 'ask':
      case 'chat':
        if (arg) {
          openAIChat(arg);
          output = (
            <div className="space-y-1 text-purple-300">
              <p className="flex items-center gap-2">
                <Bot size={14} className="text-purple-400" />
                <span>Routing query to <strong>Yashveer AI Copilot</strong>: &ldquo;{arg}&rdquo;</span>
              </p>
              <p className="text-white/40 text-[11px]">Opening AI Assistant window on the left...</p>
            </div>
          );
        } else {
          openAIChat();
          output = (
            <div className="space-y-1 text-purple-300">
              <p className="flex items-center gap-2">
                <Bot size={14} className="text-purple-400" />
                <span>Opening <strong>Yashveer AI Copilot</strong>...</span>
              </p>
              <p className="text-white/40 text-[11px]">Chat window is active on the bottom-left dock.</p>
            </div>
          );
        }
        break;

      case 'neofetch':
        output = (
          <div className="flex flex-col sm:flex-row gap-6 items-start py-2 font-mono text-xs">
            <pre className="text-[var(--cyan)] font-bold text-[10px] leading-tight select-none">
{`
  ██╗   ██╗███████╗
  ╚██╗ ██╔╝██╔════╝
   ╚████╔╝ ███████╗
    ╚██╔╝  ╚════██║
     ██║   ███████║
     ╚═╝   ╚══════╝
`}
            </pre>
            <div className="space-y-1 text-white/80">
              <p><span className="text-[var(--cyan)] font-bold">User:</span> yashveer@portfolio</p>
              <p><span className="text-[var(--cyan)] font-bold">Role:</span> Full-Stack Developer & Team Lead</p>
              <p><span className="text-[var(--cyan)] font-bold">Org:</span> Obrive Industries Private Limited</p>
              <p><span className="text-[var(--cyan)] font-bold">Academics:</span> B.Tech CSE (8.6 CGPA)</p>
              <p><span className="text-[var(--cyan)] font-bold">Kernel:</span> Next.js 16.2.4 (Turbopack)</p>
              <p><span className="text-[var(--cyan)] font-bold">Languages:</span> TypeScript, Python, C++, SQL, Go</p>
              <p><span className="text-[var(--cyan)] font-bold">Core Stack:</span> NestJS, React 19, Docker, Redis, PostgreSQL</p>
              <p><span className="text-[var(--cyan)] font-bold">Infra:</span> AlmaLinux VPS, PM2, Nginx, GitHub Actions</p>
            </div>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 py-1 text-xs">
            <div>
              <span className="text-[var(--cyan)] font-bold">Backend & APIs:</span> Node.js, NestJS, Express.js, REST APIs, Socket.IO, Redis, Microservices, JWT, OAuth 2.0
            </div>
            <div>
              <span className="text-purple-400 font-bold">Frontend:</span> React 19, Next.js 15, TypeScript, Tailwind CSS, Framer Motion, HTML5, CSS3
            </div>
            <div>
              <span className="text-emerald-400 font-bold">Databases:</span> PostgreSQL, MongoDB, Redis, Prisma, Firebase, ACID Transactions
            </div>
            <div>
              <span className="text-amber-400 font-bold">DevOps & Cloud:</span> Docker, Linux/AlmaLinux, GitHub Actions CI/CD, Nginx, PM2, Vercel
            </div>
            <div>
              <span className="text-pink-400 font-bold">AI & Audio/Video:</span> Gemini API, Whisper STT, MediaPipe, FFmpeg.wasm, Multi-LLM Swarms
            </div>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-3 py-1 text-xs">
            <div className="border-l-2 border-emerald-400 pl-3">
              <p className="font-bold text-white">1. Present AI <span className="text-emerald-400 font-mono">[AI Video Pipeline]</span></p>
              <p className="text-white/60">Scoring speech clarity, eye contact, and confidence using FFmpeg.wasm, Whisper & Gemini.</p>
              <a href="https://presentai-eval-yash2026.web.app/" target="_blank" rel="noreferrer" className="text-[var(--cyan)] underline hover:text-white">Live Demo ↗</a>
            </div>
            <div className="border-l-2 border-purple-400 pl-3">
              <p className="font-bold text-white">2. TaskFlow <span className="text-purple-400 font-mono">[Real-Time Multi-Tenant Kanban]</span></p>
              <p className="text-white/60">Sub-100ms Socket.IO synchronization, optimistic UI, Docker CI/CD on Vercel + Render.</p>
              <a href="https://task-manager-theta-ten-91.vercel.app/" target="_blank" rel="noreferrer" className="text-[var(--cyan)] underline hover:text-white">Live Demo ↗</a>
            </div>
            <div className="border-l-2 border-cyan-400 pl-3">
              <p className="font-bold text-white">3. Green Valley Farm <span className="text-cyan-400 font-mono">[Full-Stack E-Commerce]</span></p>
              <p className="text-white/60">Passwordless OTP auth, atomic PostgreSQL transactions, Razorpay & UPI checkout.</p>
              <a href="https://www.green-valley-farm.online/" target="_blank" rel="noreferrer" className="text-[var(--cyan)] underline hover:text-white">Live Demo ↗</a>
            </div>
            <div className="border-l-2 border-indigo-400 pl-3">
              <p className="font-bold text-white">4. Ledger System <span className="text-indigo-400 font-mono">[Financial REST API]</span></p>
              <p className="text-white/60">ACID balance safety, JWT + bcrypt authentication, automated transactional email alerts.</p>
              <a href="https://backend-ledger-8to4.onrender.com/" target="_blank" rel="noreferrer" className="text-[var(--cyan)] underline hover:text-white">Live Demo ↗</a>
            </div>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-3 py-1 text-xs">
            <div className="border-l-2 border-[var(--cyan)] pl-3">
              <p className="font-bold text-white">Obrive Industries Private Limited <span className="text-[var(--cyan)]">[Sep 2026 – Present]</span></p>
              <p className="text-white/70">Team Lead & Full Stack Developer</p>
              <p className="text-white/50">Leading ObCrew GPS ingestion (NestJS, Socket.IO, Redis), ObPark backend, brain swarm, and VPS ops.</p>
            </div>
            <div className="border-l-2 border-emerald-400 pl-3">
              <p className="font-bold text-white">Uptoskills <span className="text-emerald-400">[May 2026 – Aug 2026]</span></p>
              <p className="text-white/70">Full Stack Developer Intern</p>
              <p className="text-white/50">Built responsive web modules, validated REST API query flows, completed sprint deliverables.</p>
            </div>
            <div className="border-l-2 border-purple-400 pl-3">
              <p className="font-bold text-white">Yuga Yatra Retail (OPC) Pvt. Ltd. <span className="text-purple-400">[Apr 2026 – Jun 2026]</span></p>
              <p className="text-white/70">Software Developer Intern</p>
              <p className="text-white/50">Shipped 3 client-facing modules with Cursor AI & Firebase Studio, cut iteration time by 40%.</p>
            </div>
            <div className="border-l-2 border-blue-400 pl-3">
              <p className="font-bold text-white">Vaidsys Technologies <span className="text-blue-400">[Apr 2026 – May 2026]</span></p>
              <p className="text-white/70">Full-Stack Development Intern</p>
              <p className="text-white/50">Engineered TaskFlow multi-tenant workspace architecture and drag-and-drop kanban events.</p>
            </div>
          </div>
        );
        break;

      case 'resume':
      case 'cv':
        output = (
          <div className="text-xs text-emerald-400">
            Downloading official resume PDF... Check your browser downloads.
          </div>
        );
        toast('Resume Download Initiated', 'Fetching Yashveer-Singh-Resume.pdf', 'success');
        const link = document.createElement('a');
        link.href = '/api/resume?download=1';
        link.download = 'Yashveer-Singh-Resume.pdf';
        link.click();
        break;

      case 'contact':
      case 'email':
        output = (
          <div className="space-y-1 text-xs py-1">
            <p><span className="text-[var(--cyan)] font-bold">Email:</span> work.yashveersingh@gmail.com</p>
            <p><span className="text-[var(--cyan)] font-bold">Phone:</span> +91 8873394750</p>
            <p><span className="text-[var(--cyan)] font-bold">LinkedIn:</span> linkedin.com/in/yashveer-singh-41bb36280</p>
            <p><span className="text-[var(--cyan)] font-bold">GitHub:</span> github.com/Yashveersir</p>
          </div>
        );
        break;

      case 'whoami':
        output = <p className="text-xs text-white/80">guest@yashveer-portfolio (Permission level: read-only guest)</p>;
        break;

      case 'date':
        output = <p className="text-xs text-white/80">{new Date().toString()}</p>;
        break;

      case 'clear':
      case 'cls':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
      case 'quit':
        setIsOpen(false);
        setInputVal('');
        return;

      case 'sudo':
        if (arg.includes('hire') || arg.includes('contact')) {
          output = (
            <p className="text-xs text-emerald-400 font-bold">
              [ACCESS GRANTED] High priority hire channel initiated! Redirecting to contact section...
            </p>
          );
          setTimeout(() => {
            setIsOpen(false);
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }, 1000);
        } else if (arg.includes('rm') || arg.includes('delete')) {
          output = (
            <p className="text-xs text-red-400 font-bold">
              Operation denied: Yashveer&apos;s infrastructure is containerized and immutable.
            </p>
          );
        } else {
          output = (
            <p className="text-xs text-amber-400">
              User is not in the sudoers file. This incident will be reported to Yashveer Singh.
            </p>
          );
        }
        break;

      default:
        output = (
          <p className="text-xs text-red-400">
            command not found: {trimmed}. Type <span className="text-[var(--cyan)] underline cursor-pointer" onClick={() => executeCommand('help')}>&apos;help&apos;</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (enteredCommands.length > 0) {
        const nextIndex = cmdIndex === -1 ? enteredCommands.length - 1 : Math.max(0, cmdIndex - 1);
        setCmdIndex(nextIndex);
        setInputVal(enteredCommands[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIndex !== -1) {
        const nextIndex = cmdIndex + 1;
        if (nextIndex < enteredCommands.length) {
          setCmdIndex(nextIndex);
          setInputVal(enteredCommands[nextIndex]);
        } else {
          setCmdIndex(-1);
          setInputVal('');
        }
      }
    }
  };

  return (
    <>
      {/* Floating Bottom Pill Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--cyan)]/30 bg-[#04060C]/90 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6),0_0_15px_rgba(34,211,238,0.2)] hover:border-[var(--cyan)] hover:shadow-[0_0_25px_rgba(34,211,238,0.35)] text-white text-xs font-mono transition-all group"
          aria-label="Toggle developer terminal (Ctrl + `)"
          title="Toggle Terminal (Ctrl + `)"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--cyan)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--cyan)]"></span>
          </span>
          <TerminalIcon size={14} className="text-[var(--cyan)] group-hover:rotate-12 transition-transform" />
          <span className="font-bold tracking-wider">Terminal</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.2 rounded bg-white/10 text-[9px] text-white/60 font-mono">
            ^`
          </kbd>
        </motion.button>
      </div>

      {/* Terminal Window Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div 
            className="fixed inset-0 z-[160] flex items-end sm:items-center justify-center p-2 sm:p-6 pointer-events-none"
            data-lenis-prevent="true"
          >
            {/* Click-outside backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#020408]/60 backdrop-blur-sm pointer-events-auto"
            />

            {/* Window Container */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              data-lenis-prevent="true"
              className={`relative pointer-events-auto w-full transition-all duration-300 rounded-2xl sm:rounded-3xl border border-[var(--cyan)]/30 bg-[#04060C]/95 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_40px_rgba(34,211,238,0.15)] flex flex-col overflow-hidden ${
                isMaximized ? 'h-[92vh] max-w-6xl' : 'h-[500px] max-w-3xl'
              }`}
            >
              {/* Subtle blueprint grid overlay */}
              <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />

              {/* Terminal Window Titlebar */}
              <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02] select-none">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors flex items-center justify-center group"
                    aria-label="Close terminal"
                  >
                    <X size={8} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors flex items-center justify-center group"
                    aria-label="Minimize terminal"
                  >
                    <Minus size={8} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
                  </button>
                  <button
                    onClick={() => setIsMaximized(!isMaximized)}
                    className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors flex items-center justify-center group"
                    aria-label="Maximize terminal"
                  >
                    <Square size={8} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                  <TerminalIcon size={13} className="text-[var(--cyan)]" />
                  <span>yashveer@almalinux:~ (zsh)</span>
                </div>

                <div className="text-[10px] font-mono text-white/30 hidden sm:block">
                  bash 5.2.26
                </div>
              </div>

              {/* Terminal Output Area */}
              <div
                ref={terminalBodyRef}
                data-lenis-prevent="true"
                onWheel={(e) => e.stopPropagation()}
                onClick={() => inputRef.current?.focus()}
                className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4 font-mono text-xs cert-scrollbar relative z-10 select-text"
              >
                {history.map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    {item.command !== 'init' && (
                      <div className="flex items-center gap-2 text-white/50">
                        <span className="text-[var(--cyan)] font-bold">yashveer@portfolio:~$</span>
                        <span className="text-white font-semibold">{item.command}</span>
                      </div>
                    )}
                    <div className="pl-0 sm:pl-2">{item.output}</div>
                  </div>
                ))}

                {/* Live Input Line */}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-[var(--cyan)] font-bold shrink-0">yashveer@portfolio:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                    className="flex-1 bg-transparent text-white border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 shadow-none ring-0 font-mono text-xs caret-[var(--cyan)]"
                  />
                  <CornerDownLeft size={12} className="text-white/30 shrink-0" />
                </div>
                <div ref={terminalEndRef} />
              </div>

              {/* Bottom Quick Command Pills */}
              <div className="relative z-10 px-4 py-2.5 border-t border-white/5 bg-black/40 flex items-center gap-2 overflow-x-auto scrollbar-hide text-[10px] font-mono select-none">
                <span className="text-white/30 shrink-0 uppercase tracking-widest text-[9px]">Try:</span>
                {['neofetch', 'ai', 'skills', 'projects', 'experience', 'resume', 'contact', 'clear'].map((c) => (
                  <button
                    key={c}
                    onClick={() => executeCommand(c)}
                    className={`px-2.5 py-1 rounded-lg border transition-colors shrink-0 ${
                      c === 'ai'
                        ? 'border-purple-500/40 bg-purple-500/15 text-purple-300 hover:bg-purple-500/30 hover:text-white'
                        : 'border-white/10 bg-white/5 hover:border-[var(--cyan)]/40 hover:bg-[var(--cyan)]/10 text-white/60 hover:text-white'
                    }`}
                  >
                    {c === 'ai' ? '🤖 ai' : c}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
