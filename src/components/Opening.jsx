import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useLenis } from 'lenis/react';
import {
  DATA,
  EASE,
  scrollToTarget,
  useGuestName,
} from '../data/content';
import { PinnedScene, SmartImg, useSceneProgress } from './Shared';
import { burstPetals } from './PetalsCanvas';

export function Opening() {
  const sceneRef = useRef(null);
  const sealRef = useRef(null);
  const lenis = useLenis();
  const guest = useGuestName();
  const content = DATA.opening;
  const p = useSceneProgress(sceneRef);

  const bgScale = useTransform(p, [0, 0.6], [1, 1.12]);
  const blessingOpacity = useTransform(p, [0, 0.22], [1, 0]);
  const pulseOpacity = useTransform(p, [0, 0.08], [1, 0]);
  const propLX = useTransform(p, [0, 0.32], ['0%', '-60%']);
  const propRX = useTransform(p, [0, 0.32], ['0%', '60%']);
  const propY = useTransform(p, [0, 0.32], ['0%', '30%']);
  const propLRot = useTransform(p, [0, 0.32], [0, -14]);
  const propRRot = useTransform(p, [0, 0.32], [0, 14]);
  const floodScale = useTransform(p, [0.12, 0.58], [0.9, 11], {
    ease: (t) => t * t,
  });
  const sealScale = useTransform(p, [0, 0.6], [1, 1.12]);
  const ringTurn = useTransform(p, [0, 1], [0, 140]);
  const namesColor = useTransform(p, [0.3, 0.5], ['#6E0F14', '#E9C982']);
  const dateColor = useTransform(p, [0.3, 0.5], ['#5B3A2C', '#FFF1D6']);
  const guestColor = useTransform(p, [0.3, 0.5], ['#B3121B', '#FFF1D6']);
  const endHintOpacity = useTransform(p, [0.66, 0.78], [0, 1]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-1, 1], [9, -9]), {
    stiffness: 120,
    damping: 18,
  });
  const tiltY = useSpring(useTransform(mx, [-1, 1], [-11, 11]), {
    stiffness: 120,
    damping: 18,
  });
  const parallaxL = useSpring(useTransform(mx, [-1, 1], [14, -14]), {
    stiffness: 80,
    damping: 20,
  });
  const parallaxR = useSpring(useTransform(mx, [-1, 1], [-14, 14]), {
    stiffness: 80,
    damping: 20,
  });

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const onSealClick = () => {
    window.dispatchEvent(new CustomEvent('gaatchhora:play-music'));
    const rect = sealRef.current?.getBoundingClientRect();
    if (rect) {
      burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2, 34, 1.1);
    }
    const el = sceneRef.current;
    if (!el) return;
    const targetY = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.72;
    scrollToTarget(lenis, targetY, 2.6);
  };

  const onNextClick = () => {
    const brideEl = document.getElementById('bride');
    if (brideEl) scrollToTarget(lenis, brideEl, 1.6);
  };

  return (
    <PinnedScene id="top" className="op" length={2.3} sceneRef={sceneRef}>
      <div className="op-stage" onPointerMove={onPointerMove}>
        <motion.div className="op-bgwrap" style={{ scale: bgScale }}>
          <SmartImg
            srcs={['opening-bg']}
            wide="opening-bg-wide"
            className="op-bg"
            eager
          />
        </motion.div>

        <div className="op-inner">
          <motion.p className="op-blessing" style={{ opacity: blessingOpacity }}>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            >
              {content.blessing}
            </motion.span>
          </motion.p>

          {guest && (
            <motion.p
              className="op-guest"
              style={{ color: guestColor }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.9 }}
            >
              {content.guestLine.replace('{name}', guest)}
            </motion.p>
          )}

          <motion.div className="op-tilt" style={{ rotateX: tiltX, rotateY: tiltY }}>
            <motion.button
              ref={sealRef}
              type="button"
              className="op-seal"
              onClick={onSealClick}
              aria-label={`${content.titleTop} ${content.titleBottom}`}
              style={{ scale: sealScale }}
              whileTap={{ scale: 0.96 }}
            >
              <motion.span
                className="op-flood"
                aria-hidden="true"
                style={{ scale: floodScale }}
              />
              <motion.span
                className="op-ring-turn"
                aria-hidden="true"
                style={{ rotate: ringTurn }}
              >
                <motion.span
                  className="op-ring"
                  initial={{ opacity: 0, scale: 0.86 }}
                  animate={{ opacity: 1, scale: 1, rotate: 360 }}
                  transition={{
                    opacity: { duration: 1.2, ease: EASE, delay: 0.3 },
                    scale: { duration: 1.4, ease: EASE, delay: 0.3 },
                    rotate: { duration: 120, ease: 'linear', repeat: Infinity },
                  }}
                />
              </motion.span>
              <motion.span
                className="op-disc"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
              >
                <SmartImg srcs={['sindoor-disc']} eager />
              </motion.span>
              <span className="op-title">
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
                >
                  {content.titleTop}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 1.35 }}
                >
                  {content.titleBottom}
                </motion.span>
              </span>
              <motion.span
                className="op-pulse"
                aria-hidden="true"
                style={{ opacity: pulseOpacity }}
              />
            </motion.button>
          </motion.div>

          <motion.div
            className="op-names"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.6 }}
          >
            <motion.h1 style={{ color: namesColor }}>{content.names}</motion.h1>
            <motion.p style={{ color: dateColor }}>{content.dateBn}</motion.p>
          </motion.div>
        </div>

        <motion.div
          className="op-prop op-prop-l"
          style={{ x: propLX, y: propY, rotate: propLRot }}
        >
          <motion.div style={{ x: parallaxL }}>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 1 }}
            >
              <SmartImg srcs={['props-left']} eager />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="op-prop op-prop-r"
          style={{ x: propRX, y: propY, rotate: propRRot }}
        >
          <motion.div style={{ x: parallaxR }}>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 1 }}
            >
              <SmartImg srcs={['props-right']} eager />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="op-hint"
          aria-hidden="true"
          style={{ opacity: pulseOpacity }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            {content.tapHint}
          </motion.span>
        </motion.div>

        <motion.button
          type="button"
          className="op-hint op-hint-end"
          onClick={onNextClick}
          style={{ opacity: endHintOpacity }}
          aria-label={content.hint}
        >
          <span>{content.hint}</span>
          <svg viewBox="0 0 14 20" fill="none" aria-hidden="true">
            <path
              d="M7 2v14m0 0l-5-5m5 5l5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>
    </PinnedScene>
  );
}
