'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  RefreshCw, 
  ExternalLink, 
  Copy, 
  Check, 
  Terminal as TerminalIcon,
  Briefcase,
  Code2,
  FileText,
  Mail,
  ArrowUpRight
} from 'lucide-react';
import { toast } from './Toast';
import { openTerminal } from './Terminal';
import { openCommandPalette } from './CommandPalette';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  actions?: {
    label: string;
    action: () => void;
    icon?: any;
    external?: boolean;
  }[];
}

export function openAIChat(initialPrompt?: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('open-portfolio-ai-chat', { detail: { prompt: initialPrompt } })
    );
  }
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initial welcome message
  const initialGreeting: ChatMessage = useMemo(() => ({
    id: 'welcome-1',
    sender: 'ai',
    text: `Hello! 👋 I'm **Yashveer's AI Copilot**.\n\nI can answer questions about his **work experience, top projects, technical stack, certifications**, or help you get in touch to hire him. How can I assist you today?`,
    timestamp: 'Just now',
    actions: [
      {
        label: '🚀 View Projects',
        action: () => {
          setIsOpen(false);
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        label: '📄 Download Resume',
        action: () => {
          window.open('/resume.pdf', '_blank');
        },
        icon: FileText,
        external: true
      },
      {
        label: '📬 Contact Yashveer',
        action: () => {
          setIsOpen(false);
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    ]
  }), []);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([initialGreeting]);
    }
  }, [initialGreeting, messages.length]);

  // Global toggle listeners: Ctrl + / or CustomEvent
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      if (customEvent.detail?.prompt) {
        setTimeout(() => handleSendMessage(customEvent.detail.prompt), 200);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-portfolio-ai-chat', handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-portfolio-ai-chat', handleCustomOpen);
    };
  }, [isOpen]);

  // Prevent Lenis / Body scroll interference when chat is focused
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const copyResponse = (text: string, id: string) => {
    // Strip markdown formatting for clean clipboard text
    const clean = text.replace(/[*_~`]/g, '');
    navigator.clipboard.writeText(clean);
    setCopiedId(id);
    toast('Copied AI response to clipboard', '', 'success');
    setTimeout(() => setCopiedId(null), 1500);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'reset-' + Date.now(),
        sender: 'ai',
        text: 'Chat history cleared. What would you like to explore next about Yashveer?',
        timestamp: 'Just now'
      }
    ]);
  };

  // Quick suggestion prompts
  const suggestions = [
    { label: '👋 Who is Yashveer?', query: 'Who is Yashveer Singh?' },
    { label: '💼 Work Experience', query: 'Tell me about Yashveer’s work experience.' },
    { label: '🚀 Top Projects', query: 'What are Yashveer’s top featured projects?' },
    { label: '⚡ Tech Stack', query: 'What skills and technologies does Yashveer use?' },
    { label: '📜 Certifications', query: 'What certifications does he hold?' },
    { label: '📬 Hire / Contact', query: 'How can I hire or contact Yashveer?' }
  ];

  // Core Knowledge Engine: Generates rich answers based on exact portfolio data
  const generateAIResponse = (query: string): { text: string; actions?: ChatMessage['actions'] } => {
    const q = query.toLowerCase().trim();

    // 1. Identity & About
    if (
      q.includes('who is') || 
      q.includes('about') || 
      q.includes('kaun hai') || 
      q.includes('introduce') || 
      q.includes('bio') || 
      q.includes('background') ||
      q.includes('yourself')
    ) {
      return {
        text: `**Yashveer Singh** is a **Full-Stack Software Engineer & Generative AI Specialist** based in Burdwan, West Bengal, India.\n\n` +
          `• **Current Role**: Team Lead & Full Stack Developer Intern at **Obrive Industries**, managing real-time GPS tracking (NestJS, Redis, Socket.IO) and multi-LLM swarm architecture.\n` +
          `• **Core Focus**: High-throughput distributed backends, modern React/Next.js frontend systems, and GenAI pipelines.\n` +
          `• **Education**: Computer Science Engineering with an **8.6 CGPA**.\n` +
          `• **Achievements**: 200+ routes engineered for high-traffic sites, zero-downtime Linux deployments, and active mentor to 20+ students at CodeBird.`,
        actions: [
          {
            label: '🚀 View Projects',
            action: () => {
              setIsOpen(false);
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }
          },
          {
            label: '⚡ See Skills',
            action: () => {
              setIsOpen(false);
              document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        ]
      };
    }

    // 2. Experience / Internships
    if (
      q.includes('experience') || 
      q.includes('intern') || 
      q.includes('job') || 
      q.includes('work') || 
      q.includes('obrive') || 
      q.includes('uptoskills') || 
      q.includes('vaidsys') || 
      q.includes('yuga yatra')
    ) {
      return {
        text: `Here is a breakdown of **Yashveer's Professional Experience**:\n\n` +
          `1. **Obrive Industries Private Limited** (Sep 2026 – Present)\n` +
          `   • *Role*: Full Stack Developer Intern, Team Lead\n` +
          `   • *Work*: Leading OB-Map GPS ingestion with **NestJS, Socket.IO, Redis**. Built ObPark backend with PostgreSQL. Architected Brain swarm (multi-LLM key rotation + Razorpay). Managed zero-downtime AlmaLinux VPS deployments.\n\n` +
          `2. **Uptoskills** (May 2026 – Aug 2026)\n` +
          `   • *Role*: Full Stack Developer Intern\n` +
          `   • *Work*: Built scalable web modules, responsive frontends, and validated REST API pipelines with modern frameworks.\n\n` +
          `3. **Yuga Yatra Retail (OPC) Pvt. Ltd.** (Apr 2026 – Jun 2026)\n` +
          `   • *Role*: Software Developer Intern\n` +
          `   • *Work*: Shipped 3 client-facing modules using Cursor AI & Firebase Studio; reduced iteration cycles by 40%.\n\n` +
          `4. **Vaidsys Technologies** (Apr 2026 – May 2026)\n` +
          `   • *Role*: Full-Stack Development Intern\n` +
          `   • *Work*: Built **TaskFlow** — real-time multi-tenant Kanban management platform with WebSocket synchronization.\n\n` +
          `5. **CodeBird Coding Club** (Ongoing)\n` +
          `   • *Role*: Peer Mentor\n` +
          `   • *Work*: Mentored 20+ students in Data Structures, Algorithms, and MERN stack development.`,
        actions: [
          {
            label: '💼 Jump to Experience Section',
            action: () => {
              setIsOpen(false);
              document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        ]
      };
    }

    // 3. Projects
    if (
      q.includes('project') || 
      q.includes('present ai') || 
      q.includes('taskflow') || 
      q.includes('green valley') || 
      q.includes('ledger') || 
      q.includes('kam') || 
      q.includes('kaam')
    ) {
      return {
        text: `Here are Yashveer’s **Top Featured Projects**:\n\n` +
          `1. **Present AI** (AI Video Pipeline & Coaching Platform)\n` +
          `   • Uses FFmpeg.wasm, Whisper speech-to-text, MediaPipe gaze/emotion tracking, and Gemini API for presenter scoring.\n` +
          `   • [Live Demo](https://presentai-eval-yash2026.web.app/) • [GitHub Repo](https://github.com/Yashveersir/AI-Presentation-Evaluator)\n\n` +
          `2. **TaskFlow** (Real-Time Multi-Tenant Kanban System)\n` +
          `   • Sub-100ms real-time collaboration with Socket.IO, Docker CI/CD, and JWT workspace isolation.\n` +
          `   • [Live Demo](https://task-manager-theta-ten-91.vercel.app/) • [GitHub Repo](https://github.com/Yashveersir/Task-Manager)\n\n` +
          `3. **Green Valley Farm** (E-Commerce Platform)\n` +
          `   • OTP passwordless authentication, Razorpay & UPI integration, atomic database locks (+35% perf gain).\n` +
          `   • [Live Site](https://www.green-valley-farm.online/) • [GitHub Repo](https://github.com/Yashveersir/green-valley-farm)\n\n` +
          `4. **Ledger System** (Financial REST API)\n` +
          `   • High-security ledger with MongoDB ACID transactions, bcrypt hashing, and automated email notifications.\n` +
          `   • [GitHub Repo](https://github.com/Yashveersir/Backend-Ledger)`,
        actions: [
          {
            label: '📂 Browse All Projects',
            action: () => {
              setIsOpen(false);
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        ]
      };
    }

    // 4. Skills & Tech Stack
    if (
      q.includes('skill') || 
      q.includes('stack') || 
      q.includes('tech') || 
      q.includes('language') || 
      q.includes('framework') || 
      q.includes('backend') || 
      q.includes('frontend') || 
      q.includes('react') || 
      q.includes('next') || 
      q.includes('node') || 
      q.includes('python')
    ) {
      return {
        text: `Yashveer's **Technical Stack & Arsenal**:\n\n` +
          `• **Backend & APIs**: Node.js, NestJS, Express.js, Socket.IO, REST APIs, Microservices, JWT Auth, OAuth 2.0\n` +
          `• **Frontend**: React.js, Next.js 15 (App Router), TypeScript, JavaScript, Tailwind CSS, Vite, Framer Motion, Three.js\n` +
          `• **Databases & Cache**: PostgreSQL, MongoDB, Redis, Prisma, Firebase\n` +
          `• **DevOps & Cloud**: Docker, GitHub Actions CI/CD, AlmaLinux / Ubuntu VPS, Nginx, PM2, Vercel\n` +
          `• **AI & Media**: Gemini API, Whisper API, MediaPipe, FFmpeg, LangChain, Multi-LLM Swarm Architectures\n` +
          `• **Programming Languages**: TypeScript, JavaScript, Python, C++, C, SQL`,
        actions: [
          {
            label: '⚡ Inspect Stack Visually',
            action: () => {
              setIsOpen(false);
              document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        ]
      };
    }

    // 5. Contact & Hiring
    if (
      q.includes('hire') || 
      q.includes('contact') || 
      q.includes('email') || 
      q.includes('phone') || 
      q.includes('call') || 
      q.includes('whatsapp') || 
      q.includes('reach') || 
      q.includes('available') || 
      q.includes('freelance') || 
      q.includes('salary') || 
      q.includes('interview')
    ) {
      return {
        text: `**Yashveer is currently available for full-time software engineering roles and selected freelance projects.**\n\n` +
          `You can reach out directly via:\n` +
          `• **Email**: [work.yashveersingh@gmail.com](mailto:work.yashveersingh@gmail.com)\n` +
          `• **Phone / WhatsApp**: [+91 8873394750](tel:+918873394750)\n` +
          `• **LinkedIn**: [linkedin.com/in/yashveer-singh-41bb36280](https://www.linkedin.com/in/yashveer-singh-41bb36280)\n` +
          `• **GitHub**: [github.com/Yashveersir](https://github.com/Yashveersir)\n` +
          `• **Location**: Burdwan, West Bengal, India (Open to remote worldwide & on-site)`,
        actions: [
          {
            label: '✉️ Send Message Now',
            action: () => {
              setIsOpen(false);
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }
          },
          {
            label: '💬 Chat on WhatsApp',
            action: () => {
              window.open('https://wa.me/918873394750?text=Hi%20Yashveer,%20I%20reviewed%20your%20portfolio!', '_blank');
            },
            external: true
          }
        ]
      };
    }

    // 6. Resume
    if (q.includes('resume') || q.includes('cv') || q.includes('pdf')) {
      return {
        text: `You can view and download Yashveer's updated **Software Engineering Resume** directly below:\n\n` +
          `• Verified credentials, academic scores (8.6 CGPA), and full enterprise project breakdown included.`,
        actions: [
          {
            label: '📄 Open Resume (PDF)',
            action: () => window.open('/resume.pdf', '_blank'),
            external: true
          }
        ]
      };
    }

    // 7. Certifications
    if (q.includes('cert') || q.includes('credential') || q.includes('ibm') || q.includes('anthropic') || q.includes('google')) {
      return {
        text: `Yashveer holds prestigious certifications across **Cybersecurity, AI, and Full-Stack Engineering**:\n\n` +
          `• **IBM SkillsBuild**: Getting Started with Cybersecurity\n` +
          `• **Google Cloud**: Introduction to Generative AI Studio\n` +
          `• **Anthropic**: Claude API, Model Context Protocol (MCP), Subagents, Agent Skills, Computer Use\n` +
          `• **Uptoskills**: Full Stack Developer Internship Credential\n` +
          `• **Machine Learning Using Python**: Certified Course`,
        actions: [
          {
            label: '📜 View All Certificates',
            action: () => {
              setIsOpen(false);
              document.querySelector('#certifications')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        ]
      };
    }

    // 8. Greetings / Casual
    if (q === 'hi' || q === 'hello' || q === 'hey' || q === 'sup' || q === 'namaste' || q === 'hola') {
      return {
        text: `Hello there! 👋 Glad to connect with you. How can I help you learn more about Yashveer's engineering work today?\n\nFeel free to ask about his **projects**, **internships at Obrive & Vaidsys**, or **schedule a conversation**.`,
        actions: [
          {
            label: '🚀 See Best Projects',
            action: () => {
              setIsOpen(false);
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }
          },
          {
            label: '💼 Check Experience',
            action: () => {
              setIsOpen(false);
              document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        ]
      };
    }

    // Default Fallback
    return {
      text: `Thanks for asking! I'm trained on **Yashveer Singh's engineering portfolio**.\n\n` +
        `You can ask me specific questions like:\n` +
        `• *"What are Yashveer's top projects?"*\n` +
        `• *"Tell me about his work at Obrive Industries"*\n` +
        `• *"What is his core backend and frontend stack?"*\n` +
        `• *"How can I get in touch to interview or hire him?"*`,
      actions: [
        {
          label: '💻 Open Terminal CLI',
          action: () => {
            setIsOpen(false);
            openTerminal();
          }
        },
        {
          label: '⌘ Open Command Palette',
          action: () => {
            setIsOpen(false);
            openCommandPalette();
          }
        }
      ]
    };
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    try {
      // 1. Try Live Server AI (Groq primary -> Gemini fallback)
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          // Derive contextual actions based on text keywords
          const localFallback = generateAIResponse(text);
          const aiMsg: ChatMessage = {
            id: 'ai-' + Date.now(),
            sender: 'ai',
            text: data.reply,
            timestamp: 'Just now',
            actions: localFallback.actions,
          };
          setMessages((prev) => [...prev, aiMsg]);
          setIsTyping(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Live API unavailable, using local intelligence engine:', err);
    }

    // 2. Seamless local fallback if live API is unavailable
    const response = generateAIResponse(text);
    const aiMsg: ChatMessage = {
      id: 'ai-' + Date.now(),
      sender: 'ai',
      text: response.text,
      timestamp: 'Just now',
      actions: response.actions
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Helper to render formatted markdown-like text
  const renderFormattedText = (content: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-1.5 leading-relaxed text-xs sm:text-[13px]">
        {lines.map((line, idx) => {
          if (!line.trim()) return <div key={idx} className="h-1" />;

          // Parse bullet point
          const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');
          const cleanLine = isBullet ? line.replace(/^[•\-]\s*/, '') : line;

          // Replace markdown bold, links, code
          const parts = cleanLine.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\)|\`.*?\`)/g);

          const renderedLine = parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="text-white font-semibold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('`') && part.endsWith('`')) {
              return (
                <code key={pIdx} className="px-1.5 py-0.5 rounded bg-white/10 text-[var(--cyan)] font-mono text-[11px]">
                  {part.slice(1, -1)}
                </code>
              );
            }
            const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
            if (linkMatch) {
              return (
                <a
                  key={pIdx}
                  href={linkMatch[2]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--cyan)] hover:underline inline-flex items-center gap-0.5 font-medium"
                >
                  {linkMatch[1]}
                  <ArrowUpRight size={11} className="inline opacity-70" />
                </a>
              );
            }
            return part;
          });

          if (isBullet) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="text-[var(--cyan)] shrink-0">•</span>
                <span className="text-white/80">{renderedLine}</span>
              </div>
            );
          }

          return (
            <p key={idx} className="text-white/80">
              {renderedLine}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <>
      {/* ============================================================ */}
      {/* FLOATING TRIGGER BUTTON — DOCKED TO BOTTOM LEFT AS REQUESTED */}
      {/* ============================================================ */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-purple-500/30 bg-[#04060C]/90 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6),0_0_18px_rgba(168,85,247,0.25)] hover:border-purple-400 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] text-white text-xs font-mono transition-all group"
          aria-label="Toggle AI Portfolio Copilot (Ctrl + /)"
          title="Ask Yashveer's AI Assistant (Ctrl + /)"
        >
          {/* Active Glowing Pulse Radar */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span>
          </span>

          <Sparkles size={14} className="text-purple-400 group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-bold tracking-wider text-white">Ask AI</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.2 rounded bg-white/10 text-[9px] text-white/60 font-mono">
            ^/
          </kbd>
        </motion.button>
      </div>

      {/* ============================================================ */}
      {/* AI CHATBOT WINDOW DIALOG — DOCKED ON THE LEFT SIDE           */}
      {/* ============================================================ */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[160] flex items-end sm:items-end justify-start p-3 sm:p-6 pointer-events-none"
            data-lenis-prevent="true"
          >
            {/* Click-outside backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#020408]/65 backdrop-blur-sm pointer-events-auto"
            />

            {/* Chatbot Window Container (Left-aligned) */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              data-lenis-prevent="true"
              className="relative pointer-events-auto w-full sm:w-[440px] md:w-[470px] h-[580px] max-h-[82vh] rounded-3xl border border-purple-500/30 bg-[#050813]/95 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_40px_rgba(168,85,247,0.2)] flex flex-col overflow-hidden sm:mb-14 sm:ml-2"
            >
              {/* Subtle blueprint grid overlay */}
              <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />

              {/* Chat Titlebar Header */}
              <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02] select-none">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600/30 to-[var(--cyan)]/30 border border-purple-500/40 text-purple-300">
                    <Bot size={16} />
                    <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#050813]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white font-syne tracking-wide">
                        Yashveer AI Copilot
                      </span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30">
                        v2.4
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                      Live Portfolio Brain
                    </span>
                  </div>
                </div>

                {/* Window Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={clearChat}
                    className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                    title="Clear Chat History"
                    aria-label="Clear Chat History"
                  >
                    <RefreshCw size={13} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-red-500/20 hover:text-red-300 transition-colors"
                    title="Close Assistant"
                    aria-label="Close Assistant"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Messages Body */}
              <div
                ref={chatBodyRef}
                data-lenis-prevent="true"
                onWheel={(e) => e.stopPropagation()}
                className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3.5 cert-scrollbar relative z-10 select-text"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1.5`}
                  >
                    <div
                      className={`max-w-[88%] p-3.5 rounded-2xl relative group ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none shadow-md'
                          : 'bg-white/[0.04] border border-white/10 text-white rounded-bl-none shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                      }`}
                    >
                      {/* Copy response action on AI message hover */}
                      {msg.sender === 'ai' && (
                        <button
                          onClick={() => copyResponse(msg.text, msg.id)}
                          className="absolute top-2 right-2 p-1 rounded bg-black/40 text-white/40 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Copy response"
                        >
                          {copiedId === msg.id ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                        </button>
                      )}

                      {/* Formatted Text */}
                      {renderFormattedText(msg.text)}

                      {/* Action Chips attached to AI message */}
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                          {msg.actions.map((act, i) => (
                            <button
                              key={i}
                              onClick={act.action}
                              className="px-2.5 py-1 rounded-lg bg-purple-500/15 hover:bg-purple-500/30 text-purple-300 hover:text-white border border-purple-500/30 text-[11px] font-mono flex items-center gap-1 transition-all"
                            >
                              <span>{act.label}</span>
                              {act.external ? <ArrowUpRight size={11} /> : null}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <span className="text-[10px] text-white/30 font-mono px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2 p-3 max-w-[120px] rounded-2xl bg-white/[0.04] border border-white/10 rounded-bl-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Carousel Pills */}
              <div className="relative z-10 px-3 py-2 border-t border-white/5 bg-black/30 flex items-center gap-1.5 overflow-x-auto scrollbar-hide select-none text-[10px] font-mono">
                <span className="text-white/30 shrink-0 uppercase tracking-widest text-[9px] mr-0.5">Ask:</span>
                {suggestions.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(item.query)}
                    className="px-2.5 py-1 rounded-full border border-white/10 bg-white/5 hover:border-purple-400/50 hover:bg-purple-500/10 text-white/70 hover:text-white transition-all shrink-0"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="relative z-10 p-3 border-t border-white/10 bg-[#020409]/80 flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask anything about Yashveer..."
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  className="flex-1 bg-white/[0.04] text-white placeholder-white/35 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 shadow-none ring-0 font-dm-sans transition-all"
                />

                <motion.button
                  onClick={() => handleSendMessage()}
                  disabled={!inputVal.trim() || isTyping}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                    inputVal.trim() && !isTyping
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : 'bg-white/5 text-white/30 cursor-not-allowed'
                  }`}
                  aria-label="Send message"
                >
                  <Send size={14} />
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
