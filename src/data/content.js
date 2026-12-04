import { useEffect, useState } from 'react';

export const EASE = [0.22, 1, 0.36, 1];

export const DATA = {
  couple: {
    bride: 'অন্বেষা',
    groom: 'সায়ন',
    groomShort: 'সায়ন',
  },
  opening: {
    blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
    titleTop: 'শুভ',
    titleBottom: 'বিবাহ',
    names: 'অন্বেষা ও সায়ন',
    dateBn: '২৬শে অগ্রহায়ণ ১৪৩৩',
    hint: 'নিচে নামুন',
    tapHint: 'ছুঁয়ে দেখুন',
    guestLine: '{name}, আপনার নিমন্ত্রণ রইল',
  },
  bride: {
    title: 'আমাদের অন্বেষার বিয়ে',
    line: 'লজ্জা পাচ্ছে, তাই জানলার আড়ালে।',
    lineDoor: 'লজ্জা পাচ্ছে, তবু হাসিটা লুকোতে পারছে না।',
  },
  groom: {
    title: 'আমাদের সায়নের বিয়ে',
    line: 'টোপরটা এখনও সোজা করে পরতে শেখেনি।',
  },
  story: {
    title: 'গাঁটছড়া',
    line: 'দুজনের গল্প, তিন লাইনে',
    beats: [
      {
        label: 'প্রথম দেখা',
        text: 'কলেজ স্ট্রিটের এক বইয়ের দোকানে, একই বই দুজনে একসঙ্গে টেনে ধরেছিল।',
      },
      {
        label: 'তারপর',
        text: 'অনেক কাপ চা, অনেক তর্ক, অনেক বৃষ্টির বিকেল।',
      },
      {
        label: 'এবার',
        text: 'সাত পাক, আর বাকি রাস্তাটা একসঙ্গে।',
      },
    ],
  },
  families: {
    title: 'দুই বাড়ি',
    line: 'যাঁদের আশীর্বাদে এই দিন',
    tabs: { bride: 'কনের বাড়ি', groom: 'বরের বাড়ি' },
    bride: [
      { label: 'কনে', value: 'কল্যাণীয়া অন্বেষা' },
      { label: 'পিতা', value: 'শ্রী সুব্রত সেনগুপ্ত' },
      { label: 'মাতা', value: 'শ্রীমতী মধুমিতা সেনগুপ্ত' },
      { label: 'নিবাস', value: 'শিলিগুড়ি' },
    ],
    groom: [
      { label: 'বর', value: 'কল্যাণীয় সায়ন' },
      { label: 'পিতা', value: 'শ্রী অরিন্দম চট্টোপাধ্যায়' },
      { label: 'মাতা', value: 'শ্রীমতী দেবারতি চট্টোপাধ্যায়' },
      { label: 'নিবাস', value: 'বেহালা, কলকাতা' },
    ],
  },
  events: {
    title: 'অনুষ্ঠান',
    hint: 'পট খুলছে, নিচে নামুন',
    items: [
      {
        id: 'aiburobhat',
        image: 'event-aiburobhat',
        name: 'আইবুড়ো ভাত',
        day: 'শুক্রবার, ২৪শে অগ্রহায়ণ',
        time: 'দুপুর ১টা',
      },
      {
        id: 'mehendi',
        image: 'event-mehendi',
        name: 'মেহেন্দি',
        day: 'শনিবার, ২৫শে অগ্রহায়ণ',
        time: 'সন্ধে ৬টা',
      },
      {
        id: 'gayeholud',
        image: 'event-gayeholud',
        name: 'গায়ে হলুদ',
        day: 'রবিবার, ২৬শে অগ্রহায়ণ',
        time: 'সকাল ৯টা',
      },
      {
        id: 'biye',
        image: 'event-biye',
        name: 'বিয়ে',
        day: 'রবিবার, ২৬শে অগ্রহায়ণ',
        time: 'লগ্ন রাত ৮টা ১২ মিনিট',
      },
      {
        id: 'bouvat',
        image: 'event-bouvat',
        name: 'বউভাত',
        day: 'মঙ্গলবার, ২৮শে অগ্রহায়ণ',
        time: 'রাত ৮টা থেকে',
      },
    ],
  },
  letter: {
    blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
    heading: 'সবিনয় নিবেদন',
    salutation: 'মহাশয় / মহাশয়া,',
    paragraphs: [
      'প্রজাপতির আশীর্বাদে আগামী ২৬শে অগ্রহায়ণ ১৪৩৩, রবিবার (ইং ১৩ ডিসেম্বর ২০২৬) আমাদের একমাত্র কন্যা কল্যাণীয়া অন্বেষার সঙ্গে বেহালা, কলকাতা নিবাসী শ্রী অরিন্দম চট্টোপাধ্যায় ও শ্রীমতী দেবারতি চট্টোপাধ্যায়ের পুত্র কল্যাণীয় সায়নের শুভ বিবাহ স্থির হয়েছে।',
      'এই শুভদিনে আপনি সপরিবারে এসে নবদম্পতিকে আশীর্বাদ করলে আমরা খুশি হব।',
      'পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
    ],
    closing: 'বিনীত',
    signers: [
      'শ্রী সুব্রত সেনগুপ্ত',
      'শ্রীমতী মধুমিতা সেনগুপ্ত',
    ],
  },
  schedule: {
    countdownTarget: '2026-12-13T20:12:00+05:30',
    bn: {
      title: 'দিনক্ষণ',
      events: [
        {
          title: 'শুভ বিবাহ',
          date: 'রবিবার, ২৬শে অগ্রহায়ণ ১৪৩৩',
          time: 'লগ্ন রাত ৮টা ১২ মিনিট',
          venueLabel: 'স্থান',
          venue: 'রজনীগন্ধা ভবন, বেহালা, কলকাতা',
        },
        {
          title: 'প্রীতিভোজ (বউভাত)',
          date: 'মঙ্গলবার, ২৮শে অগ্রহায়ণ ১৪৩৩',
          time: 'রাত ৮টা থেকে',
          venueLabel: 'স্থান',
          venue: 'চট্টোপাধ্যায় বাড়ি, বেহালা, কলকাতা',
        },
      ],
      countdownLabels: {
        days: 'দিন',
        hours: 'ঘণ্টা',
        minutes: 'মিনিট',
        seconds: 'সেকেন্ড',
      },
      countdownToday: 'আজ বিয়ে!',
      countdownDone: 'শুভ বিবাহ সম্পন্ন',
      calendarButton: 'ক্যালেন্ডারে রাখুন',
    },
    en: {
      title: 'Programme',
      events: [
        {
          title: 'Wedding',
          date: 'Sunday, 13 December 2026',
          time: 'Muhurat 8:12 pm',
          venueLabel: 'Venue',
          venue: 'Rajanigandha Bhawan, Behala, Kolkata',
        },
        {
          title: 'Reception',
          date: 'Tuesday, 15 December 2026',
          time: '8 pm onwards',
          venueLabel: 'Venue',
          venue: 'Chattopadhyay Bari, Behala, Kolkata',
        },
      ],
      countdownLabels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      countdownToday: 'Today is the Wedding!',
      countdownDone: 'Wedding celebrations completed',
      calendarButton: 'Add to calendar',
    },
    ics: [
      {
        uid: 'wedding-20261213@gaatchhora',
        summary: 'শুভ বিবাহ — অন্বেষা ও সায়ন',
        description: 'অন্বেষা ও সায়নের শুভ বিবাহ',
        location: 'রজনীগন্ধা ভবন, বেহালা, কলকাতা',
        start: '2026-12-13T14:42:00Z',
        end: '2026-12-13T18:30:00Z',
      },
      {
        uid: 'reception-20261215@gaatchhora',
        summary: 'প্রীতিভোজ (বউভাত) — অন্বেষা ও সায়ন',
        description: 'অন্বেষা ও সায়নের প্রীতিভোজ',
        location: 'চট্টোপাধ্যায় বাড়ি, বেহালা, কলকাতা',
        start: '2026-12-15T14:30:00Z',
        end: '2026-12-15T18:00:00Z',
      },
    ],
  },
  footer: {
    line: 'আসবেন কিন্তু।',
    shower: 'ফুল ছড়ান',
    share: 'নিমন্ত্রণ পাঠান',
    shareText: 'অন্বেষা আর সায়নের বিয়ের নিমন্ত্রণ',
    copied: 'লিংক কপি হয়েছে',
    names: 'অন্বেষা ও সায়ন',
  },
};

