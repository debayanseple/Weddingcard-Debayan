import { useRef, useState } from 'react';
import { motion, useAnimationControls, useTransform } from 'motion/react';
import { useLenis } from 'lenis/react';
import {
  DATA,
  scrollToTarget,
  splitWordForHat,
  useIsDesktop,
  useWordOffset,
} from '../data/content';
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

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const BRIDE_FOCUS = {
  'bride-bg': [0.4, 0.47],
  'kone-hero': [0.48, 0.34],
  'kone-hero-desk': [0.48, 0.34],
};

function DoorLeaf({ side }) {
  return (
    <div className={`dl dl-${side}`}>
      <span className="dl-panel dl-panel-top" />
      <span className="dl-panel dl-panel-bottom" />
      <span className="dl-bolt" />
    </div>
  );
}

function DoorKnocker({ onKnock }) {
  const [count, setCount] = useState(0);
  return (
    <motion.button
      key={count}
      type="button"
      className="br-knocker"
      aria-label="দরজায় কড়া নাড়ুন"
      onClick={() => {
        setCount((c) => c + 1);
        onKnock();
      }}
      initial={{ rotate: count ? -28 : 0 }}
      animate={{ rotate: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 9 }}
    >
      <svg viewBox="0 0 60 80" aria-hidden="true">
        <circle cx="30" cy="14" r="9" fill="#8A6420" />
        <circle cx="30" cy="14" r="5" fill="#C9A24A" />
        <circle cx="30" cy="46" r="22" fill="none" stroke="#5E4313" strokeWidth="9" />
        <circle cx="30" cy="46" r="22" fill="none" stroke="#D4AE55" strokeWidth="5" />
        <path
          d="M22 26 Q30 20 38 26"
          fill="none"
          stroke="#D4AE55"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </motion.button>
  );
}

