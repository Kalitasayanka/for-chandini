import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const SOFT_EASE = [0.22, 1, 0.36, 1];

export default function EnvelopeIntro({ onOpen, onTriggerConfetti }) {
  const [stage, setStage] = useState('idle'); // idle -> opening -> lifted -> leaving
  const envelopeRef = useRef(null);
  const triggeredRef = useRef(false);

  const handleOpen = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setStage('opening');

    // Fire celebratory pastel confetti from the envelope heart center
    setTimeout(() => {
      setStage('lifted');
      if (envelopeRef.current && onTriggerConfetti) {
        const rect = envelopeRef.current.getBoundingClientRect();
        onTriggerConfetti(rect.left + rect.width / 2, rect.top + rect.height * 0.44);
      } else if (onTriggerConfetti) {
        onTriggerConfetti();
      }
    }, 340);

    setTimeout(() => {
      setStage('leaving');
      onOpen();
    }, 1520);
  };

  const isOpen = stage !== 'idle';
  const isLifted = stage === 'lifted' || stage === 'leaving';

  return (
    <motion.section
      aria-label="Opening birthday envelope for Chandini"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.72, ease: SOFT_EASE }}
      className="envelope-intro-wrap"
      style={{
        background:
          'radial-gradient(ellipse 80% 65% at 18% 14%, rgba(246, 214, 224, 0.62) 0%, transparent 62%), radial-gradient(ellipse 75% 65% at 86% 22%, rgba(226, 214, 243, 0.58) 0%, transparent 60%), radial-gradient(ellipse 80% 70% at 50% 96%, rgba(246, 232, 210, 0.65) 0%, transparent 58%), #FDF8F5',
      }}
    >
      {/* Subtle botanical corner linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        style={{
          position: 'absolute',
          top: '-18px',
          left: '-22px',
          width: 'clamp(130px, 22vw, 230px)',
          opacity: 0.42,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M-8 190 C 30 140, 74 96, 152 28"
          stroke="#C999AA"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M44 134 C 34 112, 34 90, 48 76 C 58 92, 56 116, 44 134Z"
          fill="#F4DCE3"
          stroke="#C999AA"
          strokeWidth="0.8"
        />
        <path
          d="M78 100 C 102 104, 122 100, 134 86 C 118 76, 94 82, 78 100Z"
          fill="#ECE4F6"
          stroke="#B5A3CC"
          strokeWidth="0.8"
        />
        <path
          d="M108 68 C 104 48, 108 32, 122 20 C 128 36, 122 54, 108 68Z"
          fill="#F8E9D8"
          stroke="#CAA988"
          strokeWidth="0.8"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        style={{
          position: 'absolute',
          bottom: '-24px',
          right: '-24px',
          width: 'clamp(130px, 22vw, 230px)',
          opacity: 0.4,
          transform: 'rotate(180deg)',
          pointerEvents: 'none',
        }}
      >
        <path
          d="M-8 190 C 30 140, 74 96, 152 28"
          stroke="#B5A3CC"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M52 128 C 42 108, 42 86, 56 72 C 66 88, 64 112, 52 128Z"
          fill="#ECE4F6"
          stroke="#B5A3CC"
          strokeWidth="0.8"
        />
        <path
          d="M84 94 C 108 98, 128 94, 140 80 C 124 70, 100 76, 84 94Z"
          fill="#F4DCE3"
          stroke="#C999AA"
          strokeWidth="0.8"
        />
      </svg>

      {/* Faint decorative twinkling sparkles */}
      {[
        { top: '16%', left: '14%', size: 12, color: '#D8A6B6', dur: '4.4s', delay: '0s' },
        { top: '24%', right: '15%', size: 14, color: '#BFAAD9', dur: '5.1s', delay: '1.1s' },
        { bottom: '20%', left: '12%', size: 10, color: '#D4B48C', dur: '4.8s', delay: '0.6s' },
        { bottom: '16%', right: '16%', size: 12, color: '#DCABC0', dur: '3.9s', delay: '1.8s' },
      ].map((sp, i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="animate-sparkle"
          style={{
            position: 'absolute',
            top: sp.top,
            bottom: sp.bottom,
            left: sp.left,
            right: sp.right,
            width: sp.size,
            height: sp.size,
            '--twinkle-dur': sp.dur,
            '--twinkle-delay': sp.delay,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z"
            fill={sp.color}
          />
        </svg>
      ))}

      {/* Main Centered Stationery Composition */}
      <div className="envelope-intro-inner">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isOpen ? 0.45 : 1, y: 0 }}
          transition={{ duration: 0.75, ease: SOFT_EASE }}
          className="eyebrow"
          style={{ margin: '0 0 1.05rem' }}
        >
          A belated little keepsake
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isOpen ? 0.4 : 1, y: isOpen ? -6 : 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: SOFT_EASE }}
          className="font-serif"
          style={{
            margin: 0,
            fontSize: 'clamp(2.35rem, 8.6vw, 4.9rem)',
            fontWeight: 300,
            lineHeight: 1.04,
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
          }}
        >
          Hey{' '}
          <span style={{ fontStyle: 'italic', color: 'var(--rose-deep)', fontWeight: 400 }}>
            Chandini...
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: isOpen ? 0.4 : 1, y: isOpen ? -4 : 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: SOFT_EASE }}
          className="envelope-sub"
          style={{
            margin: '1rem auto clamp(2rem, 5vw, 3.1rem)',
            maxWidth: '380px',
            fontSize: 'clamp(0.9rem, 2.5vw, 1.06rem)',
            fontWeight: 300,
            lineHeight: 1.65,
            color: 'var(--ink-soft)',
          }}
        >
          Someone made a little corner of the internet just for you.
        </motion.p>

        {/* Interactive 3D Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: isOpen ? 1.03 : 1 }}
          transition={{ duration: 0.95, delay: 0.34, ease: SOFT_EASE }}
          className="envelope-holder"
          style={{ position: 'relative', marginBottom: 'clamp(2rem, 5vw, 3rem)' }}
        >
          {/* Soft ambient shadow under envelope */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '8%',
              right: '8%',
              bottom: '-18px',
              height: '28px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, rgba(108, 66, 86, 0.22) 0%, transparent 72%)',
              filter: 'blur(8px)',
              transform: isLifted ? 'scaleX(1.08)' : 'scaleX(1)',
              transition: 'transform 0.7s ease',
            }}
          />

          <div
            ref={envelopeRef}
            role="button"
            tabIndex={0}
            aria-label="Open birthday envelope"
            onClick={handleOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpen();
              }
            }}
            className={!isOpen ? 'envelope-stage animate-float-gentle' : 'envelope-stage'}
            style={{
              cursor: isOpen ? 'default' : 'pointer',
            }}
          >
            {/* Envelope Back & Soft Interior Liner */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '10px',
                background:
                  'linear-gradient(180deg, #EEDAE2 0%, #E7CDD8 52%, #DFC0CD 100%)',
                boxShadow:
                  '0 22px 48px -20px rgba(90, 52, 70, 0.28), 0 4px 14px -4px rgba(90, 52, 70, 0.1)',
                border: '1px solid rgba(186, 140, 158, 0.3)',
                overflow: 'hidden',
              }}
            >
              {/* Subtle floral pinstripe liner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 240"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.24 }}
              >
                <defs>
                  <pattern id="liner-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="4" cy="4" r="1.2" fill="#A66B82" />
                    <circle cx="13" cy="13" r="0.9" fill="#FFFFFF" />
                  </pattern>
                </defs>
                <rect width="360" height="240" fill="url(#liner-dots)" />
              </svg>
            </div>

            {/* Inner Letter Card (slides up when opened) */}
            <motion.div
              animate={{
                y: isLifted ? '-56%' : '4%',
                rotate: isLifted ? -1.4 : 0,
                scale: isLifted ? 1.02 : 0.98,
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                left: '7%',
                right: '7%',
                top: '10%',
                bottom: '10%',
                zIndex: isLifted ? 3 : 2,
                borderRadius: '8px',
                background: 'linear-gradient(170deg, #FFFDFA 0%, #FDF4EE 100%)',
                border: '1px solid rgba(196, 156, 168, 0.34)',
                boxShadow: '0 14px 32px -12px rgba(84, 50, 66, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'clamp(0.6rem, 3vw, 1.1rem)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 'clamp(5px, 1.6vw, 8px)',
                  borderRadius: '5px',
                  border: '1px solid rgba(202, 162, 174, 0.26)',
                  pointerEvents: 'none',
                }}
              />
              <span
                className="eyebrow"
                style={{ fontSize: 'clamp(0.5rem, 1.6vw, 0.58rem)', letterSpacing: '0.24em', color: '#A57E8E', marginBottom: '0.25rem' }}
              >
                Especially for
              </span>
              <span
                className="font-script"
                style={{
                  fontSize: 'clamp(1.38rem, 5.2vw, 2.2rem)',
                  color: 'var(--ink)',
                  lineHeight: 1.2,
                }}
              >
                Chandini
              </span>
              <span
                aria-hidden="true"
                style={{
                  marginTop: '0.35rem',
                  width: '28px',
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, #CFA0B0, transparent)',
                }}
              />
              <span
                className="font-serif"
                style={{
                  marginTop: '0.3rem',
                  fontSize: 'clamp(0.76rem, 2.4vw, 0.92rem)',
                  fontStyle: 'italic',
                  color: 'var(--rose-deep)',
                }}
              >
                happy belated birthday
              </span>
            </motion.div>

            {/* Left & Right Envelope Fold Flaps */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 4,
                borderRadius: '10px',
                overflow: 'hidden',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: 'polygon(0 0, 52% 54%, 0 100%)',
                  background: 'linear-gradient(125deg, #FCF3F0 0%, #F5E2E8 100%)',
                  borderRight: '1px solid rgba(188, 146, 162, 0.2)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)',
                  background: 'linear-gradient(235deg, #FAF0ED 0%, #F2DCE3 100%)',
                }}
              />
              {/* Bottom Triangular Pocket Flap */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
                  background: 'linear-gradient(180deg, #FDF6F3 0%, #F6E3E8 100%)',
                  filter: 'drop-shadow(0 -2px 5px rgba(105, 68, 84, 0.08))',
                }}
              />
              {/* Fine hairline seam along bottom pocket edges */}
              <svg
                viewBox="0 0 368 242"
                fill="none"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              >
                <path
                  d="M0 242 L184 102 L368 242"
                  stroke="rgba(186, 142, 158, 0.34)"
                  strokeWidth="1"
                />
                <rect
                  x="0.5"
                  y="0.5"
                  width="367"
                  height="241"
                  rx="9.5"
                  stroke="rgba(186, 142, 158, 0.28)"
                />
              </svg>
            </div>

            {/* Top Hinged 3D Flap */}
            <motion.div
              aria-hidden="true"
              animate={{ rotateX: isOpen ? 176 : 0 }}
              transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '62%',
                zIndex: isLifted ? 1 : 6,
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                pointerEvents: 'none',
              }}
            >
              {/* Front Outer Flap */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
                  background: 'linear-gradient(180deg, #FDF5F2 0%, #F4DFE6 100%)',
                }}
              />
              {/* Fine flap contour */}
              <svg
                viewBox="0 0 368 150"
                fill="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <path
                  d="M2 1 L184 146 L366 1"
                  stroke="rgba(186, 142, 158, 0.35)"
                  strokeWidth="1"
                />
              </svg>
              {/* Inner Reverse Flap (visible when rotated open) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: 'rotateX(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
                  background: 'linear-gradient(180deg, #E8CDD7 0%, #F1DEE5 100%)',
                }}
              />
            </motion.div>

            {/* Wax Seal Monogram */}
            <motion.div
              aria-hidden="true"
              animate={
                isOpen
                  ? { scale: 1.25, opacity: 0, y: -12 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.42, ease: SOFT_EASE }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '59%',
                width: 'clamp(44px, 14vw, 58px)',
                aspectRatio: '1 / 1',
                transform: 'translate(-50%, -50%)',
                zIndex: 7,
                pointerEvents: 'none',
                filter: 'drop-shadow(0 6px 12px rgba(105, 50, 70, 0.32))',
              }}
            >
              <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
                <defs>
                  <radialGradient id="wax-grad" cx="35%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#D994A9" />
                    <stop offset="60%" stopColor="#BE6E86" />
                    <stop offset="100%" stopColor="#944B63" />
                  </radialGradient>
                </defs>
                <path
                  d="M32 4C37.5 3.6 43 6.2 47.4 9.8C52 13.5 56.5 17.8 58.2 23.6C60.1 29.8 59 36.8 56 42.6C53.2 48.2 48.4 53.5 42.4 56.4C36.6 59.2 29.6 60.4 23.2 58.5C16.8 56.6 11.4 52 8.2 46.2C4.8 40 3.6 32.4 5.8 25.6C7.8 19.2 12.2 13.6 17.8 9.8C22.2 6.8 26.8 4.4 32 4Z"
                  fill="url(#wax-grad)"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="19.5"
                  stroke="rgba(255, 236, 224, 0.48)"
                  strokeWidth="1"
                />
                <text
                  x="32"
                  y="39"
                  textAnchor="middle"
                  fill="#FFF5EE"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: '24px',
                    fontStyle: 'italic',
                    fontWeight: 500,
                  }}
                >
                  C
                </text>
              </svg>
            </motion.div>
          </div>
        </motion.div>

        {/* Primary Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 10 : 0 }}
          transition={{ duration: 0.75, delay: 0.48, ease: SOFT_EASE }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}
        >
          <button
            type="button"
            className="btn-keepsake"
            onClick={handleOpen}
            disabled={isOpen}
          >
            <span>Open your little surprise</span>
            <Sparkles size={15} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <span
            className="font-script"
            style={{
              fontSize: '1.05rem',
              color: 'var(--ink-muted)',
              opacity: 0.85,
            }}
          >
            or tap the wax seal
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
