import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useTransform } from 'motion/react';
import { useLenis } from 'lenis/react';
import { DATA, scrollToTarget, useIsDesktop } from '../data/content';
import {
  clampRange,
  Flourish,
  InkTitle,
  PinnedScene,
  SmartImg,
  TuniLights,
  useSceneProgress,
} from './Shared';
import { burstPetals } from './PetalsCanvas';
import { visitWithPrajapati } from './Prajapati';

const SIDE_CAPTIONS = { bride: 'কনেপক্ষ', groom: 'বরপক্ষ' };
const THREAD_RANGE = [0.46, 0.6];
const KNOT_RANGE = [0.6, 0.66];
const WALK_STEPS = 4;

function measureHand(el, container) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let cur = el;
  while (cur && cur !== container) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return cur === container ? { x, y } : null;
}

function FamilySide({ side, p, onTap }) {
  const rows = DATA.families[side];
  const figRef = useRef(null);
  const ctrl = useAnimationControls();
  const dir = side === 'bride' ? -1 : 1;
  const [from, to] = side === 'bride' ? [0.05, 0.3] : [0.11, 0.36];

  const walk = clampRange(p, from, to);
  const x = useTransform(walk, [0, 1], [`${dir * 64}vw`, '0vw']);
  const opacity = useTransform(walk, [0, 0.12], [0, 1]);
  const bobY = useTransform(
    walk,
    (t) => -Math.abs(Math.sin(t * Math.PI * WALK_STEPS)) * 18 * (1 - t)
  );
  const bobRot = useTransform(
    walk,
    (t) => Math.sin(t * Math.PI * WALK_STEPS) * 4 * (1 - t)
  );

  const ringSeg = clampRange(p, to - 0.06, to + 0.08);
  const ringScale = useTransform(ringSeg, [0, 1], [0.35, 1]);
  const ringOpacity = useTransform(ringSeg, [0, 0.4], [0, 1]);
  const ringRot = useTransform(
    [ringSeg, p],
    ([r, s]) => (1 - r) * -150 + s * 70 * -dir
  );
  const captionOpacity = useTransform(ringSeg, [0.5, 1], [0, 1]);

  const hop = () =>
    ctrl.start({
      y: [0, -26, 0, -9, 0],
      transition: { duration: 0.75, ease: 'easeOut' },
    });

  return (
    <motion.div className={`fm-fam fm-fam-${side}`} style={{ x, opacity }}>
      <div className="fm-stand">
        <span className="fm-ground" aria-hidden="true">
          <motion.span
            className="fm-ring"
            style={{ scale: ringScale, rotate: ringRot, opacity: ringOpacity }}
          >
            <SmartImg srcs={['alpona-ring']} className="fm-ring-img" />
          </motion.span>
        </span>

        <motion.div className="fm-walk" style={{ y: bobY, rotate: bobRot }}>
          <motion.button
            ref={figRef}
            type="button"
            className="fm-figure"
            aria-label={rows[0].value}
            animate={ctrl}
            onPointerEnter={hop}
            onClick={() => {
              hop();
              onTap(side, figRef.current);
            }}
          >
            <SmartImg srcs={[`family-${side}`]} alt={rows[0].value} className="fm-img" />
          </motion.button>
        </motion.div>
        <span className="fm-hand" data-hand="" />
      </div>
      <motion.p className="fm-caption" style={{ opacity: captionOpacity }}>
        {SIDE_CAPTIONS[side]}
      </motion.p>
    </motion.div>
  );
}

function FamilyNames({ side, opacity }) {
  const rows = DATA.families[side];
  const y = useTransform(opacity, [0, 1], [12, 0]);

  return (
    <motion.dl className={`fm-names fm-names-${side}`} style={{ opacity, y }}>
      {rows.map((row, idx) => {
        const space = idx === 0 ? row.value.indexOf(' ') : -1;
        return (
          <div key={row.label} className={`fm-row ${idx === 0 ? 'fm-row-main' : ''}`}>
            <dt>{row.label}</dt>
            <dd>
              {space > 0 ? (
                <>
                  <span className="fm-honor">{row.value.slice(0, space)}</span>{' '}
                  <span className="fm-given">{row.value.slice(space + 1)}</span>
                </>
              ) : (
                row.value
              )}
            </dd>
          </div>
        );
      })}
    </motion.dl>
  );
}

