import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationControls,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useVelocity,
} from 'motion/react';
import { burstPetals } from './PetalsCanvas';

const VISIT_EVENT = 'gaatchhora:visit';

export function visitWithPrajapati(x, y) {
  window.dispatchEvent(new CustomEvent(VISIT_EVENT, { detail: { x, y } }));
}

export function Prajapati() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const wingL = useMotionValue(0);
  const wingR = useMotionValue(0);
  const bobY = useMotionValue(0);
  const phase = useRef(0);
  const speed = useRef(0.006);
  const [visible, setVisible] = useState(false);

  const clickCtrl = useAnimationControls();
  const visitCtrl = useAnimationControls();
  const btnRef = useRef(null);
  const wrapRef = useRef(null);
  const visiting = useRef(false);

  useEffect(() => {
    const onVisit = (e) => {
      const { x, y } = e.detail;
      const box = wrapRef.current?.getBoundingClientRect();
      if (!box || visiting.current) return;
      visiting.current = true;
      setVisible(true);

      const dx = x - (box.left + box.width / 2);
      const dy = y - (box.top + box.height / 2) - 30;
      speed.current = 0.05;
      window.setTimeout(() => burstPetals(x, y - 20, 18, 0.7), 1500);

      visitCtrl
        .start({
          x: [0, dx * 0.45, dx + 34, dx, dx - 34, dx, 0],
          y: [0, dy * 0.45 - 110, dy - 24, dy - 52, dy - 24, dy, 0],
          rotate: [0, -18, 10, -6, 8, -4, 0],
          transition: {
            duration: 4.2,
            times: [0, 0.22, 0.36, 0.46, 0.56, 0.66, 1],
            ease: 'easeInOut',
          },
        })
        .then(() => {
          visiting.current = false;
        });
    };

    window.addEventListener(VISIT_EVENT, onVisit);
    return () => window.removeEventListener(VISIT_EVENT, onVisit);
  }, [visitCtrl]);

  useMotionValueEvent(scrollY, 'change', (val) => {
    const show = val > window.innerHeight * 1.2;
    if (show !== visible) setVisible(show);
  });

  useAnimationFrame((_, delta) => {
    if (!visible) return;
    const targetSpeed = 0.006 + Math.min(1, Math.abs(velocity.get()) / 2400) * 0.03;
    speed.current += (targetSpeed - speed.current) * 0.08;
    phase.current += delta * speed.current;

    const s = Math.sin(phase.current);
    const deg = 8 + (s > 0 ? s * 62 : s * 18);
    wingL.set(deg);
    wingR.set(-deg);
    bobY.set(Math.sin(phase.current * 0.18) * 6);
  });

  const onClick = () => {
    const r = btnRef.current?.getBoundingClientRect();
    if (r) burstPetals(r.left + r.width / 2, r.top + r.height / 2, 14, 0.6);
    speed.current = 0.05;
    clickCtrl.start({
      x: [0, -90, -150, -60, 0],
      y: [0, -140, -60, -190, 0],
      rotate: [0, -24, 12, -10, 0],
      transition: { duration: 2.4, ease: 'easeInOut' },
    });
  };

  return (
    <motion.div
      ref={wrapRef}
      className="pj"
      initial={false}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.6 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div animate={visitCtrl}>
        <motion.button
          ref={btnRef}
          type="button"
          className="pj-btn"
          aria-label="প্রজাপতি"
          onClick={onClick}
          animate={clickCtrl}
          style={{ y: bobY }}
        >
          <span className="pj-body">
            <motion.span className="pj-wing pj-wing-l" style={{ rotateY: wingL }} />
            <motion.span className="pj-wing pj-wing-r" style={{ rotateY: wingR }} />
          </span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
