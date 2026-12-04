import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react';
import { DATA, toBengaliDigits } from '../data/content';
import {
  clampRange,
  Flourish,
  InkTitle,
  PinnedScene,
  SmartImg,
  useSceneProgress,
} from './Shared';

const UNROLL_RANGE = [0.08, 0.2];
const TRACK_RANGE = [0.22, 0.91];

function smoothStepTrack(t, count) {
  if (count < 2) return 0;
  const scaled = Math.min(1, Math.max(0, t)) * (count - 1);
  const idx = Math.min(count - 2, Math.floor(scaled));
  const local = Math.min(1, Math.max(0, (scaled - idx - 0.28) / 0.44));
  return idx + local * local * (3 - 2 * local);
}

export function EventsScroll() {
  const content = DATA.events;
  const count = content.items.length;
  const sceneRef = useRef(null);
  const windowRef = useRef(null);
  const trackRef = useRef(null);

  const p = useSceneProgress(sceneRef);
  const maxShift = useMotionValue(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const first = track?.firstElementChild;
      if (!track || !first) return;
      maxShift.set(first.offsetWidth * (count - 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (windowRef.current) ro.observe(windowRef.current);
    return () => ro.disconnect();
  }, [maxShift, count]);

  const titleProgress = clampRange(p, 0, 0.08);
  const flourishProgress = clampRange(p, 0.03, 0.1);
  const unroll = clampRange(p, UNROLL_RANGE[0], UNROLL_RANGE[1]);
  const trackProg = clampRange(p, TRACK_RANGE[0], TRACK_RANGE[1]);

  const rodLX = useTransform(
    unroll,
    (u) => `calc((50cqw - var(--rod)) * ${(1 - u).toFixed(4)})`
  );
  const rodRX = useTransform(
    unroll,
    (u) => `calc((50cqw - var(--rod)) * ${(u - 1).toFixed(4)})`
  );
  const clothClip = useTransform(
    unroll,
    (u) => `inset(0 ${50 * (1 - u)}% 0 ${50 * (1 - u)}%)`
  );
  const trackX = useTransform(
    [trackProg, maxShift],
    ([t, max]) => -(smoothStepTrack(t, count) / (count - 1)) * max
  );
  const countOpacity = useTransform(p, [0.18, 0.24], [0, 1]);
  const hintOpacity = useTransform(p, [0, 0.12, 0.2], [0, 1, 0]);

  useMotionValueEvent(trackProg, 'change', (t) => {
    const idx = Math.round(smoothStepTrack(t, count));
    setActive((prev) => (prev === idx ? prev : idx));
  });

  return (
    <PinnedScene
      id="events"
      className="ev"
      length={1.4 + count * 0.75}
      sceneRef={sceneRef}
    >
      <div className="alpona-mark ev-mark ev-mark-a" />
      <div className="alpona-mark ev-mark ev-mark-b" />

      <div className="ev-head">
        <InkTitle progress={titleProgress}>{content.title}</InkTitle>
        <Flourish progress={flourishProgress} className="ev-flourish" />
      </div>

      <div className="ev-scroll">
        <motion.div
          className="ev-cloth"
          style={{ clipPath: clothClip, WebkitClipPath: clothClip }}
        >
          <span className="ev-band ev-band-top" aria-hidden="true" />
          <div className="ev-window" ref={windowRef}>
            <motion.ol className="ev-track" ref={trackRef} style={{ x: trackX }}>
              {content.items.map((item, idx) => (
                <li
                  key={item.id}
                  className={`ev-panel ev-${item.id} ${idx === active ? 'is-on' : ''}`}
                >
                  <figure className="ev-pic">
                    <SmartImg
                      srcs={[`${item.image}-soft`, item.image]}
                      alt={item.name}
                      className="ev-img"
                    />
                  </figure>
                  <div className="ev-meta">
                    <h3 className="ev-name">{item.name}</h3>
                    <p className="ev-day">{item.day}</p>
                    <p className="ev-time">{item.time}</p>
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>
          <span className="ev-band ev-band-bottom" aria-hidden="true" />
        </motion.div>

        <motion.span className="ev-rod ev-rod-l" style={{ x: rodLX }} aria-hidden="true" />
        <motion.span className="ev-rod ev-rod-r" style={{ x: rodRX }} aria-hidden="true" />
      </div>

      <motion.p className="ev-hint" style={{ opacity: hintOpacity }}>
        {content.hint}
      </motion.p>

      <motion.p
        className="ev-count"
        aria-live="polite"
        style={{ opacity: countOpacity }}
      >
        <span>{toBengaliDigits(active + 1)}</span> / {toBengaliDigits(count)}
      </motion.p>
    </PinnedScene>
  );
}
