import { motion, useScroll, useSpring, useTransform } from 'motion/react';

const STEPS = [
  { threshold: 0.08, isLeft: true },
  { threshold: 0.22, isLeft: false },
  { threshold: 0.36, isLeft: true },
  { threshold: 0.5, isLeft: false },
  { threshold: 0.64, isLeft: true },
  { threshold: 0.78, isLeft: false },
  { threshold: 0.92, isLeft: true },
];

function FootprintSvg({ isLeft }) {
  return (
    <svg
      viewBox="0 0 24 40"
      className={`footprint-svg ${isLeft ? 'foot-left' : 'foot-right'} active`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={
          isLeft
            ? 'M12 14 C17 14 19 18 18 25 C17 32 16 38 11 38 C7 38 6 32 7 25 C8 18 8 14 12 14 Z'
            : 'M12 14 C7 14 5 18 6 25 C7 32 8 38 13 38 C17 38 18 32 17 25 C16 18 16 14 12 14 Z'
        }
        fill="currentColor"
      />
      <circle cx={isLeft ? 8 : 16} cy="8" r="2.8" fill="currentColor" />
      <circle cx={12} cy="6.5" r="2.2" fill="currentColor" />
      <circle cx={isLeft ? 15.5 : 8.5} cy="7.5" r="1.8" fill="currentColor" />
      <circle cx={isLeft ? 18.5 : 5.5} cy="9.5" r="1.5" fill="currentColor" />
      <circle cx={isLeft ? 21 : 3} cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FootprintStep({ step, progress }) {
  const opacity = useTransform(progress, [step.threshold - 0.04, step.threshold], [0.22, 1]);
  const scale = useTransform(
    progress,
    [step.threshold - 0.04, step.threshold, step.threshold + 0.06],
    [0.9, 1.2, 1]
  );

  return (
    <motion.div
      className={`footprint-step-item ${step.isLeft ? 'align-left' : 'align-right'}`}
      style={{ opacity, scale }}
    >
      <FootprintSvg isLeft={step.isLeft} />
    </motion.div>
  );
}

export function FootprintsRail() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 300, damping: 30 });

  return (
    <aside className="footprints-progress-rail" aria-hidden="true">
      <div className="footprints-track">
        {STEPS.map((step, i) => (
          <FootprintStep key={i} step={step} progress={smooth} />
        ))}
      </div>
    </aside>
  );
}