const MOBILE_ASSETS = new Set([
  'alpona-ring', 'bor-hero', 'bride-bg', 'bride-portrait',
  'event-aiburobhat-soft', 'event-biye-soft', 'event-bouvat-soft',
  'event-gayeholud-soft', 'event-mehendi-soft', 'family-bride',
  'family-groom', 'finale', 'gaatchhora', 'groom-bg', 'groom-portrait',
  'kone-hero', 'mangal-ghat', 'mukut', 'opening-bg',
  'petal-1', 'petal-2', 'petal-3', 'petal-4', 'petal-5', 'petal-6',
  'petal-7', 'petal-8', 'petal-9', 'petal-10', 'petal-11', 'petal-12',
  'phool-strand-1', 'phool-strand-2', 'phool-strand-3',
  'phool-strand-4', 'phool-strand-5',
  'props-left', 'props-right', 'sindoor-disc', 'topor', 'topor-mukut', 'toran',
]);

export function imgUrl(name, isMobile) {
  return isMobile && MOBILE_ASSETS.has(name)
    ? `/img/m/${name}.webp`
    : `/img/${name}.webp`;
}

const PRELOAD_MOBILE = [
  'kone-hero', 'mukut', 'bor-hero',
  'phool-strand-1', 'phool-strand-2', 'phool-strand-3',
  'phool-strand-4', 'phool-strand-5',
  'topor', 'gaatchhora', 'toran', 'family-bride', 'family-groom',
  'mangal-ghat', 'event-aiburobhat-soft', 'event-mehendi-soft',
  'event-gayeholud-soft', 'event-biye-soft', 'event-bouvat-soft', 'finale',
];

