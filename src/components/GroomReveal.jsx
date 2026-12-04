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
import { visitWithPrajapati } from './Prajapati';

const wait = (ms) => new Promise((r) => window.setTimeout(r, ms));
const STRAND_HEIGHTS = [0.97, 0.8, 0.9, 0.74, 1, 0.84, 0.93, 0.78];

function PhoolStrand({ index, total, progress, swing }) {
  const half = total / 2;
  const isLeft = index < half;
  const dir = isLeft ? -1 : 1;
  const startX = ((index + 0.5) / total) * 100;
  const edge = (((isLeft ? index : total - 1 - index) + 0.6) / half) * 14;
  const endX = isLeft ? edge : 100 - edge;
  const distFromCenter = Math.abs(index + 0.5 - half) / half;
  const delay = 0.03 + distFromCenter * 0.12;
  const seg = clampRange(progress, delay, delay + 0.3);

  const x = useTransform(
    seg,
    (t) => `${startX + (endX - startX) * (1 - Math.pow(1 - t, 3))}cqw`
  );
  const rotate = useTransform(seg, [0, 0.3, 0.65, 1], [0, dir * 9, dir * -4, 0]);
  const swayRot = useTransform(
    swing,
    (s) => s * (index % 2 ? 1 : -1) * (0.6 + distFromCenter)
  );
  const height = STRAND_HEIGHTS[index % STRAND_HEIGHTS.length];

  return (
    <motion.div
      className="gr-strand"
      style={{ x, height: `${height * 100}%`, rotate }}
    >
      <motion.span className="gr-strand-swing" style={{ rotate: swayRot }}>
        <SmartImg
          srcs={[`phool-strand-${(index % 5) + 1}`, `phool-strand-${(index % 2) + 1}`]}
          alt=""
          className="gr-strand-img"
          eager
        />
      </motion.span>
    </motion.div>
  );
}

export function GroomReveal() {
  const content = DATA.groom;
  const sceneRef = useRef(null);
  const textRef = useRef(null);
  const wordRef = useRef(null);
  const artRef = useRef(null);

  const lenis = useLenis();
  const isDesktop = useIsDesktop();
  const p = useSceneProgress(sceneRef);
  const toporCtrl = useAnimationControls();
  const straightening = useRef(false);

  const [picked, setPicked] = useState('groom-bg');
  const titleParts = splitWordForHat(content.title, DATA.couple.groomShort);
  const wordPos = useWordOffset(wordRef, textRef);
  const isArch = picked === 'groom-bg';
  const strandCount = isDesktop ? 12 : 9;

  const zoom = useTransform(p, [0.02, 0.5], [1.25, 1]);
  const swing = useTransform(p, [0, 0.03, 0.06], [0, 3, 0]);
  const titleProgress = clampRange(p, 0.36, 0.54);
  const flourishProgress = clampRange(p, 0.46, 0.6);

  const toporDrop = clampRange(p, 0.56, 0.7);
  const toporY = useTransform(
    toporDrop,
    [0, 0.62, 0.8, 0.92, 1],
    ['-1600%', '5%', '-8%', '2%', '0%']
  );
  const toporRot = useTransform(
    toporDrop,
    [0, 0.62, 0.8, 0.92, 1],
    [-40, 26, 9, 18, 15]
  );
  const toporOpacity = useTransform(toporDrop, [0, 0.08], [0, 1]);

  const lineOpacity = useTransform(p, [0.7, 0.8], [0, 1]);
  const lineY = useTransform(p, [0.7, 0.8], [14, 0]);
  const cueOpacity = useTransform(p, [0, 0.05], [1, 0]);

  const onCueClick = () => {
    const el = sceneRef.current;
    if (!el) return;
    const targetY = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.86;
    scrollToTarget(lenis, targetY, 3.2);
  };

  const onToporHover = () => {
    if (!straightening.current) {
      toporCtrl.start({ rotate: [0, -7, 5, -2, 0], transition: { duration: 0.8 } });
    }
  };

  const onToporClick = async () => {
    if (straightening.current) return;
    straightening.current = true;
    await toporCtrl.start({
      rotate: -15,
      y: -6,
      transition: { type: 'spring', stiffness: 260, damping: 14 },
    });
    await wait(1100);
    await toporCtrl.start({
      rotate: [-15, 5, -2, 0],
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    });
    straightening.current = false;
  };

  const onArtClick = () => {
    const r = artRef.current?.getBoundingClientRect();
    if (r) {
      visitWithPrajapati(r.left + r.width * 0.55, r.top + r.height * (isArch ? 0.2 : 0.4));
    }
  };

  return (
    <PinnedScene
      id="groom"
      className={`gr ${isArch ? 'gr-is-arch' : 'gr-is-full'}`}
      length={2.8}
      sceneRef={sceneRef}
    >
      <TuniLights
        className="gr-lights"
        rows={2}
        swags={isDesktop ? 4 : 2}
        count={isDesktop ? 10 : 7}
        sag={13}
      />

      <div className="gr-area">
        <div className="gr-frame">
          <button
            ref={artRef}
            type="button"
            className="gr-art"
            onClick={onArtClick}
            aria-label={content.title}
          >
            <motion.span className="gr-zoom" style={{ scale: zoom }}>
              <SmartImg
                srcs={['bor-hero', 'groom-bg']}
                wide="bor-hero-desk"
                alt=""
                className="gr-img"
                onPick={setPicked}
              />
            </motion.span>
          </button>
          {isArch && <span className="gr-arch-line" aria-hidden="true" />}
        </div>

        <div className="gr-curtain" aria-hidden="true">
          <span className="gr-cord" />
          {Array.from({ length: strandCount }, (_, i) => (
            <PhoolStrand
              key={`${strandCount}-${i}`}
              index={i}
              total={strandCount}
              progress={p}
              swing={swing}
            />
          ))}
        </div>

        <motion.button
          type="button"
          className="gr-cue"
          style={{ opacity: cueOpacity }}
          onClick={onCueClick}
        >
          পর্দা সরান
        </motion.button>
      </div>

      <div className="gr-text" ref={textRef}>
        <InkTitle progress={titleProgress} className="gr-title">
          {titleParts.before && <>{titleParts.before} </>}
          <span ref={wordRef} className="gr-hat">
            {titleParts.hat}
          </span>
          {titleParts.after && (
            <>
              <br />
              {titleParts.after}
            </>
          )}
        </InkTitle>
        <Flourish progress={flourishProgress} className="gr-flourish" />
        <motion.p className="gr-line" style={{ opacity: lineOpacity, y: lineY }}>
          {content.line}
        </motion.p>

        {wordPos && (
          <motion.button
            type="button"
            className="gr-topor"
            aria-label="টোপর সোজা করুন"
            style={{
              left: wordPos.x,
              top: wordPos.y,
              width: wordPos.w * 0.48,
              y: toporY,
              rotate: toporRot,
              opacity: toporOpacity,
            }}
            onPointerEnter={onToporHover}
            onClick={onToporClick}
          >
            <motion.span className="gr-topor-hat" animate={toporCtrl}>
              <SmartImg srcs={['topor']} alt="" className="gr-topor-img" />
            </motion.span>
          </motion.button>
        )}
      </div>
    </PinnedScene>
  );
}
