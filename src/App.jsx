import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import { preloadMobileAssets, scrollToTarget, useIsDesktop } from './data/content';
import { PaintFilterDefs } from './components/Shared';
import { BgmButton } from './components/BgmButton';
import { FootprintsRail } from './components/FootprintsRail';
import { PetalsCanvas } from './components/PetalsCanvas';
import { Prajapati } from './components/Prajapati';
import { Opening } from './components/Opening';
import { BrideReveal } from './components/BrideReveal';
import { GroomReveal } from './components/GroomReveal';
import { Story } from './components/Story';
import { Families } from './components/Families';
import { EventsScroll } from './components/EventsScroll';
import { Letter } from './components/Letter';
import { Schedule } from './components/Schedule';
import { Footer } from './components/Footer';

function setupTouchSnapFallback() {
  if (
    !window.matchMedia('(pointer: coarse)').matches ||
    CSS.supports('animation-timeline: scroll()')
  ) {
    return undefined;
  }

  let touching = false;
  let timer = 0;
  let lastY = window.scrollY;
  let dir = 1;

  const snap = () => {
    if (touching || document.documentElement.classList.contains('is-gliding')) return;
    const h = window.innerHeight;
    for (const el of document.querySelectorAll('.pin, .block, .ft')) {
      const top = el.getBoundingClientRect().top;
      if (top < 8 || top > h - 8) continue;
      const forward = dir > 0 ? top < h * 0.88 : top < h * 0.12;
      const targetY = window.scrollY + top - (forward ? 0 : h);
      scrollToTarget(undefined, targetY, 0.45);
      return;
    }
  };

  const scheduleSnap = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(snap, 150);
  };

  const onScroll = () => {
    const y = window.scrollY;
    if (y !== lastY) dir = y > lastY ? 1 : -1;
    lastY = y;
    scheduleSnap();
  };

  const onTouchStart = () => {
    touching = true;
  };
  const onTouchEnd = (e) => {
    touching = e.touches.length > 0;
    scheduleSnap();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });

  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
  };
}

function SmoothWrapper({ smooth, children }) {
  return smooth ? (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      {children}
    </ReactLenis>
  ) : (
    <>{children}</>
  );
}

export default function App() {
  const isDesktop = useIsDesktop();

  useEffect(() => {
    preloadMobileAssets();
  }, []);

  useEffect(() => setupTouchSnapFallback(), []);

  return (
    <SmoothWrapper smooth={isDesktop}>
      <MotionConfig reducedMotion="user">
        <PaintFilterDefs />
        <BgmButton />
        {isDesktop && <FootprintsRail />}
        <PetalsCanvas />
        <Prajapati />
        <div className="paper-grain" aria-hidden="true" />
        <main>
          <Opening />
          <BrideReveal />
          <GroomReveal />
          <Story />
          <Families />
          <EventsScroll />
          <Letter />
          <Schedule />
        </main>
        <Footer />
      </MotionConfig>
    </SmoothWrapper>
  );
}
