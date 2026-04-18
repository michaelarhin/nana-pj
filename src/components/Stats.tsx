import { useEffect, useRef, useState } from 'react';

type StatsProps = {
  stats: Array<{ value: string; label: string }>;
};

type ParsedStat = {
  target: number;
  unit: '' | 'K' | 'M' | 'B';
  plus: boolean;
};

function parseStatValue(value: string): ParsedStat | null {
  const trimmed = value.trim();
  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(K|M|B)?\s*(\+)?$/i);
  if (!match) return null;
  const target = Number.parseFloat(match[1]);
  if (!Number.isFinite(target)) return null;
  const unit = (match[2]?.toUpperCase() ?? '') as '' | 'K' | 'M' | 'B';
  const plus = Boolean(match[3]);
  return { target, unit, plus };
}

function formatAnimated(n: number, parsed: ParsedStat): string {
  const rounded = Math.round(n);
  const core = `${rounded}${parsed.unit}`;
  return parsed.plus ? `${core}+` : core;
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function AnimatedStatValue({ value }: { value: string }) {
  const parsed = parseStatValue(value);
  const [display, setDisplay] = useState(() => {
    const p = parseStatValue(value);
    if (!p) return value;
    return formatAnimated(0, p);
  });

  useEffect(() => {
    const p = parseStatValue(value);
    if (!p) {
      setDisplay(value);
      return;
    }

    setDisplay(formatAnimated(0, p));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplay(formatAnimated(p.target, p));
      return;
    }

    const durationMs = 1600;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = easeOutCubic(t);
      const current = p.target * eased;
      setDisplay(formatAnimated(current, p));
      if (t < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  if (!parsed) {
    return <span>{value}</span>;
  }

  return <span>{display}</span>;
}

export default function Stats({ stats }: StatsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0d9b6e] py-14 dark:bg-[#0a7d58]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-white/20">
          {stats.map((s) => (
            <div key={s.label} className="text-center px-6">
              <p className="text-4xl md:text-5xl font-bold text-white mb-1 tabular-nums">
                <span className="relative inline-grid place-items-center">
                  <span className="invisible col-start-1 row-start-1">{s.value}</span>
                  {visible ? (
                    <span className="col-start-1 row-start-1">
                      <AnimatedStatValue value={s.value} />
                    </span>
                  ) : null}
                </span>
              </p>
              <p className="text-white/70 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
