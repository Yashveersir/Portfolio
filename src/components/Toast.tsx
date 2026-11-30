'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info';
}

let toastListeners: Array<(msg: ToastMessage) => void> = [];

export function toast(title: string, description?: string, type: 'success' | 'info' = 'success') {
  const msg: ToastMessage = {
    id: `${Date.now()}-${Math.random()}`,
    title,
    description,
    type,
  };
  toastListeners.forEach((listener) => listener(msg));
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handler = (msg: ToastMessage) => {
      setToasts((prev) => [...prev.slice(-2), msg]); // Keep max 3 toasts
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== msg.id));
      }, 3000);
    };

    toastListeners.push(handler);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== handler);
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed top-20 right-6 z-[200] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="pointer-events-auto min-w-[280px] max-w-sm rounded-2xl border border-white/10 bg-[#04060C]/90 backdrop-blur-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.6)] flex items-start gap-3 relative overflow-hidden"
          >
            {/* Ambient edge glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--cyan)]/10 via-transparent to-transparent pointer-events-none" />
            <div className="h-full w-1 absolute left-0 top-0 bg-[var(--cyan)] shadow-[0_0_10px_var(--cyan)]" />

            <div className="mt-0.5 shrink-0 text-[var(--cyan)]">
              {t.type === 'success' ? <CheckCircle2 size={18} /> : <Info size={18} />}
            </div>

            <div className="flex-1 min-w-0 pr-2">
              <p className="text-xs font-bold text-white font-syne tracking-wide">{t.title}</p>
              {t.description && (
                <p className="text-[11px] text-white/60 font-dm-sans mt-0.5 leading-relaxed truncate">
                  {t.description}
                </p>
              )}
            </div>

            <button
              onClick={() => removeToast(t.id)}
              className="text-white/40 hover:text-white transition-colors p-1"
              aria-label="Close notification"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
