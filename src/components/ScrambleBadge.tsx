'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const CHARS = '01#@$%&*<>[]{}~+=XYZ';

export default function ScrambleBadge({
  text,
  className = '',
  scrambleOnView = true,
}: {
  text: string;
  className?: string;
  scrambleOnView?: boolean;
}) {
  const [displayText, setDisplayText] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startScramble = () => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '/') return char;
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
      iteration += 1 / 2;
    }, 25);
  };

  useEffect(() => {
    if (scrambleOnView && isInView) {
      startScramble();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isInView, scrambleOnView]);

  return (
    <span
      ref={ref}
      onMouseEnter={startScramble}
      className={`cursor-default select-none transition-colors duration-300 ${className}`}
      aria-label={text}
    >
      {displayText}
    </span>
  );
}
