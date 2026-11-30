'use client';

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const Meteors = ({
  number = 20,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<React.CSSProperties>>([]);

  useEffect(() => {
    // Generate styles on client to avoid hydration mismatch
    const styles = new Array(number).fill(true).map(() => ({
      top: 0,
      left: `${Math.floor(Math.random() * 800 - 200)}px`,
      animationDelay: `${Math.random() * 1.5 + 0.2}s`,
      animationDuration: `${Math.floor(Math.random() * 8 + 3)}s`,
    }));
    setMeteorStyles(styles);
  }, [number]);

  return (
    <>
      {meteorStyles.map((style, idx) => (
        <span
          key={"meteor" + idx}
          style={style}
          className={cn(
            "pointer-events-none absolute h-0.5 w-0.5 rounded-[9999px] bg-[var(--cyan)] shadow-[0_0_0_1px_rgba(34,211,238,0.2)] rotate-[215deg] animate-meteor-effect",
            "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[60px] before:h-[1px] before:bg-gradient-to-r before:from-[var(--cyan)] before:to-transparent",
            className
          )}
        />
      ))}
    </>
  );
};
