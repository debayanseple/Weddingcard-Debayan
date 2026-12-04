import { useEffect, useRef, useState } from 'react';
import { motion, useTransform } from 'motion/react';
import { DATA } from '../data/content';
import {
  clampRange,
  Flourish,
  InkTitle,
  PinnedScene,
  SmartImg,
  useSceneProgress,
} from './Shared';

const COUPLE_ANCHOR = { x: 0.5, y: 0.72 };
const START_T = 0.46;
const END_T = 0.94;
const LAMP_COUNT = 9;

function measureCenter(el, container) {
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

function buildThreadPaths(origin, knots) {
  if (knots.length < 3) return [];
  const vertical = Math.abs(knots[1].y - knots[0].y) > Math.abs(knots[1].x - knots[0].x);
  const first = vertical
    ? `M${origin.x} ${origin.y} C${origin.x} ${origin.y + 140}, ${knots[0].x - 160} ${knots[0].y + 10}, ${knots[0].x} ${knots[0].y}`
    : `M${origin.x} ${origin.y} C${origin.x} ${origin.y + 70}, ${knots[0].x} ${knots[0].y - 60}, ${knots[0].x} ${knots[0].y}`;

  const seg = (a, b) => {
    if (vertical) {
      const dy = (b.y - a.y) / 3;
      return `M${a.x} ${a.y} C${a.x - 30} ${a.y + dy}, ${b.x - 30} ${b.y - dy}, ${b.x} ${b.y}`;
    }
    const dx = (b.x - a.x) / 3;
    return `M${a.x} ${a.y} C${a.x + dx} ${a.y + 22}, ${b.x - dx} ${b.y + 22}, ${b.x} ${b.y}`;
  };

  return [first, seg(knots[0], knots[1]), seg(knots[1], knots[2])];
}

function GachoraKnot({ tie }) {
  const scale = useTransform(tie, [0, 0.7, 1], [0.2, 1.25, 1]);
  const rotate = useTransform(tie, [0, 1], [-120, 0]);

  return (
    <span className="st-knot" data-knot="">
      <motion.svg
        viewBox="0 0 40 30"
        style={{ scale, rotate }}
        aria-hidden="true"
      >
        <path
          d="M20 15 C 4 1, -1 27, 20 15 C 36 1, 41 27, 20 15"
          fill="var(--sindoor)"
        />
        <path
          d="M20 15 L 12 28 M20 15 L 27 28"
          stroke="var(--sindoor)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="20" cy="15" r="4.2" fill="#6E0F14" />
      </motion.svg>
    </span>
  );
}

function StoryBeat({ p, i, total, label, text }) {
  const span = (END_T - START_T) / total;
  const from = START_T + i * span;
  const to = from + span;
  const isLast = i === total - 1;

  const tie = clampRange(p, from - 0.03, from + 0.02);
  const soloOpacity = useTransform(
    p,
    isLast ? [from, from + 0.04] : [from, from + 0.04, to - 0.03, to],
    isLast ? [0, 1] : [0, 1, 1, 0]
  );
  const listOpacity = useTransform(
    p,
    isLast ? [0.3, from - 0.02, from + 0.02] : [0.3, from - 0.02, from + 0.02, to - 0.02, to + 0.02],
    isLast ? [0, 0.3, 1] : [0, 0.3, 1, 1, 0.55]
  );
  const y = useTransform(p, [from - 0.02, from + 0.04], [14, 0]);

  return (
    <li className="st-beat" style={{ '--i': i }}>
      <GachoraKnot tie={tie} />
      <motion.div className="st-beat-say st-beat-solo" style={{ opacity: soloOpacity, y }}>
        <h3>{label}</h3>
        <p>{text}</p>
      </motion.div>
      <motion.div className="st-beat-say st-beat-list" style={{ opacity: listOpacity }}>
        <h3>{label}</h3>
        <p>{text}</p>
      </motion.div>
    </li>
  );
}

function MiniPairFallback({ p }) {
  const seg = clampRange(p, 0.2, 0.55);
  const leftX = useTransform(seg, [0, 1], ['-34%', '0%']);
  const rightX = useTransform(seg, [0, 1], ['34%', '0%']);

  return (
    <div className="st-pair">
      <motion.div className="st-mini" style={{ x: leftX, rotate: -3 }}>
        <SmartImg srcs={['bride-portrait']} alt={DATA.couple.bride} />
      </motion.div>
      <motion.div className="st-mini" style={{ x: rightX, rotate: 3 }}>
        <SmartImg srcs={['groom-portrait']} alt={DATA.couple.groom} />
      </motion.div>
    </div>
  );
}

export function Story() {
  const content = DATA.story;
  const sceneRef = useRef(null);
  const worldRef = useRef(null);
  const coupleRef = useRef(null);
  const beatsRef = useRef(null);

  const p = useSceneProgress(sceneRef);
  const [hasArt, setHasArt] = useState(false);
  const [paths, setPaths] = useState([]);

  const curtainProg = clampRange(p, 0.03, 0.36);
  const curtainScaleX = useTransform(curtainProg, [0, 1], [1, 0.14]);
  const curtainSkewL = useTransform(curtainProg, [0, 0.5, 1], [0, 2.5, 0]);
  const curtainSkewR = useTransform(curtainSkewL, (v) => -v);

  const coupleScale = useTransform(p, [0, 0.45], [1.12, 1]);
  const spotOpacity = useTransform(curtainProg, [0.4, 1], [0, 1]);
  const titleProgress = clampRange(p, 0.26, 0.44);
  const flourishProgress = clampRange(p, 0.34, 0.48);
  const subOpacity = useTransform(p, [0.4, 0.5], [0, 1]);

  const count = content.beats.length;
  const span = (END_T - START_T) / count;
  const seg0 = clampRange(p, 0.38, START_T);
  const seg1 = clampRange(p, START_T + span - 0.07, START_T + span - 0.01);
  const seg2 = clampRange(p, START_T + 2 * span - 0.07, START_T + 2 * span - 0.01);
  const segs = [seg0, seg1, seg2];

  useEffect(() => {
    const measure = () => {
      const world = worldRef.current;
      const couple = coupleRef.current;
      if (!world || !couple) return;
      const knots = Array.from(world.querySelectorAll('[data-knot]'))
        .filter((el) => el.offsetParent)
        .map((el) => measureCenter(el, world))
        .filter(Boolean);
      const origin = {
        x: couple.offsetLeft + couple.offsetWidth * COUPLE_ANCHOR.x,
        y: couple.offsetTop + couple.offsetHeight * COUPLE_ANCHOR.y,
      };
      setPaths(buildThreadPaths(origin, knots));
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (worldRef.current) ro.observe(worldRef.current);
    if (beatsRef.current) ro.observe(beatsRef.current);
    return () => ro.disconnect();
  }, [hasArt]);

  return (
    <PinnedScene id="story" className="st" length={3.8} sceneRef={sceneRef}>
      <div className="st-world" ref={worldRef}>
        <motion.span className="st-spot" style={{ opacity: spotOpacity }} aria-hidden="true" />

        <div className="st-head">
          <InkTitle progress={titleProgress}>{content.title}</InkTitle>
          <Flourish progress={flourishProgress} className="st-flourish" />
          <motion.p className="st-sub" style={{ opacity: subOpacity }}>
            {content.line}
          </motion.p>
        </div>

        <motion.div
          ref={coupleRef}
          className={`st-couple ${hasArt ? 'has-art' : ''}`}
          style={{ scale: coupleScale }}
        >
          <SmartImg
            srcs={['gaatchhora']}
            alt={content.title}
            className="st-img"
            onPick={() => setHasArt(true)}
            fallback={<MiniPairFallback p={p} />}
          />
        </motion.div>

        {hasArt && (
          <svg className="st-thread" aria-hidden="true">
            {paths.map((d, i) => (
              <motion.path key={i} d={d} style={{ pathLength: segs[i] }} />
            ))}
          </svg>
        )}

        <ol className="st-beats" ref={beatsRef}>
          {content.beats.map((b, i) => (
            <StoryBeat
              key={b.label}
              p={p}
              i={i}
              total={count}
              label={b.label}
              text={b.text}
            />
          ))}
        </ol>
      </div>

      <div className="st-foot" aria-hidden="true">
        {Array.from({ length: LAMP_COUNT }, (_, i) => (
          <span
            key={i}
            className="st-lamp"
            style={{ '--d': `${((i * 0.37) % 1.3).toFixed(2)}s` }}
          >
            <span className="st-flame" />
          </span>
        ))}
      </div>

      <div className="st-curtains" aria-hidden="true">
        <motion.div
          className="st-curtain st-curtain-l"
          style={{ scaleX: curtainScaleX, skewY: curtainSkewL }}
        >
          <span className="st-cloth" />
        </motion.div>
        <motion.div
          className="st-curtain st-curtain-r"
          style={{ scaleX: curtainScaleX, skewY: curtainSkewR }}
        >
          <span className="st-cloth" />
        </motion.div>
      </div>

      <div className="st-valance-wrap" aria-hidden="true">
        <SmartImg
          srcs={['valance']}
          className="st-valance-img"
          fallback={<div className="st-valance" />}
        />
      </div>
    </PinnedScene>
  );
}
