import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, ChevronDown } from 'lucide-react';

const SOFT_EASE = [0.22, 1, 0.36, 1];

export default function FutureWishSection() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <section
      id="wish"
      aria-labelledby="wish-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5.6rem, 12vw, 9.6rem) 0 clamp(6rem, 12vw, 9.8rem)',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 68% 58% at 50% 42%, rgba(247, 232, 212, 0.65) 0%, transparent 66%), radial-gradient(ellipse 62% 52% at 15% 80%, rgba(235, 224, 245, 0.44) 0%, transparent 62%), radial-gradient(ellipse 58% 48% at 88% 20%, rgba(246, 220, 229, 0.46) 0%, transparent 62%), linear-gradient(180deg, #FAF3EE 0%, #FDF8F3 58%, #F8ECE8 100%)',
      }}
    >
      <div className="section-inner" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, ease: SOFT_EASE }}
          style={{ maxWidth: '760px', marginInline: 'auto', textAlign: 'center' }}
        >
          <p className="eyebrow" style={{ margin: '0 0 1.05rem' }}>
            03 · for the days ahead
          </p>

          <h2
            id="wish-heading"
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(2.4rem, 6.4vw, 4.15rem)',
              fontWeight: 300,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
            }}
          >
            Here&apos;s to everything{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--rose-deep)', fontWeight: 400 }}>
              waiting for you.
            </span>
          </h2>

          {/* Delicate ornamental divider */}
          <div
            aria-hidden="true"
            style={{
              margin: '2.1rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.8rem',
            }}
          >
            <span
              style={{
                width: '48px',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(196, 152, 130, 0.58))',
              }}
            />
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none">
              <path
                d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z"
                fill="#D4A97E"
              />
            </svg>
            <span
              style={{
                width: '48px',
                height: '1px',
                background: 'linear-gradient(270deg, transparent, rgba(196, 152, 130, 0.58))',
              }}
            />
          </div>

          {/* Core heartfelt message */}
          <p
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(1.38rem, 3.2vw, 1.96rem)',
              fontWeight: 400,
              lineHeight: 1.56,
              color: 'var(--ink)',
              letterSpacing: '-0.005em',
            }}
          >
            I hope this next chapter brings you endless happiness, beautiful memories, exciting
            opportunities and countless reasons to smile. I hope you get to experience the life
            you&apos;ve always imagined. And most importantly, I hope you always see yourself as{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--rose-deep)' }}>
              someone worth celebrating.
            </span>
          </p>
        </motion.div>

        {/* Interactive Unfoldable Personal Stationery Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, delay: 0.14, ease: SOFT_EASE }}
          style={{
            marginTop: 'clamp(3.2rem, 7vw, 4.8rem)',
            maxWidth: '640px',
            marginInline: 'auto',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => setLetterOpen((prev) => !prev)}
              aria-expanded={letterOpen}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.55rem',
                maxWidth: '100%',
                padding: 'clamp(0.68rem, 2.2vw, 0.78rem) clamp(1.15rem, 4vw, 1.55rem)',
                borderRadius: '999px',
                background: 'rgba(255, 252, 249, 0.8)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(196, 146, 160, 0.36)',
                color: 'var(--ink)',
                fontSize: 'clamp(0.78rem, 2.4vw, 0.84rem)',
                fontWeight: 500,
                letterSpacing: '0.03em',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-soft)',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
              }}
            >
              <Feather size={15} strokeWidth={1.6} style={{ color: 'var(--rose-deep)' }} />
              <span>{letterOpen ? 'Fold the note back' : 'Read the full belated note'}</span>
              <motion.span
                animate={{ rotate: letterOpen ? 180 : 0 }}
                transition={{ duration: 0.35, ease: SOFT_EASE }}
                style={{ display: 'inline-flex' }}
              >
                <ChevronDown size={15} strokeWidth={1.6} />
              </motion.span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {letterOpen && (
              <motion.article
                key="full-letter"
                initial={{ opacity: 0, height: 0, y: -12 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.62, ease: SOFT_EASE }}
                style={{ overflow: 'hidden' }}
              >
                <div
                  style={{
                    marginTop: '1.8rem',
                    padding: 'clamp(1.5rem, 5vw, 3.2rem) clamp(1.2rem, 5vw, 3rem)',
                    borderRadius: '8px',
                    background: 'linear-gradient(175deg, #FFFDFA 0%, #FCF4ED 100%)',
                    border: '1px solid rgba(194, 154, 166, 0.28)',
                    boxShadow: 'var(--shadow-paper)',
                    position: 'relative',
                  }}
                >
                  {/* Delicate inner stationery frame */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 'clamp(7px, 2vw, 11px)',
                      borderRadius: '4px',
                      border: '1px solid rgba(194, 154, 166, 0.16)',
                      pointerEvents: 'none',
                    }}
                  />

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.65rem 1rem',
                      marginBottom: '1.4rem',
                    }}
                  >
                    <p
                      className="font-script"
                      style={{
                        margin: 0,
                        fontSize: 'clamp(1.45rem, 3.4vw, 1.8rem)',
                        color: 'var(--rose-deep)',
                      }}
                    >
                      Happy belated birthday, Chandini!
                    </p>
                    <span
                      aria-hidden="true"
                      className="eyebrow"
                      style={{
                        fontSize: '0.54rem',
                        letterSpacing: '0.18em',
                        padding: '0.35rem 0.55rem',
                        border: '1px dashed rgba(194, 152, 166, 0.45)',
                        borderRadius: '3px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      A note
                    </span>
                  </div>

                  <div
                    className="font-serif"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.05rem',
                      fontSize: 'clamp(1.12rem, 2.4vw, 1.28rem)',
                      lineHeight: 1.72,
                      color: 'var(--ink-soft)',
                    }}
                  >
                    <p style={{ margin: 0 }}>
                      I know we couldn&apos;t meet on your birthday, but I still wanted to make sure
                      I wished you properly.
                    </p>
                    <p style={{ margin: 0 }}>
                      I genuinely admire you as a person, and I hope you never forget how amazing
                      you are. You&apos;re honestly one of the prettiest people I&apos;ve come
                      across, and I&apos;m not just talking about appearances. There&apos;s
                      something about you that makes you genuinely worth appreciating.
                    </p>
                    <p style={{ margin: 0 }}>
                      I hope life brings you all the happiness, opportunities and beautiful
                      experiences you deserve. I hope you achieve everything you&apos;ve ever
                      dreamed of, keep growing, keep smiling and never settle for less than the
                      happiness you deserve.
                    </p>
                    <p style={{ margin: 0 }}>
                      I know life isn&apos;t always sunshine and rainbows, but I really hope the
                      days ahead are kinder to you and give you plenty of reasons to smile.
                    </p>
                    <p style={{ margin: 0 }}>
                      Keep being yourself, keep shining and please never stop believing in yourself.
                      I genuinely want to see you win in life.
                    </p>
                    <p style={{ margin: 0, color: 'var(--ink)' }}>
                      Once again, happy belated birthday, Chandini! You deserve all the good things
                      coming your way.
                    </p>
                  </div>

                  <div
                    style={{
                      marginTop: '1.75rem',
                      paddingTop: '1.1rem',
                      borderTop: '1px solid rgba(194, 154, 166, 0.2)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem 1rem',
                    }}
                  >
                    <span
                      className="font-script"
                      style={{ fontSize: '1.22rem', color: 'var(--rose-deep)' }}
                    >
                      with warmth, always
                    </span>
                    <span className="eyebrow" style={{ fontSize: '0.58rem' }}>
                      for Chandini
                    </span>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
