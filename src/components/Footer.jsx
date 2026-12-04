import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue } from 'motion/react';
import { DATA, EASE } from '../data/content';
import { Flourish, InkTitle, SmartImg } from './Shared';
import { burstPetals, showerPetals } from './PetalsCanvas';

export function Footer() {
  const content = DATA.footer;
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.8, once: true });
  const titleProgress = useMotionValue(0);
  const [hasArt, setHasArt] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!inView) return;
    showerPetals();
    const ctrl = animate(titleProgress, 1, { duration: 1.2, ease: EASE });
    return () => ctrl.stop();
  }, [inView, titleProgress]);

  const onShower = (e) => {
    burstPetals(e.clientX, e.clientY, 30, 1.2);
    showerPetals();
  };

  const onShare = async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) {
        await navigator.share({
          title: content.shareText,
          text: content.shareText,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(`${content.shareText}\n${url}`);
      setNote(content.copied);
      window.setTimeout(() => setNote(''), 2400);
    } catch {
      // ignore user cancel
    }
  };

  return (
    <footer ref={ref} className={`ft ${hasArt ? 'has-art' : ''}`}>
      <div className="ft-art">
        <SmartImg
          srcs={['finale']}
          wide="finale-wide"
          className="ft-img"
          onPick={() => setHasArt(true)}
        />
      </div>
      {!hasArt && <SmartImg srcs={['alpona-ring']} className="ft-orn" />}
      <div className="ft-shade" aria-hidden="true" />

      <div className="ft-inner">
        <InkTitle progress={titleProgress} className="ft-line">
          {content.line}
        </InkTitle>
        <Flourish progress={titleProgress} className="ft-flourish" />

        <motion.p
          className="ft-names"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
        >
          {content.names}
        </motion.p>

        <motion.div
          className="ft-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
        >
          <button type="button" className="ft-btn ft-btn-gold" onClick={onShower}>
            {content.shower}
          </button>
          <button type="button" className="ft-btn" onClick={onShare}>
            {content.share}
          </button>
        </motion.div>

        <p className="ft-note" aria-live="polite">
          {note}
        </p>
      </div>
    </footer>
  );
}
