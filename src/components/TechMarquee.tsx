'use client';

import { Marquee } from './magicui/marquee';
import { 
  Cpu, 
  Terminal, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Globe2, 
  Database, 
  Sparkles, 
  Server, 
  Workflow 
} from 'lucide-react';

const TECH_ITEMS_ROW1 = [
  { name: 'NestJS', role: 'Backend Framework', icon: Server, color: '#e0234e' },
  { name: 'Docker', role: 'Containerization', icon: Layers, color: '#2496ed' },
  { name: 'React 19', role: 'Frontend Architecture', icon: Globe2, color: '#22d3ee' },
  { name: 'Next.js 15', role: 'Full-Stack SSR', icon: Zap, color: '#ffffff' },
  { name: 'Redis', role: 'Caching & Streams', icon: Database, color: '#dc2626' },
  { name: 'PostgreSQL', role: 'Relational DB', icon: Database, color: '#336791' },
  { name: 'Socket.IO', role: 'Real-Time Sync', icon: Cpu, color: '#010101' },
  { name: 'TypeScript', role: 'Type Safety', icon: Terminal, color: '#3178c6' },
  { name: 'Python', role: 'AI & Data Scripts', icon: Terminal, color: '#3776ab' },
  { name: 'MongoDB', role: 'Document DB', icon: Database, color: '#47a248' },
];

const TECH_ITEMS_ROW2 = [
  { name: 'Real-Time GPS Tracking', desc: 'Sub-100ms Ingestion', icon: Zap },
  { name: 'Multi-LLM Swarms', desc: 'Key Rotation & Evals', icon: Sparkles },
  { name: 'Zero-Downtime Deployments', desc: 'Nginx + PM2 on Linux', icon: ShieldCheck },
  { name: 'Optimistic UI', desc: 'WebSocket Reconciliation', icon: Workflow },
  { name: 'WASM & FFmpeg.wasm', desc: 'Client Media Pipeline', icon: Cpu },
  { name: 'ACID Transactions', desc: 'PostgreSQL Atomic Locks', icon: Database },
  { name: 'Multi-Tenant Workspaces', desc: 'JWT Data Isolation', icon: Layers },
  { name: 'AlmaLinux VPS', desc: 'Production Ops', icon: Terminal },
];

export default function TechMarquee() {
  return (
    <div className="relative w-full py-12 overflow-hidden bg-transparent border-y border-white/5 my-8">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--cyan)]/[0.02] via-purple-500/[0.02] to-transparent pointer-events-none" />

      {/* Row 1: Technologies (LTR) */}
      <Marquee pauseOnHover className="[--duration:35s]">
        {TECH_ITEMS_ROW1.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-2xl border border-white/10 bg-[#060913]/70 backdrop-blur-md hover:border-[var(--cyan)]/40 hover:bg-[var(--cyan)]/5 transition-all duration-300 group select-none"
            >
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Icon size={14} className="text-[var(--cyan)]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white font-syne tracking-wide group-hover:text-[var(--cyan)] transition-colors">
                  {item.name}
                </span>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
                  {item.role}
                </span>
              </div>
            </div>
          );
        })}
      </Marquee>

      {/* Row 2: Capabilities & Systems (RTL) */}
      <Marquee reverse pauseOnHover className="[--duration:40s] mt-3">
        {TECH_ITEMS_ROW2.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-2xl border border-white/5 bg-[#04060C]/50 backdrop-blur-md hover:border-purple-400/40 hover:bg-purple-500/5 transition-all duration-300 group select-none"
            >
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Icon size={14} className="text-purple-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-white/90 font-syne tracking-wide group-hover:text-purple-300 transition-colors">
                  {item.name}
                </span>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
                  {item.desc}
                </span>
              </div>
            </div>
          );
        })}
      </Marquee>

      {/* Left and Right Edge Gradient Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[var(--bg)] to-transparent" />
    </div>
  );
}
