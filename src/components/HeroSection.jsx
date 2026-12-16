import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import chandiniPhoto from '../assets/chandini-photo.jpg';

const SOFT_EASE = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const scrollToReminders = () => {
    document.getElementById('reminders')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="intro"
      aria-label="Birthday introduction for Chandini"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'max(4.9rem, calc(env(safe-area-inset-top) + 3.6rem))',
        paddingBottom: 'max(2rem, calc(env(safe-area-inset-bottom) + 1.25rem))',
        overflowX: 'clip',
        overflowY: 'hidden',
        background:
          'radial-gradient(ellipse 72% 58% at 14% 20%, rgba(248, 222, 230, 0.62) 0%, transparent 64%), radial-gradient(ellipse 68% 62% at 88% 14%, rgba(229, 218, 245, 0.56) 0%, transparent 62%), radial-gradient(ellipse 74% 56% at 72% 90%, rgba(246, 232, 213, 0.52) 0%, transparent 60%), linear-gradient(180deg, #FDF8F5 0%, #FCF4F0 100%)',
      }}
    >
      {/* Delicate animated botanical linework framing the intro */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 280"
        fill="none"
        style={{
          position: 'absolute',
          top: '0',
          left: '-36px',
          width: 'clamp(150px, 24vw, 270px)',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      >
        <motion.path
          d="M12 248 C 46 186, 102 126, 210 26"
          stroke="#C895A7"
          strokeWidth="1.05"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: SOFT_EASE, delay: 0.25 }}
        />
        <motion.path
          d="M72 162 C 58 134, 60 106, 78 90 C 90 112, 86 142, 72 162Z"
          fill="#F6DFE5"
          stroke="#C895A7"
          strokeWidth="0.9"
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: SOFT_EASE, delay: 0.7 }}
        />
        <motion.path
          d="M116 116 C 148 122, 174 114, 188 94 C 166 82, 136 92, 116 116Z"
          fill="#ECE4F5"
          stroke="#B4A1CB"
          strokeWidth="0.9"
          style={{ transformBox: 'fill-box', transformOrigin: 'left center' }}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: SOFT_EASE, delay: 0.92 }}
        />
      </svg>

      {/* Soft twinkling hero accent stars */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="animate-sparkle"
        style={{
          position: 'absolute',
          top: '18%',
          right: '14%',
          width: 14,
          height: 14,
          '--twinkle-dur': '4.6s',
          '--twinkle-delay': '0.5s',
          pointerEvents: 'none',
        }}
      >
        <path
          d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z"
          fill="#D4B287"
        />
      </svg>

      <div className="section-inner" style={{ position: 'relative', zIndex: 2, marginBlock: 'auto' }}>
        <div
          style={{
            display: 'grid',
            gap: 'clamp(2.6rem, 6vw, 4.5rem)',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          <style>{`
            .hero-grid {
              grid-template-columns: 1fr;
              text-align: center;
            }
            .hero-actions {
              justify-content: center;
              flex-wrap: wrap;
            }
            .hero-sub {
              margin-inline: auto;
            }
            .hero-polaroid-wrap {
              max-width: clamp(256px, 86vw, 396px);
            }
            @media (min-width: 900px) {
              .hero-grid {
                grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
                text-align: left;
              }
              .hero-actions {
                justify-content: flex-start;
              }
              .hero-sub {
                margin-inline: 0;
              }
              .hero-polaroid-wrap {
                max-width: clamp(310px, 34vw, 424px);
              }
            }
          `}</style>

          {/* Left Editorial Typography Column */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: SOFT_EASE }}
              className="font-script"
              style={{
                margin: '0 0 0.85rem',
                fontSize: 'clamp(1.22rem, 2.8vw, 1.48rem)',
                color: 'var(--rose-deep)',
                opacity: 0.9,
              }}
            >
              with warmth, a little after the day
            </motion.p>

            <h1
              className="font-serif"
              style={{
                margin: 0,
                fontSize: 'clamp(2.5rem, 9.2vw, 5.85rem)',
                fontWeight: 300,
                lineHeight: 1.03,
                letterSpacing: '-0.025em',
                color: 'var(--ink)',
              }}
            >
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.18, ease: SOFT_EASE }}
                >
                  Happiest Birthday,
                </motion.span>
              </span>
              <span style={{ display: 'inline-block', position: 'relative', marginTop: '0.06em' }}>
                <motion.span
                  style={{
                    display: 'inline-block',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: 'var(--rose-deep)',
                  }}
                  initial={{ y: '40%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.34, ease: SOFT_EASE }}
                >
                  Chandini!
                </motion.span>
                {/* Delicate hand-drawn underline swoosh */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 22"
                  fill="none"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    left: '-4px',
                    right: '-4px',
                    bottom: '-6px',
                    width: 'calc(100% + 8px)',
                    height: '16px',
                    pointerEvents: 'none',
                  }}
                >
                  <motion.path
                    d="M4 15 C 68 5, 194 4, 274 13"
                    stroke="rgba(216, 152, 172, 0.72)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.05, delay: 0.85, ease: SOFT_EASE }}
                  />
                </svg>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.56, ease: SOFT_EASE }}
              className="hero-sub font-serif"
              style={{
                marginTop: '1.75rem',
                marginBottom: 0,
                maxWidth: '470px',
                fontSize: 'clamp(1.22rem, 2.7vw, 1.5rem)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.5,
                color: 'var(--ink-soft)',
              }}
            >
              A little late, perhaps. But a little appreciation is never late.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.78, ease: SOFT_EASE }}
              className="hero-actions"
              style={{
                marginTop: '2.35rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
              }}
            >
              <button
                type="button"
                onClick={scrollToReminders}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.68rem 1.35rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(186, 138, 156, 0.38)',
                  background: 'rgba(255, 251, 248, 0.72)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  color: 'var(--ink)',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 22px -14px rgba(84, 52, 68, 0.2)',
                }}
              >
                <span>Begin reading</span>
                <ArrowDown size={14} strokeWidth={1.7} aria-hidden="true" />
              </button>

              <span className="eyebrow" style={{ fontSize: '0.62rem', opacity: 0.8 }}>
                Made just for you
              </span>
            </motion.div>
          </div>

          {/* Right Keepsake Polaroid / Optional Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: -3.5 }}
            animate={{ opacity: 1, y: 0, rotate: -1.6 }}
            whileHover={{ rotate: 0, y: -4 }}
            transition={{ duration: 1.0, delay: 0.42, ease: SOFT_EASE }}
            className="hero-polaroid-wrap"
            style={{
              position: 'relative',
              width: '100%',
              marginInline: 'auto',
            }}
          >
            {/* Washi tape accent */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-13px',
                left: '50%',
                width: '96px',
                height: '26px',
                marginLeft: '-48px',
                transform: 'rotate(-2.2deg)',
                zIndex: 4,
                background:
                  'repeating-linear-gradient(115deg, rgba(235, 206, 218, 0.62) 0px, rgba(235, 206, 218, 0.62) 8px, rgba(238, 229, 246, 0.56) 8px, rgba(238, 229, 246, 0.56) 16px)',
                borderLeft: '1px solid rgba(255,255,255,0.45)',
                borderRight: '1px solid rgba(255,255,255,0.45)',
                boxShadow: '0 3px 8px -4px rgba(84, 52, 68, 0.2)',
                pointerEvents: 'none',
              }}
            />

            {/* Cream matted Polaroid frame */}
            <figure
              style={{
                position: 'relative',
                margin: 0,
                background: 'linear-gradient(180deg, #FFFDFA 0%, #FBF4EE 100%)',
                padding: 'clamp(10px, 2.8vw, 14px) clamp(10px, 2.8vw, 14px) clamp(40px, 8vw, 48px)',
                borderRadius: '6px',
                border: '1px solid rgba(188, 152, 166, 0.26)',
                boxShadow: 'var(--shadow-paper)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  border: '1px solid rgba(190, 156, 168, 0.24)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  background: '#F6ECEF',
                }}
              >
                <img
                  src={chandiniPhoto}
                  alt="Chandini smiling with friends"
                  loading="eager"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center center',
                    display: 'block',
                    filter: 'contrast(1.015) saturate(1.02)',
                  }}
                />
              </div>

              {/* Handwritten polaroid caption */}
              <figcaption
                className="font-script"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 'clamp(9px, 2vw, 12px)',
                  margin: 0,
                  textAlign: 'center',
                  fontSize: 'clamp(1.05rem, 3.2vw, 1.2rem)',
                  color: 'var(--ink-soft)',
                }}
              >
                Chandini — worth celebrating
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue — kept in normal flex flow so it never overlaps on short screens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.9 }}
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: 'clamp(2.4rem, 5vh, 3.4rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          pointerEvents: 'none',
        }}
      >
        <span className="font-script" style={{ fontSize: '0.95rem', color: 'var(--ink-muted)' }}>
          scroll slowly
        </span>
        <span
          className="animate-scroll-stem"
          style={{
            width: '1px',
            height: '26px',
            background: 'linear-gradient(180deg, rgba(190, 128, 148, 0.7), transparent)',
          }}
        />
      </motion.div>
    </section>
  );
}
