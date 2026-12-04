import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EASE, imgUrl, useIsDesktop } from '../data/content';

export function SmartImg({
  srcs,
  wide,
  alt = '',
  className = '',
  style,
  eager,
  fallback = null,
  onPick,
}) {
  const isDesktop = useIsDesktop();
  const candidates = isDesktop && wide ? [wide, ...srcs] : srcs;
  const key = candidates.join('|');
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [key]);

  if (idx >= candidates.length) return <>{fallback}</>;

  return (
    <img
      key={candidates[idx]}
      src={imgUrl(candidates[idx], !isDesktop)}
      alt={alt}
      className={`img ${className}`}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setIdx((i) => i + 1)}
      onLoad={onPick ? () => onPick(candidates[idx]) : undefined}
      draggable={false}
    />
  );
}

export function Reveal({ children, className, style, delay = 0, y = 28, amount = 0.2 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function useSceneProgress(ref) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  return scrollYProgress;
}

export function clampRange(progress, start, end) {
  return useTransform(progress, [start, end], [0, 1], { clamp: true });
}

export function PinnedScene({ id, className = '', length, sceneRef, children, stageClassName = '' }) {
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => el.toggleAttribute('data-near', entry.isIntersecting),
      { rootMargin: '70% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sceneRef]);

  return (
    <section
      ref={sceneRef}
      id={id}
      className={`pin ${className}`}
      style={{ '--len': length }}
    >
      <div className={`pin-stage ${stageClassName}`}>{children}</div>
    </section>
  );
}

export function InkTitle({ progress, className = '', children }) {
  const opacity = useTransform(progress, [0, 0.35], [0, 1]);
  const y = useTransform(progress, [0, 0.6], [14, 0]);
  const clipPath = useTransform(
    progress,
    (p) => `inset(0 ${(1 - p) * 100}% 0 0)`
  );

  return (
    <motion.h2
      className={`ink-title ${className}`}
      style={{ opacity, y, clipPath, WebkitClipPath: clipPath }}
    >
      {children}
    </motion.h2>
  );
}

export function Flourish({ progress, inView = false, className = '' }) {
  if (!progress) {
    return (
      <motion.svg
        viewBox="0 0 240 24"
        className={`flourish ${className}`}
        initial={inView ? { opacity: 0 } : false}
        whileInView={inView ? { opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
        aria-hidden="true"
      >
        <motion.path
          d="M12 12 C48 4, 84 20, 120 12 C156 4, 192 20, 228 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={inView ? { pathLength: 0 } : false}
          whileInView={inView ? { pathLength: 1 } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, ease: EASE }}
        />
        <circle cx="120" cy="12" r="2.8" fill="currentColor" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <circle cx="228" cy="12" r="2" fill="currentColor" />
      </motion.svg>
    );
  }

  const pathLength = useTransform(progress, [0, 1], [0, 1]);
  const opacity = useTransform(progress, [0, 0.15], [0, 1]);

  return (
    <motion.svg
      viewBox="0 0 240 24"
      className={`flourish ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <motion.path
        d="M12 12 C48 4, 84 20, 120 12 C156 4, 192 20, 228 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ pathLength }}
      />
      <circle cx="120" cy="12" r="2.8" fill="currentColor" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <circle cx="228" cy="12" r="2" fill="currentColor" />
    </motion.svg>
  );
}

export function PaintFilterDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
      <defs>
        <filter id="paint" x="-6%" y="-20%" width="112%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.15" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

const TUNI_COLORS = ['#FFF2B2', '#FFB84D', '#FF6B4A', '#FFD166', '#FFE599'];

export function TuniLights({ className = '', rows = 1, swags = 3, count = 8, sag = 22 }) {
  const bulbs = [];
  const wires = [];

  for (let r = 0; r < rows; r++) {
    const yBase = rows === 1 ? 14 : 12 + r * 24;
    for (let s = 0; s < swags; s++) {
      const x1 = (s / swags) * 100;
      const x2 = ((s + 1) / swags) * 100;
      const xm = (x1 + x2) / 2;
      const ym = yBase + sag;
      wires.push(`M ${x1} ${yBase} Q ${xm} ${ym * 2 - yBase} ${x2} ${yBase}`);
      for (let i = 1; i < count; i++) {
        const t = i / count;
        const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * xm + t * t * x2;
        const y = (1 - t) * (1 - t) * yBase + 2 * (1 - t) * t * (ym * 2 - yBase) + t * t * yBase;
        bulbs.push({
          x,
          y,
          c: TUNI_COLORS[(bulbs.length + r + s) % TUNI_COLORS.length],
        });
      }
    }
  }

  return (
    <div className={`tuni ${className}`} aria-hidden="true">
      <svg className="tuni-wires" viewBox="0 0 100 100" preserveAspectRatio="none">
        {wires.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      {[0, 1, 2].map((group) => (
        <div
          key={group}
          className="tuni-group"
          style={{
            animationDelay: `${group * 0.7}s`,
            animationDuration: `${2.1 + group * 0.35}s`,
          }}
        >
          {bulbs.map((b, idx) =>
            idx % 3 === group ? (
              <span
                key={idx}
                className="tuni-bulb"
                style={{ left: `${b.x}%`, top: `${b.y}%`, '--c': b.c }}
              />
            ) : null
          )}
        </div>
      ))}
    </div>
  );
}
