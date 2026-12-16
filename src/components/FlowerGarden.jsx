import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';

const SOFT_EASE = [0.22, 1, 0.36, 1];

const FLOWERS = [
  {
    id: 'peony',
    name: 'Blush Peony',
    message: 'Keep growing.',
    sub: 'even on the quiet days',
    stemPath: 'M90 198 C88 158, 96 126, 90 88',
    outerColor: '#EEB7C7',
    innerColor: '#F9DAE3',
    centerColor: '#E8BD7F',
    accentColor: '#CC7E96',
    pollenColors: ['#F4C6D3', '#E8A4B8', '#F8E3B8', '#FFFBF7'],
    leafLeft: 'M90 162 C68 158, 52 142, 48 124 C68 128, 82 144, 90 162Z',
    leafRight: 'M90 144 C112 140, 128 124, 134 106 C112 110, 98 126, 90 144Z',
    outerPetals: 6,
    innerPetals: 6,
    petalKind: 'peony',
    swayDur: '5.4s',
    swayDelay: '0s',
  },
  {
    id: 'cosmos',
    name: 'Lavender Cosmos',
    message: 'Keep smiling.',
    sub: 'it suits you effortlessly',
    stemPath: 'M90 198 C93 154, 83 122, 90 84',
    outerColor: '#CBB7E3',
    innerColor: '#E6DCF5',
    centerColor: '#EBC986',
    accentColor: '#8B73B0',
    pollenColors: ['#D6C6EC', '#B8A0D8', '#F6DFAB', '#FFFBF7'],
    leafLeft: 'M88 158 C66 150, 52 134, 50 116 C70 124, 82 138, 88 158Z',
    leafRight: 'M90 136 C110 130, 126 116, 130 98 C110 104, 96 118, 90 136Z',
    outerPetals: 8,
    innerPetals: 0,
    petalKind: 'cosmos',
    swayDur: '6.1s',
    swayDelay: '-1.4s',
  },
  {
    id: 'buttercup',
    name: 'Champagne Blossom',
    message: 'Keep shining.',
    sub: 'just the way you do',
    stemPath: 'M90 198 C86 162, 95 124, 90 86',
    outerColor: '#F3D0B1',
    innerColor: '#FCE8D5',
    centerColor: '#D9A162',
    accentColor: '#BE8957',
    pollenColors: ['#F5D6B8', '#E7B98B', '#FCF1E3', '#FFFBF7'],
    leafLeft: 'M90 156 C66 154, 52 138, 46 118 C68 122, 82 138, 90 156Z',
    leafRight: 'M91 140 C114 136, 128 120, 134 102 C112 106, 98 122, 91 140Z',
    outerPetals: 5,
    innerPetals: 5,
    petalKind: 'blossom',
    swayDur: '5.8s',
    swayDelay: '-2.2s',
  },
  {
    id: 'ranunculus',
    name: 'Mauve Ranunculus',
    message: 'Good things are coming.',
    sub: 'truly closer than you think',
    stemPath: 'M90 198 C94 160, 86 122, 90 88',
    outerColor: '#DFB3D0',
    innerColor: '#F3DFEC',
    centerColor: '#F2D8A8',
    accentColor: '#A97196',
    pollenColors: ['#E8C2DB', '#CFA0C0', '#F5E4C5', '#FFFBF7'],
    leafLeft: 'M89 164 C66 160, 50 144, 48 126 C68 130, 82 146, 89 164Z',
    leafRight: 'M90 146 C112 140, 126 126, 132 108 C110 112, 98 128, 90 146Z',
    outerPetals: 7,
    innerPetals: 6,
    petalKind: 'ranunculus',
    swayDur: '5.1s',
    swayDelay: '-0.8s',
  },
];

function PetalShape({ kind, color, stroke }) {
  if (kind === 'cosmos') {
    return (
      <path
        d="M0 0 C-9 -14, -12 -32, -4 -44 C-1 -47, 1 -47, 4 -44 C12 -32, 9 -14, 0 0Z"
        fill={color}
        stroke={stroke}
        strokeOpacity="0.22"
        strokeWidth="0.8"
      />
    );
  }
  if (kind === 'blossom') {
    return (
      <path
        d="M0 2 C-16 -6, -21 -28, -9 -40 C-3 -45, 3 -45, 9 -40 C21 -28, 16 -6, 0 2Z"
        fill={color}
        stroke={stroke}
        strokeOpacity="0.2"
        strokeWidth="0.8"
      />
    );
  }
  if (kind === 'ranunculus') {
    return (
      <path
        d="M0 2 C-17 -4, -22 -24, -11 -35 C-5 -39, 5 -39, 11 -35 C22 -24, 17 -4, 0 2Z"
        fill={color}
        stroke={stroke}
        strokeOpacity="0.24"
        strokeWidth="0.75"
      />
    );
  }
  // Peony
  return (
    <path
      d="M0 2 C-18 -2, -23 -26, -12 -38 C-5 -44, 5 -44, 12 -38 C23 -26, 18 -2, 0 2Z"
      fill={color}
      stroke={stroke}
      strokeOpacity="0.22"
      strokeWidth="0.8"
    />
  );
}

