import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SOFT_EASE = [0.22, 1, 0.36, 1];

const REMINDERS = [
  {
    numeral: 'i.',
    text: 'You are genuinely one of the prettiest people.',
    whisper: 'and not just appearances',
    accent: 'rgba(224, 158, 178, 0.55)',
    dot: '#CF849B',
  },
  {
    numeral: 'ii.',
    text: 'Never underestimate how special your presence is.',
    whisper: 'read this twice',
    accent: 'rgba(191, 170, 219, 0.58)',
    dot: '#A48EC2',
  },
  {
    numeral: 'iii.',
    text: "You deserve happiness that doesn't have to be questioned.",
    whisper: 'the quiet, steady kind',
    accent: 'rgba(218, 182, 140, 0.6)',
    dot: '#C89E71',
  },
  {
    numeral: 'iv.',
    text: 'Your dreams are worth chasing.',
    whisper: 'every single one of them',
    accent: 'rgba(224, 158, 178, 0.55)',
    dot: '#CF849B',
  },
  {
    numeral: 'v.',
    text: 'Never stop being the person you are.',
    whisper: 'the world needs more of it',
    accent: 'rgba(191, 170, 219, 0.58)',
    dot: '#A48EC2',
  },
  {
    numeral: 'vi.',
    text: 'I genuinely hope I get to see you achieve everything you dream of.',
    whisper: 'always rooting for you',
    accent: 'rgba(218, 182, 140, 0.6)',
    dot: '#C89E71',
  },
];

function ReminderItem({ item, index }) {
  const isRight = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, ease: SOFT_EASE, delay: 0.05 }}
      className={`reminder-row ${isRight ? 'is-right' : 'is-left'}`}
      style={{
        position: 'relative',
        paddingBlock: 'clamp(1.7rem, 4.4vh, 2.9rem)',
      }}
    >
      {/* Botanical node pinned to the scroll thread */}
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, ease: SOFT_EASE, delay: 0.14 }}
        className="reminder-node"
        style={{
          backgroundColor: item.dot,
          boxShadow: `0 0 0 6px ${item.accent.replace(/0\.\d+\)/, '0.18)')}`,
        }}
      />

      <div className="reminder-content">
        <div
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: '0.35rem 0.65rem',
            marginBottom: '0.55rem',
          }}
        >
          <span
            className="font-serif"
            style={{
              fontStyle: 'italic',
              fontSize: '1.1rem',
              color: item.dot,
              letterSpacing: '0.03em',
            }}
          >
            {item.numeral}
          </span>
          <span
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: '28px',
              height: '1px',
              background: item.accent,
              transform: 'translateY(-3px)',
            }}
          />
          <span
            className="font-script"
            style={{
              fontSize: '1.08rem',
              color: 'var(--ink-muted)',
            }}
          >
            {item.whisper}
          </span>
        </div>

        <p
          className="font-serif"
          style={{
            margin: 0,
            fontSize: 'clamp(1.42rem, 3.8vw, 2.42rem)',
            fontWeight: 400,
            lineHeight: 1.26,
            letterSpacing: '-0.012em',
            color: 'var(--ink)',
            textWrap: 'balance',
          }}
        >
          {item.text}
        </p>

        {/* Subtle ink underline whisper */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SOFT_EASE, delay: 0.28 }}
          className="reminder-underline"
          style={{
            marginTop: '1.05rem',
            width: '68px',
            height: '1.5px',
            borderRadius: '999px',
            '--line-accent': item.accent,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function AppreciationSection() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 68%'],
  });
  const threadScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="reminders"
      aria-labelledby="reminders-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5.2rem, 11vw, 8.8rem) 0 clamp(5.5rem, 11vw, 9rem)',
        background:
          'radial-gradient(ellipse 68% 44% at 88% 18%, rgba(235, 224, 246, 0.45) 0%, transparent 65%), radial-gradient(ellipse 64% 48% at 10% 62%, rgba(248, 222, 231, 0.48) 0%, transparent 65%), linear-gradient(180deg, #FCF4F0 0%, #FDF7F6 52%, #FBF4F3 100%)',
      }}
    >
      <style>{`
        .reminder-track {
          --rail-x: 6px;
          --track-pad: clamp(1.75rem, 6.2vw, 2.35rem);
          position: relative;
          margin-top: clamp(2.8rem, 7vw, 4.8rem);
          padding-left: var(--track-pad);
        }
        .reminder-rail {
          position: absolute;
          top: 0.5rem;
          bottom: 0.5rem;
          left: var(--rail-x);
          width: 1px;
          transform: translateX(-50%);
          background: rgba(182, 146, 160, 0.22);
        }
        .reminder-rail-fill {
          position: absolute;
          inset: 0;
          width: 1.5px;
          margin-left: -0.25px;
          transform-origin: top center;
          background: linear-gradient(180deg, #D594A9 0%, #B39DCF 52%, #D4AB7F 100%);
        }
        .reminder-row {
          width: 100%;
        }
        .reminder-node {
          position: absolute;
          left: calc(var(--rail-x) - var(--track-pad));
          top: calc(clamp(1.7rem, 4.4vh, 2.9rem) + 0.58rem);
          transform: translateX(-50%);
          width: 9px;
          height: 9px;
          border-radius: 999px;
        }
        .reminder-content {
          max-width: 100%;
          text-align: left;
        }
        .reminder-underline {
          transform-origin: left center;
          background: linear-gradient(90deg, var(--line-accent), transparent);
        }

        @media (min-width: 820px) {
          .reminder-track {
            padding-left: 0;
          }
          .reminder-rail {
            left: 50%;
            transform: translateX(-50%);
          }
          .reminder-content {
            max-width: 500px;
          }
          .reminder-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          .reminder-row.is-left .reminder-content {
            grid-column: 1;
            padding-right: clamp(2.1rem, 4.8vw, 4.4rem);
            margin-left: auto;
            text-align: right;
          }
          .reminder-row.is-left .reminder-underline {
            margin-left: auto;
            transform-origin: right center;
            background: linear-gradient(270deg, var(--line-accent), transparent);
          }
          .reminder-row.is-right .reminder-content {
            grid-column: 2;
            padding-left: clamp(2.1rem, 4.8vw, 4.4rem);
            margin-right: auto;
            text-align: left;
          }
          .reminder-node {
            left: 50%;
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div className="section-inner">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: SOFT_EASE }}
          style={{ textAlign: 'center', maxWidth: '640px', marginInline: 'auto' }}
        >
          <p className="eyebrow" style={{ margin: '0 0 1rem' }}>
            01 · a few reminders
          </p>
          <h2
            id="reminders-heading"
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(2.35rem, 6vw, 3.85rem)',
              fontWeight: 300,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
            }}
          >
            Things you should{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--rose-deep)', fontWeight: 400 }}>
              never forget...
            </span>
          </h2>
          <p
            className="font-script"
            style={{
              margin: '0.95rem 0 0',
              fontSize: 'clamp(1.18rem, 2.5vw, 1.38rem)',
              color: 'var(--ink-muted)',
            }}
          >
            keep scrolling, take your time with each one
          </p>
        </motion.div>

        {/* Vertical Scroll-Drawn Thread & Staggered Reminders */}
        <div ref={trackRef} className="reminder-track">
          <div aria-hidden="true" className="reminder-rail">
            <motion.div className="reminder-rail-fill" style={{ scaleY: threadScaleY }} />
          </div>

          {REMINDERS.map((item, idx) => (
            <ReminderItem key={item.numeral} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
