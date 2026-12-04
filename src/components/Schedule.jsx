import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DATA, EASE, toBengaliDigits } from '../data/content';
import { Flourish, Reveal, SmartImg } from './Shared';

const DAY_MS = 86400000;

function buildIcsContent() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gaatchhora//Bengali Wedding Invitation//BN_EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];
  const stamp = `${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
  for (const ev of DATA.schedule.ics) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${ev.start.replace(/[-:]/g, '')}`,
      `DTEND:${ev.end.replace(/[-:]/g, '')}`,
      `SUMMARY:${ev.summary}`,
      `DESCRIPTION:${ev.description}`,
      `LOCATION:${ev.location}`,
      'STATUS:CONFIRMED',
      'END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

function downloadIcs() {
  const blob = new Blob([buildIcsContent()], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-invitation.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function FlipDigit({ value }) {
  return (
    <span className="sc-digit">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '-60%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '60%', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Schedule() {
  const content = DATA.schedule;
  const [lang, setLang] = useState('bn');
  const t = content[lang];

  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = new Date(content.countdownTarget).getTime() - now;
  const fmt = (n) => {
    const s = String(n).padStart(2, '0');
    return lang === 'bn' ? toBengaliDigits(s) : s;
  };

  const units = [
    { label: t.countdownLabels.days, value: Math.floor(diff / DAY_MS) },
    { label: t.countdownLabels.hours, value: Math.floor((diff % DAY_MS) / 3600000) },
    { label: t.countdownLabels.minutes, value: Math.floor((diff % 3600000) / 60000) },
    { label: t.countdownLabels.seconds, value: Math.floor((diff % 60000) / 1000) },
  ];

  return (
    <section className="sc block" id="schedule">
      <div className="alpona-mark sc-mark" />
      <div className="wrap">
        <Reveal className="head">
          <div className="sc-switch" role="tablist" aria-label="Language">
            <button
              type="button"
              role="tab"
              aria-selected={lang === 'bn'}
              className={`sc-lang ${lang === 'bn' ? 'is-on' : ''}`}
              onClick={() => setLang('bn')}
            >
              বাংলা
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={lang === 'en'}
              className={`sc-lang ${lang === 'en' ? 'is-on' : ''}`}
              onClick={() => setLang('en')}
            >
              English
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={lang}
              className={`h-title ${lang === 'en' ? 'sc-title-en' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {t.title}
            </motion.h2>
          </AnimatePresence>

          <Flourish inView className="sc-flourish" />
        </Reveal>

        <div className={`sc-events ${lang === 'en' ? 'is-en' : ''}`}>
          {t.events.map((ev, idx) => (
            <Reveal key={idx} delay={idx * 0.1} className="sc-item">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={lang}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <h3>{ev.title}</h3>
                  <Flourish className="sc-mini-flourish" />
                  <p className="sc-date">{ev.date}</p>
                  <p className="sc-time">{ev.time}</p>
                  <p className="sc-venue">
                    <span>{ev.venueLabel}</span>
                    {ev.venue}
                  </p>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          ))}
        </div>

        <Reveal className="sc-count" delay={0.1}>
          {diff > 0 ? (
            <div className="sc-nums">
              {units.map((u) => (
                <div key={u.label} className="sc-num">
                  <FlipDigit value={fmt(u.value)} />
                  <span className="sc-label">{u.label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="sc-msg">
              {diff > -DAY_MS ? t.countdownToday : t.countdownDone}
            </p>
          )}

          <button type="button" className="sc-cal" onClick={downloadIcs}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect
                x="3.5"
                y="5"
                width="17"
                height="15"
                rx="2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M3.5 10h17M8 3v4M16 3v4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            {t.calendarButton}
          </button>
        </Reveal>
      </div>

      <SmartImg srcs={['props-left']} className="sc-prop sc-prop-l" />
      <SmartImg srcs={['props-right']} className="sc-prop sc-prop-r" />
    </section>
  );
}