export function preloadMobileAssets() {
  if (!window.matchMedia('(max-width: 1023px)').matches) return;
  const step = (idx) => {
    if (idx >= PRELOAD_MOBILE.length) return;
    const img = new Image();
    img.src = imgUrl(PRELOAD_MOBILE[idx], true);
    img.decode().catch(() => {}).finally(() => window.setTimeout(() => step(idx + 1), 60));
  };
  const start = () => window.setTimeout(() => step(0), 900);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

const DESKTOP_MQ = '(min-width: 1024px)';

export function useIsDesktop() {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_MQ).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return matches;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(val) {
  return String(val).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

export function useGuestName() {
  const [name, setName] = useState(null);
  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('to');
      if (param) {
        const clean = decodeURIComponent(param).trim();
        if (clean.length > 0) setName(clean.slice(0, 40));
      }
    } catch {
      // ignore malformed URL params
    }
  }, []);
  return name;
}

export function scrollToTarget(lenis, target, duration) {
  if (lenis) {
    lenis.scrollTo(target, { duration });
    return;
  }
  const doc = document.documentElement;
  const startY = window.scrollY;
  const rawY = typeof target === 'number'
    ? target
    : startY + target.getBoundingClientRect().top;
  const endY = Math.min(rawY, doc.scrollHeight - window.innerHeight);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, endY);
    return;
  }

  doc.classList.add('is-gliding');
  let raf = 0;
  const t0 = performance.now();
  const stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('touchstart', stop);
    doc.classList.remove('is-gliding');
  };
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / (duration * 1000));
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    window.scrollTo(0, startY + (endY - startY) * ease);
    if (p < 1) raf = requestAnimationFrame(tick);
    else stop();
  };
  window.addEventListener('touchstart', stop, { passive: true });
  raf = requestAnimationFrame(tick);
}

export function splitWordForHat(title, word) {
  const parts = title.split(' ');
  let idx = parts.findIndex((p) => p.includes(word));
  if (idx < 0) idx = Math.min(1, parts.length - 1);
  return {
    before: parts.slice(0, idx).join(' '),
    hat: parts[idx],
    after: parts.slice(idx + 1).join(' '),
  };
}

export function useWordOffset(wordRef, containerRef) {
  const [rect, setRect] = useState(null);
  useEffect(() => {
    const measure = () => {
      const el = wordRef.current;
      const box = containerRef.current;
      if (!el || !box) return;
      let x = 0;
      let y = 0;
      let cur = el;
      while (cur && cur !== box) {
        x += cur.offsetLeft;
        y += cur.offsetTop;
        cur = cur.offsetParent;
      }
      if (cur !== box || !el.offsetWidth) return;
      setRect({ x: x + el.offsetWidth / 2, y, w: el.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [wordRef, containerRef]);
  return rect;
}