export function BrideReveal() {
  const content = DATA.bride;
  const sceneRef = useRef(null);
  const artRef = useRef(null);
  const textRef = useRef(null);
  const wordRef = useRef(null);
  const mukutRef = useRef(null);

  const lenis = useLenis();
  const isDesktop = useIsDesktop();
  const p = useSceneProgress(sceneRef);
  const mukutCtrl = useAnimationControls();

  const [picked, setPicked] = useState('bride-bg');
  const titleParts = splitWordForHat(content.title, DATA.couple.bride);
  const wordPos = useWordOffset(wordRef, textRef);
  const focus = BRIDE_FOCUS[picked] ?? [0.5, 0.45];
  const caption = picked.startsWith('kone-hero') ? content.lineDoor : content.line;

  const doorProgress = clampRange(p, 0.04, 0.4);
  const doorLRot = useTransform(doorProgress, [0, 1], [0, -112]);
  const doorRRot = useTransform(doorProgress, [0, 1], [0, 112]);
  const doorShade = useTransform(doorProgress, [0, 0.6], [0, 0.55]);

  const camScale = useTransform(p, [0.04, 0.58], [1.95, 1], {
    ease: easeInOutCubic,
  });

  const titleProgress = useTransform(p, [0.5, 0.64], [0, 1]);
  const lightsOpacity = clampRange(p, 0.46, 0.64);
  const flourishProgress = clampRange(p, 0.58, 0.72);

  const mukutDrop = clampRange(p, 0.64, 0.8);
  const mukutY = useTransform(mukutDrop, [0, 0.7, 0.85, 1], ['-1400%', '4%', '-6%', '0%']);
  const mukutRot = useTransform(mukutDrop, [0, 0.7, 0.85, 1], [-26, 7, -3, 0]);
  const mukutOpacity = useTransform(mukutDrop, [0, 0.06], [0, 1]);

  const lineOpacity = useTransform(p, [0.72, 0.82], [0, 1]);
  const lineY = useTransform(p, [0.72, 0.82], [16, 0]);
  const knockerOpacity = useTransform(p, [0, 0.06], [1, 0]);

  const onKnock = () => {
    const el = sceneRef.current;
    if (!el) return;
    const targetY = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.9;
    scrollToTarget(lenis, targetY, 3.4);
  };

  const onArtClick = () => {
    const r = artRef.current?.getBoundingClientRect();
    if (r) {
      visitWithPrajapati(r.left + r.width * focus[0], r.top + r.height * (focus[1] - 0.08));
    }
  };

  const onMukutClick = () => {
    mukutCtrl.start({
      rotate: [0, -6, 5, -2, 0],
      scale: [1, 1.12, 1],
      transition: { duration: 0.7 },
    });
    const r = mukutRef.current?.getBoundingClientRect();
    if (r) {
      burstPetals(r.left + r.width / 2, r.top + r.height * 0.3, 18, 0.7);
    }
  };

  return (
    <PinnedScene id="bride" className="br" length={3} sceneRef={sceneRef}>
      <motion.button
        ref={artRef}
        type="button"
        className="br-art"
        onClick={onArtClick}
        aria-label={content.title}
      >
        <motion.span
          className="br-cam"
          style={{
            scale: camScale,
            transformOrigin: `${focus[0] * 100}% ${focus[1] * 100}%`,
          }}
        >
          <SmartImg
            srcs={['kone-hero', 'bride-bg']}
            wide="kone-hero-desk"
            alt=""
            className="br-img"
            onPick={setPicked}
          />
        </motion.span>
      </motion.button>

      <motion.div
        className="br-lights-wrap"
        style={{ opacity: lightsOpacity }}
        aria-hidden="true"
      >
        <TuniLights
          className="br-lights-top"
          rows={1}
          swags={isDesktop ? 4 : 2}
          count={isDesktop ? 10 : 7}
          sag={18}
        />
      </motion.div>

      <div className="br-text" ref={textRef}>
        <InkTitle progress={titleProgress} className="br-title">
          {titleParts.before && <>{titleParts.before} </>}
          <span ref={wordRef} className="br-hat">
            {titleParts.hat}
          </span>
          {titleParts.after && (
            <>
              <br />
              {titleParts.after}
            </>
          )}
        </InkTitle>
        <Flourish progress={flourishProgress} className="br-flourish" />
        <motion.p className="br-line" style={{ opacity: lineOpacity, y: lineY }}>
          {caption}
        </motion.p>

        {wordPos && (
          <motion.button
            ref={mukutRef}
            type="button"
            className="br-mukut"
            aria-label="মুকুট ছুঁয়ে দেখুন"
            style={{
              left: wordPos.x,
              top: wordPos.y,
              width: wordPos.w * 0.62,
              y: mukutY,
              rotate: mukutRot,
              opacity: mukutOpacity,
            }}
            onClick={onMukutClick}
          >
            <motion.span className="br-mukut-in" animate={mukutCtrl}>
              <SmartImg srcs={['mukut']} alt="" className="br-mukut-img" />
            </motion.span>
          </motion.button>
        )}
      </div>

      <div className="br-doors" aria-hidden="true">
        <motion.div className="br-door br-door-l" style={{ rotateY: doorLRot }}>
          <SmartImg
            srcs={['door-left']}
            className="br-door-img"
            fallback={<DoorLeaf side="left" />}
          />
          <motion.span className="br-door-shade" style={{ opacity: doorShade }} />
        </motion.div>
        <motion.div className="br-door br-door-r" style={{ rotateY: doorRRot }}>
          <SmartImg
            srcs={['door-right']}
            className="br-door-img"
            fallback={<DoorLeaf side="right" />}
          />
          <motion.span className="br-door-shade" style={{ opacity: doorShade }} />
        </motion.div>
      </div>

      <motion.div className="br-knocker-wrap" style={{ opacity: knockerOpacity }}>
        <DoorKnocker onKnock={onKnock} />
      </motion.div>
    </PinnedScene>
  );
}
