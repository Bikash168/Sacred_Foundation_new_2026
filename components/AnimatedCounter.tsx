'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

export default function AnimatedCounter({
  value,
  durationMs = 1300
}: AnimatedCounterProps) {
  const numericMatch = value.match(/^([\d,]+)(.*)$/);
  const targetNum = numericMatch
    ? parseInt(numericMatch[1].replace(/,/g, ''), 10)
    : 0;
  const suffix = numericMatch ? numericMatch[2] : '';

  const [displayValue, setDisplayValue] = useState<string>(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !numericMatch || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const start = performance.now();

            const tick = (now: number) => {
              const progress = Math.min((now - start) / durationMs, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(targetNum * eased);
              setDisplayValue(`${current.toLocaleString('en-US')}${suffix}`);

              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplayValue(value);
              }
            };

            requestAnimationFrame(tick);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [durationMs, hasAnimated, numericMatch, suffix, targetNum, value]);

  return <span ref={ref}>{displayValue}</span>;
}