function FlowerCard({ flower, isBloomed, onBloom, index }) {
  const [pulseCount, setPulseCount] = useState(0);
  const headRef = useRef(null);

  const handleClick = () => {
    setPulseCount((c) => c + 1);
    let coords = null;
    if (headRef.current) {
      const rect = headRef.current.getBoundingClientRect();
      coords = { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.45 };
    }
    onBloom(flower, index, coords);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay: index * 0.09, ease: SOFT_EASE }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={isBloomed ? `${flower.name}: ${flower.message}` : `Tap to bloom ${flower.name}`}
        aria-pressed={isBloomed}
        className="flower-btn"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '204px',
          background: 'transparent',
          border: 'none',
          padding: '0.25rem 0.25rem 0',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          ref={headRef}
          className="animate-sway"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '180px',
            aspectRatio: '180 / 206',
            '--sway-dur': flower.swayDur,
            '--sway-delay': flower.swayDelay,
          }}
        >
          {/* Subtle invitation ring before blooming */}
          {!isBloomed && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '41%',
                width: '40%',
                aspectRatio: '1 / 1',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
              }}
            >
              <motion.span
                animate={{ scale: [0.92, 1.22, 0.92], opacity: [0.46, 0.12, 0.46] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: index * 0.35 }}
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  borderRadius: '999px',
                  border: `1px solid ${flower.accentColor}`,
                }}
              />
            </div>
          )}

          <svg viewBox="0 0 180 206" width="100%" height="100%" fill="none" style={{ display: 'block', overflow: 'visible' }}>
            {/* Soft shadow grounded at meadow stem base */}
            <ellipse cx="90" cy="198" rx="22" ry="4.5" fill="rgba(94, 116, 96, 0.16)" />

            {/* Stem */}
            <path
              d={flower.stemPath}
              stroke="#6F8A72"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Left leaf */}
            <path
              d={flower.leafLeft}
              fill="#97AF98"
              stroke="#6F8A72"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              className="leaf-layer"
              style={{
                transformOrigin: '90px 160px',
                transform: isBloomed
                  ? 'rotate(-7deg) scale(1.05)'
                  : 'rotate(7deg) scale(0.9)',
              }}
            />
            {/* Right leaf */}
            <path
              d={flower.leafRight}
              fill="#A8BEA9"
              stroke="#6F8A72"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              className="leaf-layer"
              style={{
                transformOrigin: '90px 142px',
                transform: isBloomed
                  ? 'rotate(7deg) scale(1.05)'
                  : 'rotate(-7deg) scale(0.9)',
              }}
            />

            {/* Flower Head */}
            <g transform="translate(90 86)">
              {/* Gentle extra bounce on re-tap after bloom */}
              <motion.g
                key={pulseCount}
                initial={isBloomed && pulseCount > 1 ? { scale: 1.07 } : false}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }}
              >
                {/* Closed green calyx cup */}
                <path
                  d="M-12 6 C-12 -6, -6 -12, 0 -12 C6 -12, 12 -6, 12 6 C6 12, -6 12, -12 6Z"
                  fill="#839B84"
                  className="petal-layer"
                  style={{
                    transform: isBloomed ? 'translateY(8px) scale(0.84)' : 'translateY(2px) scale(1.02)',
                  }}
                />

                {/* Outer petal ring */}
                {Array.from({ length: flower.outerPetals }).map((_, i) => {
                  const baseAngle = (360 / flower.outerPetals) * i;
                  const closedFan = ((i - (flower.outerPetals - 1) / 2) * 5.5).toFixed(1);
                  return (
                    <g
                      key={`outer-${i}`}
                      className="petal-layer"
                      style={{
                        '--petal-delay': isBloomed ? `${i * 0.04}s` : '0s',
                        opacity: isBloomed ? 1 : 0.72,
                        transform: isBloomed
                          ? `rotate(${baseAngle}deg) scale(1)`
                          : `rotate(${closedFan}deg) translateY(-6px) scale(0.38, 0.56)`,
                      }}
                    >
                      <PetalShape
                        kind={flower.petalKind}
                        color={flower.outerColor}
                        stroke={flower.accentColor}
                      />
                    </g>
                  );
                })}

                {/* Inner petal ring */}
                {flower.innerPetals > 0 &&
                  Array.from({ length: flower.innerPetals }).map((_, i) => {
                    const offsetAngle = 180 / flower.innerPetals;
                    const baseAngle = (360 / flower.innerPetals) * i + offsetAngle;
                    const closedFan = ((i - (flower.innerPetals - 1) / 2) * 4).toFixed(1);
                    return (
                      <g
                        key={`inner-${i}`}
                        className="petal-layer"
                        style={{
                          '--petal-delay': isBloomed ? `${0.12 + i * 0.038}s` : '0s',
                          opacity: isBloomed ? 0.96 : 0.42,
                          transform: isBloomed
                            ? `rotate(${baseAngle}deg) scale(0.72)`
                            : `rotate(${closedFan}deg) translateY(-6px) scale(0.28, 0.42)`,
                        }}
                      >
                        <PetalShape
                          kind={flower.petalKind}
                          color={flower.innerColor}
                          stroke={flower.accentColor}
                        />
                      </g>
                    );
                  })}

                {/* Closed bud tip cap (fades away once open) */}
                <path
                  d="M0 -28 C11 -16, 13 -2, 0 5 C-13 -2, -11 -16, 0 -28Z"
                  fill={flower.outerColor}
                  stroke={flower.accentColor}
                  strokeOpacity="0.25"
                  strokeWidth="0.9"
                  className="petal-layer"
                  style={{
                    '--petal-delay': '0s',
                    opacity: isBloomed ? 0 : 1,
                    transform: isBloomed
                      ? 'translateY(-4px) scale(0.18)'
                      : 'translateY(-2px) scale(1)',
                  }}
                />

                {/* Golden/pearl center pistils */}
                <g
                  className="petal-layer"
                  style={{
                    '--petal-delay': isBloomed ? '0.24s' : '0s',
                    opacity: isBloomed ? 1 : 0,
                    transform: isBloomed ? 'scale(1)' : 'scale(0.1)',
                  }}
                >
                  <circle cx="0" cy="0" r={flower.petalKind === 'cosmos' ? 11 : 9.5} fill={flower.centerColor} />
                  <circle cx="-3.5" cy="-2.8" r="1.4" fill="#FFF9EE" opacity="0.82" />
                  <circle cx="3.2" cy="-3.4" r="1.3" fill="#FFF9EE" opacity="0.72" />
                  <circle cx="4.4" cy="2.2" r="1.2" fill="#FFF9EE" opacity="0.78" />
                  <circle cx="-2.2" cy="4.2" r="1.2" fill="#FFF9EE" opacity="0.65" />
                  <circle cx="0.6" cy="-0.4" r="1.4" fill="#FFF9EE" opacity="0.75" />
                </g>
              </motion.g>
            </g>
          </svg>
        </div>
      </button>

      {/* Revealed message slot */}
      <div
        style={{
          minHeight: '94px',
          marginTop: '0.65rem',
          width: '100%',
          maxWidth: '210px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <AnimatePresence mode="wait">
          {isBloomed ? (
            <motion.div
              key="msg"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.55, ease: SOFT_EASE, delay: 0.16 }}
              style={{
                padding: 'clamp(0.62rem, 2.2vw, 0.78rem) clamp(0.65rem, 2.6vw, 1.05rem)',
                borderRadius: '14px',
                background: 'rgba(255, 252, 249, 0.78)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(182, 162, 170, 0.22)',
                boxShadow: '0 10px 24px -16px rgba(74, 88, 76, 0.25)',
                width: '100%',
              }}
            >
              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.12rem, 3.8vw, 1.38rem)',
                  lineHeight: 1.24,
                  color: 'var(--ink)',
                }}
              >
                {flower.message}
              </p>
              <p
                className="font-serif"
                style={{
                  margin: '0.2rem 0 0',
                  fontSize: 'clamp(0.84rem, 2.5vw, 0.94rem)',
                  fontStyle: 'italic',
                  color: 'var(--ink-muted)',
                }}
              >
                {flower.sub}
              </p>
            </motion.div>
          ) : (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="eyebrow"
              style={{
                marginTop: '0.7rem',
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                color: '#7E8F7F',
              }}
            >
              Tap to bloom
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function FlowerGarden({ onFlowerBloom }) {
  const [bloomedIds, setBloomedIds] = useState([]);

  const handleBloom = (flower, index, coords) => {
    const isNew = !bloomedIds.includes(flower.id);
    if (isNew) {
      setBloomedIds((prev) => [...prev, flower.id]);
    }
    if (onFlowerBloom) {
      onFlowerBloom(flower, index, coords, isNew);
    }
  };

  const bloomAll = () => {
    FLOWERS.forEach((f, idx) => {
      if (!bloomedIds.includes(f.id)) {
        setTimeout(() => {
          setBloomedIds((prev) => (prev.includes(f.id) ? prev : [...prev, f.id]));
          if (onFlowerBloom) onFlowerBloom(f, idx, null, true);
        }, idx * 160);
      }
    });
  };

  const resetAll = () => setBloomedIds([]);
  const allBloomed = bloomedIds.length === FLOWERS.length;

  return (
    <section
      id="garden"
      aria-labelledby="garden-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5.2rem, 11vw, 8.6rem) 0 clamp(5.2rem, 10vw, 8rem)',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 70% 52% at 22% 24%, rgba(230, 222, 245, 0.44) 0%, transparent 62%), radial-gradient(ellipse 64% 52% at 84% 72%, rgba(246, 222, 229, 0.44) 0%, transparent 62%), linear-gradient(180deg, #FBF4F3 0%, #F1F4EE 36%, #EEF2EC 72%, #FAF3EE 100%)',
      }}
    >
      <div className="section-inner" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: SOFT_EASE }}
          style={{ textAlign: 'center', maxWidth: '580px', marginInline: 'auto' }}
        >
          <p className="eyebrow" style={{ margin: '0 0 1rem', color: 'var(--sage-deep)' }}>
            02 · a quiet little garden
          </p>
          <h2
            id="garden-heading"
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
            Tap each flower to{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--sage-deep)', fontWeight: 400 }}>
              watch it bloom.
            </span>
          </h2>
          <p
            className="font-script"
            style={{
              margin: '0.85rem 0 0',
              fontSize: 'clamp(1.18rem, 2.5vw, 1.38rem)',
              color: 'var(--ink-muted)',
            }}
          >
            each one holds a gentle wish for you
          </p>

          {/* Subtle frosted progress pill & quick control */}
          <div
            style={{
              marginTop: '1.65rem',
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.45rem 0.85rem',
              maxWidth: '100%',
              padding: '0.48rem 1rem',
              borderRadius: '999px',
              background: 'rgba(255, 252, 249, 0.72)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(126, 148, 128, 0.24)',
            }}
          >
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--sage-deep)',
              }}
            >
              {bloomedIds.length} of {FLOWERS.length} bloomed
            </span>
            <span aria-hidden="true" style={{ width: '1px', height: '12px', background: 'rgba(126, 148, 128, 0.3)' }} />
            <button
              type="button"
              onClick={allBloomed ? resetAll : bloomAll}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.32rem',
                border: 'none',
                background: 'transparent',
                padding: 0,
                cursor: 'pointer',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.08em',
                color: 'var(--ink-soft)',
              }}
            >
              {allBloomed ? (
                <>
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </>
              ) : (
                <>
                  <Sparkles size={12} />
                  <span>Bloom all</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Flower Meadow Grid */}
        <div
          className="garden-grid"
          style={{
            position: 'relative',
            marginTop: 'clamp(2.8rem, 6vw, 4.4rem)',
            display: 'grid',
            gap: 'clamp(1.6rem, 4vw, 2rem) clamp(0.8rem, 2.2vw, 1.5rem)',
            alignItems: 'end',
          }}
        >
          <style>{`
            .garden-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .meadow-hill {
              display: none;
            }
            @media (min-width: 820px) {
              .garden-grid {
                grid-template-columns: repeat(4, minmax(0, 1fr));
              }
              .meadow-hill {
                display: block;
              }
            }
          `}</style>

          {/* Soft curving meadow ground line behind stems on desktop row */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="meadow-hill"
            style={{
              position: 'absolute',
              left: '-4%',
              right: '-4%',
              bottom: '84px',
              width: '108%',
              height: '92px',
              pointerEvents: 'none',
              opacity: 0.55,
              zIndex: -1,
            }}
          >
            <path
              d="M0 78 Q 220 34, 480 68 T 1000 54 L 1000 120 L 0 120 Z"
              fill="rgba(182, 200, 182, 0.28)"
            />
            <path
              d="M0 90 Q 280 58, 560 84 T 1000 72"
              stroke="rgba(130, 152, 132, 0.28)"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>

          {FLOWERS.map((flower, idx) => (
            <FlowerCard
              key={flower.id}
              flower={flower}
              index={idx}
              isBloomed={bloomedIds.includes(flower.id)}
              onBloom={handleBloom}
            />
          ))}
        </div>

        {/* Gentle note once all four flowers have opened */}
        <div style={{ minHeight: '56px', marginTop: '2.6rem', textAlign: 'center' }}>
          <AnimatePresence>
            {allBloomed && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: SOFT_EASE }}
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.18rem, 2.5vw, 1.4rem)',
                  fontStyle: 'italic',
                  color: 'var(--sage-deep)',
                }}
              >
                Look how gently everything opens when you give it a little time.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
