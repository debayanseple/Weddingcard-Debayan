import { useState } from 'react';
import { motion } from 'motion/react';
import { DATA, EASE, useGuestName } from '../data/content';
import { SmartImg } from './Shared';

export function Letter() {
  const content = DATA.letter;
  const guest = useGuestName();
  const [opened, setOpened] = useState(false);

  const reveal = (delay) => ({
    initial: { opacity: 0, y: 10 },
    animate: opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    transition: { duration: 0.7, ease: EASE, delay: 0.9 + delay },
  });

  return (
    <section className="lt block" id="letter">
      <SmartImg srcs={['alpona-ring']} className="lt-orn lt-orn-a" />
      <SmartImg srcs={['alpona-ring']} className="lt-orn lt-orn-b" />

      <div className="wrap lt-stage">
        <motion.div
          className="lt-card"
          onViewportEnter={() => setOpened(true)}
          viewport={{ once: true, margin: '0px 0px -62% 0px' }}
          onClick={() => setOpened(true)}
        >
          <article className="lt-paper">
            <motion.p className="lt-blessing" {...reveal(0)}>
              {content.blessing}
            </motion.p>
            <motion.h2 className="lt-heading" {...reveal(0.1)}>
              {content.heading}
            </motion.h2>
            <motion.p className="lt-salute" {...reveal(0.2)}>
              {guest ? `প্রিয় ${guest},` : content.salutation}
            </motion.p>

            {content.paragraphs.map((text, idx) => (
              <motion.p
                key={idx}
                className={idx === content.paragraphs.length - 1 ? 'lt-note' : 'lt-para'}
                {...reveal(0.3 + idx * 0.12)}
              >
                {text}
              </motion.p>
            ))}

            <motion.div className="lt-sign" {...reveal(0.75)}>
              <span>{content.closing}</span>
              {content.signers.map((signer) => (
                <strong key={signer}>{signer}</strong>
              ))}
            </motion.div>
          </article>

          <motion.div
            className="lt-flap lt-flap-l"
            aria-hidden="true"
            initial={false}
            animate={{ rotateY: opened ? -112 : 0 }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
          />
          <motion.div
            className="lt-flap lt-flap-r"
            aria-hidden="true"
            initial={false}
            animate={{ rotateY: opened ? 112 : 0 }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
          />
        </motion.div>

        <SmartImg srcs={['mangal-ghat']} className="lt-prop lt-prop-l" />
        <SmartImg srcs={['topor-mukut']} className="lt-prop lt-prop-r" />
      </div>
    </section>
  );
}