export function Families() {
  const content = DATA.families;
  const sceneRef = useRef(null);
  const worldRef = useRef(null);
  const knotRef = useRef(null);
  const ghatRef = useRef(null);

  const lenis = useLenis();
  const isDesktop = useIsDesktop();
  const p = useSceneProgress(sceneRef);
  const [thread, setThread] = useState(null);
  const knotPopped = useRef(false);

  const toranY = useTransform(p, [0, 0.12], ['-26%', '0%']);
  const markRot = useTransform(p, [0, 1], [-20, 40]);
  const lightsOpacity = useTransform(p, [0.08, 0.2], [0, 1]);
  const titleProgress = clampRange(p, 0.02, 0.14);
  const flourishProgress = clampRange(p, 0.08, 0.18);
  const subOpacity = useTransform(p, [0.12, 0.2], [0, 1]);

  const ghatSeg = clampRange(p, 0.36, 0.46);
  const ghatScale = useTransform(ghatSeg, [0, 0.7, 1], [0, 1.12, 1]);
  const ghatY = useTransform(ghatSeg, [0, 1], [30, 0]);

  const propsOpacity = useTransform(p, [0.4, 0.5], [0, 1]);
  const propsY = useTransform(p, [0.4, 0.5], [40, 0]);

  const threadLen = clampRange(p, THREAD_RANGE[0], THREAD_RANGE[1]);
  const knotProg = clampRange(p, KNOT_RANGE[0], KNOT_RANGE[1]);
  const knotScale = useTransform(knotProg, [0, 0.7, 1], [0, 1.3, 1]);
  const knotRot = useTransform(knotProg, [0, 1], [-140, 0]);

  const brideNamesDesk = useTransform(p, [0.28, 0.36], [0, 1]);
  const groomNamesDesk = useTransform(p, [0.34, 0.42], [0, 1]);
  const brideNamesMob = useTransform(p, [0.3, 0.36, 0.62, 0.66], [0, 1, 1, 0]);
  const groomNamesMob = useTransform(p, [0.66, 0.72], [0, 1]);

  useEffect(() => {
    const measure = () => {
      const world = worldRef.current;
      if (!world) return;
      const hands = Array.from(world.querySelectorAll('[data-hand]'))
        .map((el) => measureHand(el, world))
        .filter(Boolean);
      if (hands.length < 2) return;
      const [a, b] = hands;
      const dx = b.x - a.x;
      const sag = dx * 0.16;
      setThread({
        d: `M${a.x} ${a.y} C${a.x + dx / 3} ${a.y + sag}, ${b.x - dx / 3} ${b.y + sag}, ${b.x} ${b.y}`,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + sag * 0.75 },
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (worldRef.current) ro.observe(worldRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(
    () =>
      knotProg.on('change', (val) => {
        if (val > 0.98 && !knotPopped.current) {
          knotPopped.current = true;
          const r = knotRef.current?.getBoundingClientRect();
          if (r) burstPetals(r.left + r.width / 2, r.top + r.height / 2, 30, 1);
        }
        if (val < 0.4) knotPopped.current = false;
      }),
    [knotProg]
  );

  const onTapSide = (side, el) => {
    const r = el?.getBoundingClientRect();
    if (r) visitWithPrajapati(r.left + r.width / 2, r.top + r.height * 0.25);
    if (isDesktop) return;
    const sc = sceneRef.current;
    if (!sc) return;
    const targetY =
      sc.offsetTop + (sc.offsetHeight - window.innerHeight) * (side === 'bride' ? 0.46 : 0.8);
    scrollToTarget(lenis, targetY, 1.4);
  };

  const onGhatClick = () => {
    const r = ghatRef.current?.getBoundingClientRect();
    if (r) burstPetals(r.left + r.width / 2, r.top + r.height * 0.15, 18, 0.7);
  };

  return (
    <PinnedScene id="families" className="fm" length={2.8} sceneRef={sceneRef}>
      <motion.div
        className="alpona-mark fm-mark"
        style={{ rotate: markRot }}
        aria-hidden="true"
      />
      <span className="fm-floor" aria-hidden="true" />

      <motion.div
        className="fm-lights-wrap"
        style={{ opacity: lightsOpacity }}
        aria-hidden="true"
      >
        <TuniLights className="fm-lights fm-lights-phone" rows={1} swags={2} count={9} sag={30} />
        <TuniLights className="fm-lights fm-lights-desk" rows={1} swags={4} count={11} sag={28} />
      </motion.div>

      <motion.div className="fm-toran" style={{ y: toranY }} aria-hidden="true">
        <SmartImg srcs={['toran']} wide="toran-wide" className="fm-toran-img" eager />
      </motion.div>

      <div className="fm-world" ref={worldRef}>
        <div className="fm-head">
          <InkTitle progress={titleProgress} className="fm-title">
            {content.title}
          </InkTitle>
          <Flourish progress={flourishProgress} className="fm-flourish" />
          <motion.p className="fm-sub" style={{ opacity: subOpacity }}>
            {content.line}
          </motion.p>
        </div>

        <div className="fm-court">
          <FamilyNames side="bride" opacity={isDesktop ? brideNamesDesk : brideNamesMob} />
          <FamilySide side="bride" p={p} onTap={onTapSide} />

          <motion.button
            ref={ghatRef}
            type="button"
            className="fm-ghat"
            style={{ scale: ghatScale, y: ghatY }}
            onClick={onGhatClick}
            aria-label="মঙ্গলঘট"
          >
            <SmartImg srcs={['mangal-ghat']} alt="" className="fm-ghat-img" />
          </motion.button>

          <FamilySide side="groom" p={p} onTap={onTapSide} />
          <FamilyNames side="groom" opacity={isDesktop ? groomNamesDesk : groomNamesMob} />
        </div>

        {thread && (
          <>
            <svg className="fm-thread" aria-hidden="true">
              <defs>
                <mask id="fm-thread-mask" maskUnits="userSpaceOnUse">
                  <motion.path
                    d={thread.d}
                    stroke="#fff"
                    strokeWidth="14"
                    fill="none"
                    style={{ pathLength: threadLen }}
                  />
                </mask>
              </defs>
              <g mask="url(#fm-thread-mask)">
                <path className="fm-cord" d={thread.d} />
                <path className="fm-cord-twist" d={thread.d} />
              </g>
            </svg>
            <motion.span
              ref={knotRef}
              className="fm-knot"
              style={{
                left: thread.mid.x,
                top: thread.mid.y,
                scale: knotScale,
                rotate: knotRot,
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 40 30">
                <path
                  d="M20 15 C 4 1, -1 27, 20 15 C 36 1, 41 27, 20 15"
                  fill="#F2C14E"
                  stroke="#B3121B"
                  strokeWidth="1.6"
                />
                <path
                  d="M20 15 L 12 28 M20 15 L 27 28"
                  stroke="#F2C14E"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="15" r="4.4" fill="#B3121B" />
              </svg>
            </motion.span>
          </>
        )}
      </div>

      <motion.div
        className="fm-props"
        style={{ opacity: propsOpacity, y: propsY }}
        aria-hidden="true"
      >
        <SmartImg srcs={['props-left']} className="fm-prop fm-prop-l" />
        <SmartImg srcs={['props-right']} className="fm-prop fm-prop-r" />
      </motion.div>
    </PinnedScene>
  );
}
