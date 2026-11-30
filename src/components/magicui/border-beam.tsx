'use client';

import { cn } from "@/lib/utils";
import { motion, Transition } from "framer-motion";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  initialOffset?: number;
  reverse?: boolean;
  transition?: Transition;
  borderWidth?: number;
}

export const BorderBeam = ({
  className,
  size = 200,
  duration = 15,
  delay = 0,
  colorFrom = "#22d3ee",
  colorTo = "#818cf8",
  initialOffset = 0,
  reverse = false,
  transition,
  borderWidth = 1.5,
}: BorderBeamProps) => {
  return (
    <div
      style={
        {
          "--size": size,
          "--duration": duration,
          "--delay": delay,
          "--color-from": colorFrom,
          "--color-to": colorTo,
          "--border-width": borderWidth,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]",
        "![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(#fff,#fff)]",
        className,
      )}
    >
      <motion.div
        className={cn(
          "absolute aspect-square",
          "inset-auto [background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)]",
          "[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]"
        )}
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={
          transition || {
            repeat: Infinity,
            ease: "linear",
            duration: duration,
            delay: delay,
          }
        }
      />
    </div>
  );
};
