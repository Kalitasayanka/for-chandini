import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, RotateCcw, Mail, Wind } from 'lucide-react';

const SOFT_EASE = [0.22, 1, 0.36, 1];

const CANDLES = [
  { id: 0, x: 148, topY: 103, height: 50, body: '#F4C6D4', stripe: '#FFF8F3', dur: '1.45s', delay: '0s' },
  { id: 1, x: 179, topY: 100, height: 58, body: '#D3C1E8', stripe: '#FFF9F5', dur: '1.65s', delay: '-0.4s' },
  { id: 2, x: 210, topY: 97, height: 64, body: '#F6DFC0', stripe: '#FFFDF8', dur: '1.38s', delay: '-0.9s' },
  { id: 3, x: 241, topY: 100, height: 58, body: '#E5B8C9', stripe: '#FFF8F3', dur: '1.58s', delay: '-0.25s' },
  { id: 4, x: 272, topY: 103, height: 50, body: '#C9B7E3', stripe: '#FFF9F5', dur: '1.5s', delay: '-0.7s' },
];

const STARS = [
  { x: '8%', y: '14%', size: 9, dur: '4.2s', delay: '0s' },
  { x: '17%', y: '34%', size: 7, dur: '5.1s', delay: '1.2s' },
  { x: '28%', y: '10%', size: 10, dur: '4.6s', delay: '0.4s' },
  { x: '42%', y: '18%', size: 6, dur: '5.4s', delay: '1.8s' },
  { x: '62%', y: '11%', size: 11, dur: '3.9s', delay: '0.9s' },
  { x: '76%', y: '22%', size: 8, dur: '4.9s', delay: '0.2s' },
  { x: '88%', y: '14%', size: 9, dur: '4.3s', delay: '1.5s' },
  { x: '91%', y: '38%', size: 6, dur: '5.2s', delay: '0.7s' },
  { x: '12%', y: '58%', size: 7, dur: '4.8s', delay: '2.1s' },
  { x: '85%', y: '60%', size: 8, dur: '4.5s', delay: '1.1s' },
];

export default function CakeSurpriseSection({ onAllCandlesOut, onReplayEnvelope }) {
  const [extinguished, setExtinguished] = useState([]);
  const [smokeSeed, setSmokeSeed] = useState({});
  const finaleFiredRef = useRef(false);

  const litCount = CANDLES.length - extinguished.length;
  const allOut = litCount === 0;
  const lightIntensity = litCount / CANDLES.length;

  useEffect(() => {
    if (allOut && !finaleFiredRef.current) {
      finaleFiredRef.current = true;
      const timer = setTimeout(() => {
        if (onAllCandlesOut) onAllCandlesOut();
      }, 360);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [allOut, onAllCandlesOut]);

  const blowCandle = (id) => {
    if (extinguished.includes(id)) return;
    setExtinguished((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSmokeSeed((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const blowAll = () => {
    const remaining = CANDLES.filter((c) => !extinguished.includes(c.id));
    remaining.forEach((c, idx) => {
      setTimeout(() => {
        setExtinguished((prev) => (prev.includes(c.id) ? prev : [...prev, c.id]));
        setSmokeSeed((prev) => ({ ...prev, [c.id]: (prev[c.id] || 0) + 1 }));
      }, idx * 140);
    });
  };

  const relight = () => {
    finaleFiredRef.current = false;
    setExtinguished([]);
    setSmokeSeed({});
  };

  return (
    <section
      id="cake"
      aria-labelledby="cake-heading"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 'clamp(5.2rem, 11vw, 9rem)',
        paddingBottom: 'max(4rem, calc(env(safe-area-inset-bottom) + 2.8rem))',
        overflow: 'hidden',
        color: 'var(--dusk-ink)',
        background:
          'linear-gradient(180deg, #F8ECE8 0%, #DFC7CE 10%, #866677 23%, #3A2936 42%, #291D26 78%, #21161F 100%)',
      }}
    >
      {/* Twinkling stars across the dusky sky */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          transition: 'opacity 1.2s ease',
          opacity: allOut ? 0.95 : 0.45,
        }}
      >
        {STARS.map((star, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            className="animate-sparkle"
            style={{
              position: 'absolute',
              left: star.x,
              top: star.y,
              width: star.size,
              height: star.size,
              '--twinkle-dur': star.dur,
              '--twinkle-delay': star.delay,
            }}
          >
            <path
              d="M12 2C12.8 7.5 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.5 12 2Z"
              fill={idx % 2 === 0 ? '#FBE3C0' : '#E5D6F6'}
            />
          </svg>
        ))}
      </div>

      {/* Warm candlelight aura that softly dims & transforms into moonlit blush when wish is made */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '42%',
          width: 'min(760px, 120vw)',
          height: 'min(520px, 90vw)',
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          transition: 'background 1.1s ease, opacity 1.1s ease',
          opacity: allOut ? 0.6 : 0.25 + lightIntensity * 0.72,
          background: allOut
            ? 'radial-gradient(ellipse at center, rgba(226, 178, 206, 0.24) 0%, rgba(162, 134, 198, 0.14) 42%, transparent 72%)'
            : 'radial-gradient(ellipse at center, rgba(250, 202, 132, 0.28) 0%, rgba(214, 134, 152, 0.12) 45%, transparent 72%)',
        }}
      />

      <div className="section-inner" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, ease: SOFT_EASE }}
          style={{ maxWidth: '580px', marginInline: 'auto' }}
        >
          <p className="eyebrow" style={{ margin: '0 0 1rem', color: '#E3C3B5' }}>
            04 · make a wish
          </p>
          <h2
            id="cake-heading"
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(2.35rem, 6vw, 3.85rem)',
              fontWeight: 300,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: 'var(--dusk-ink)',
            }}
          >
            {allOut ? (
              <>
                Wish made,{' '}
                <span style={{ fontStyle: 'italic', color: '#F3C7D5', fontWeight: 400 }}>
                  Chandini.
                </span>
              </>
            ) : (
              <>
                Blow out the{' '}
                <span style={{ fontStyle: 'italic', color: '#F8D49E', fontWeight: 400 }}>
                  candles.
                </span>
              </>
            )}
          </h2>

          <p
            style={{
              margin: '0.9rem auto 0',
              minHeight: '1.8rem',
              fontSize: '0.96rem',
              fontWeight: 300,
              color: 'var(--dusk-soft)',
              opacity: 0.9,
            }}
          >
            {allOut
              ? 'May every single wish you just made find its way to you.'
              : litCount === CANDLES.length
                ? 'Close your eyes, make a wish, and tap each candle flame.'
                : `${litCount} ${litCount === 1 ? 'flame' : 'flames'} left — keep going.`}
          </p>
        </motion.div>

        {/* Hand-crafted Two-Tier Interactive SVG Cake */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: SOFT_EASE, delay: 0.12 }}
          style={{
            position: 'relative',
            maxWidth: '420px',
            width: '100%',
            margin: 'clamp(1.5rem, 4vw, 2.4rem) auto 0',
          }}
        >
          <svg
            viewBox="0 0 420 350"
            width="100%"
            fill="none"
            style={{ display: 'block', overflow: 'visible' }}
            role="group"
            aria-label="Interactive birthday cake with five candles"
          >
            <defs>
              <linearGradient id="stand-top" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#EADCD6" />
                <stop offset="50%" stopColor="#FFF7F2" />
                <stop offset="100%" stopColor="#DECBC4" />
              </linearGradient>
              <linearGradient id="stand-pedestal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D7C3BC" />
                <stop offset="45%" stopColor="#F8EEE8" />
                <stop offset="100%" stopColor="#C9B2AA" />
              </linearGradient>
              <linearGradient id="tier-bottom" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#DA9FB2" />
                <stop offset="32%" stopColor="#F2C8D5" />
                <stop offset="68%" stopColor="#EBBAC9" />
                <stop offset="100%" stopColor="#CC8EA3" />
              </linearGradient>
              <linearGradient id="tier-top" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#EAD9CF" />
                <stop offset="34%" stopColor="#FFF7F1" />
                <stop offset="72%" stopColor="#F7E8DF" />
                <stop offset="100%" stopColor="#DFC9BE" />
              </linearGradient>
              <radialGradient id="flame-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE4A3" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#F5AE6E" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#F5AE6E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient table shadow */}
            <ellipse cx="210" cy="332" rx="134" ry="12" fill="rgba(12, 6, 12, 0.42)" />

            {/* Porcelain Cake Stand */}
            <path
              d="M174 288 C178 308, 152 320, 126 326 L294 326 C268 320, 242 308, 246 288 Z"
              fill="url(#stand-pedestal)"
            />
            <ellipse cx="210" cy="326" rx="84" ry="9" fill="#E3D2CA" />
            <ellipse cx="210" cy="285" rx="138" ry="19" fill="url(#stand-top)" />
            <ellipse cx="210" cy="281" rx="136" ry="17" fill="#FFF9F5" opacity="0.72" />

            {/* Bottom Cake Tier (Blush Rose Buttercream) */}
            <rect x="92" y="210" width="236" height="72" rx="14" fill="url(#tier-bottom)" />
            <ellipse cx="210" cy="282" rx="118" ry="14" fill="#D596AB" />
            <ellipse cx="210" cy="210" rx="118" ry="16" fill="#F8D8E2" />

            {/* Soft lavender frosting piping dots around bottom rim */}
            {[106, 124, 144, 165, 187, 210, 233, 255, 276, 296, 314].map((cx, i) => {
              const norm = (cx - 210) / 118;
              const cy = 282 + Math.sqrt(Math.max(0, 1 - norm * norm)) * 12.2;
              return (
                <circle
                  key={`bp-${i}`}
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  fill={i % 2 === 0 ? '#FFF6F0' : '#E7DAF4'}
                />
              );
            })}

            {/* Subtle blush-gold sugar pearls on bottom tier */}
            {[
              [122, 248],
              [154, 260],
              [194, 246],
              [228, 262],
              [266, 248],
              [296, 258],
            ].map(([x, y], i) => (
              <circle key={`pearl-${i}`} cx={x} cy={y} r="2.2" fill="#FDEFD8" opacity="0.82" />
            ))}

            {/* Soft cream drip glaze on bottom tier */}
            <path
              d="M92 212 C92 228, 108 232, 114 218 C120 206, 128 242, 140 242 C152 242, 152 222, 166 222 C178 222, 180 238, 192 238 C204 238, 206 218, 220 218 C234 218, 236 244, 248 244 C260 244, 262 224, 276 224 C290 224, 294 236, 304 236 C316 236, 324 224, 328 212 C302 226, 118 226, 92 212 Z"
              fill="#FFF8F4"
              opacity="0.92"
            />

            {/* Top Cake Tier (Warm Ivory Cream) */}
            <rect x="128" y="152" width="164" height="62" rx="12" fill="url(#tier-top)" />
            <ellipse cx="210" cy="214" rx="82" ry="12" fill="#E3CFC5" />
            <ellipse cx="210" cy="152" rx="82" ry="14" fill="#FFFCFA" />

            {/* Soft lavender-pink glaze drips on top tier */}
            <path
              d="M128 154 C132 168, 140 176, 148 176 C158 176, 160 162, 170 162 C180 162, 182 184, 194 184 C204 184, 208 164, 220 164 C232 164, 236 180, 246 180 C256 180, 260 164, 270 164 C278 164, 286 172, 292 154 C270 166, 150 166, 128 154 Z"
              fill="#EFC6D5"
              opacity="0.92"
            />

            {/* Tiny decorative sugar rosettes along middle seam */}
            {[152, 210, 268].map((rx, i) => (
              <g key={`ros-${i}`} transform={`translate(${rx} ${i === 1 ? 216 : 213})`}>
                <circle cx="-4" cy="0" r="3.4" fill="#E2B1C3" />
                <circle cx="4" cy="0" r="3.4" fill="#D4C2E8" />
                <circle cx="0" cy="-3" r="3.4" fill="#F4C9D6" />
                <circle cx="0" cy="1" r="2" fill="#F8E2B4" />
              </g>
            ))}

            {/* 5 Interactive Candles */}
            {CANDLES.map((candle) => {
              const isLit = !extinguished.includes(candle.id);
              const smokeKey = smokeSeed[candle.id] || 0;
              const candleBottomY = candle.topY + candle.height;

              return (
                <g
                  key={candle.id}
                  role="button"
                  tabIndex={isLit ? 0 : -1}
                  className="candle-hit"
                  aria-label={isLit ? `Blow out candle ${candle.id + 1}` : `Candle ${candle.id + 1} blown out`}
                  onClick={() => blowCandle(candle.id)}
                  onKeyDown={(e) => {
                    if (isLit && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      blowCandle(candle.id);
                    }
                  }}
                  style={{ cursor: isLit ? 'pointer' : 'default', outline: 'none' }}
                >
                  <defs>
                    <clipPath id={`candle-clip-${candle.id}`}>
                      <rect
                        x={candle.x - 5}
                        y={candle.topY}
                        width="10"
                        height={candle.height}
                        rx="3"
                      />
                    </clipPath>
                  </defs>

                  {/* Generous mobile-friendly hit area */}
                  <rect
                    x={candle.x - 15}
                    y={candle.topY - 46}
                    width="30"
                    height={candle.height + 52}
                    fill="transparent"
                  />

                  {/* Subtle keyboard focus indicator */}
                  <circle
                    cx={candle.x}
                    cy={candle.topY - 19}
                    r="18"
                    stroke="#F8D8A6"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                    className="candle-focus-ring"
                    style={{ opacity: 0, transition: 'opacity 0.2s ease', pointerEvents: 'none' }}
                  />

                  {/* Subtle candle base shadow */}
                  <ellipse cx={candle.x} cy={candleBottomY} rx="6.5" ry="2.4" fill="rgba(160, 120, 118, 0.34)" />

                  {/* Candle body */}
                  <rect
                    x={candle.x - 5}
                    y={candle.topY}
                    width="10"
                    height={candle.height}
                    rx="3"
                    fill={candle.body}
                  />
                  {/* Delicate diagonal stripes clipped cleanly inside the candle body */}
                  <path
                    clipPath={`url(#candle-clip-${candle.id})`}
                    d={`M${candle.x - 7} ${candle.topY + 13} L${candle.x + 7} ${candle.topY + 3}
                        M${candle.x - 7} ${candle.topY + 27} L${candle.x + 7} ${candle.topY + 17}
                        M${candle.x - 7} ${candle.topY + 41} L${candle.x + 7} ${candle.topY + 31}`}
                    stroke={candle.stripe}
                    strokeWidth="2.4"
                    strokeOpacity="0.72"
                  />
                  {/* Slight top wax rim */}
                  <ellipse cx={candle.x} cy={candle.topY} rx="5" ry="1.8" fill="#FFF9F4" opacity="0.88" />

                  {/* Wick */}
                  <line
                    x1={candle.x}
                    y1={candle.topY}
                    x2={candle.x}
                    y2={candle.topY - 8}
                    stroke="#463236"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  {/* Brief glowing ember right after being blown out */}
                  {!isLit && (
                    <motion.circle
                      key={`ember-${smokeKey}`}
                      cx={candle.x}
                      cy={candle.topY - 8}
                      r="1.9"
                      fill="#FF9F5A"
                      initial={{ opacity: 0.95, scale: 1.2 }}
                      animate={{ opacity: 0, scale: 0.4 }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                    />
                  )}

                  {/* Soft rising curling smoke wisps */}
                  {!isLit && smokeKey > 0 && (
                    <g key={`smoke-${smokeKey}`} aria-hidden="true">
                      <circle
                        cx={candle.x}
                        cy={candle.topY - 12}
                        r="4.5"
                        fill="#EAE1EB"
                        className="animate-smoke"
                        style={{ '--smoke-dx': '-9px' }}
                      />
                      <circle
                        cx={candle.x + 2}
                        cy={candle.topY - 16}
                        r="3.8"
                        fill="#F4ECF5"
                        className="animate-smoke"
                        style={{ animationDelay: '0.18s', '--smoke-dx': '10px' }}
                      />
                      <circle
                        cx={candle.x - 1}
                        cy={candle.topY - 10}
                        r="3.2"
                        fill="#DED3E0"
                        className="animate-smoke"
                        style={{ animationDelay: '0.35s', '--smoke-dx': '-6px' }}
                      />
                    </g>
                  )}

                  {/* Flickering Flame + Warm Halo */}
                  {isLit && (
                    <g>
                      <circle
                        cx={candle.x}
                        cy={candle.topY - 19}
                        r="26"
                        fill="url(#flame-halo)"
                        className="animate-glow"
                        style={{
                          '--glow-dur': '2.6s',
                          '--glow-delay': candle.delay,
                        }}
                      />
                      <g
                        className="animate-flame"
                        style={{
                          '--flame-dur': candle.dur,
                          '--flame-delay': candle.delay,
                        }}
                      >
                        <path
                          d={`M${candle.x} ${candle.topY - 34} C${candle.x + 8} ${candle.topY - 22}, ${candle.x + 8} ${candle.topY - 11}, ${candle.x} ${candle.topY - 8} C${candle.x - 8} ${candle.topY - 11}, ${candle.x - 8} ${candle.topY - 22}, ${candle.x} ${candle.topY - 34} Z`}
                          fill="#F5A65B"
                        />
                        <path
                          d={`M${candle.x} ${candle.topY - 27} C${candle.x + 5} ${candle.topY - 19}, ${candle.x + 5} ${candle.topY - 12}, ${candle.x} ${candle.topY - 9.5} C${candle.x - 5} ${candle.topY - 12}, ${candle.x - 5} ${candle.topY - 19}, ${candle.x} ${candle.topY - 27} Z`}
                          fill="#FFE29A"
                        />
                        <ellipse
                          cx={candle.x}
                          cy={candle.topY - 14}
                          rx="2"
                          ry="3.6"
                          fill="#FFFDF5"
                        />
                      </g>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Subtle Blow All action while lit */}
        <div style={{ marginTop: '0.6rem', minHeight: '42px' }}>
          <AnimatePresence mode="wait">
            {!allOut && (
              <motion.button
                key="blow-all"
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                onClick={blowAll}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  maxWidth: '100%',
                  padding: '0.58rem clamp(1rem, 3.6vw, 1.25rem)',
                  borderRadius: '999px',
                  border: '1px solid rgba(242, 204, 168, 0.3)',
                  background: 'rgba(62, 42, 56, 0.6)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  color: '#F5E4DA',
                  fontSize: 'clamp(0.74rem, 2.3vw, 0.78rem)',
                  fontWeight: 400,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                }}
              >
                <Wind size={13} strokeWidth={1.6} />
                <span>Blow them all out at once</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Final Reveal Message after all candles are blown out */}
        <AnimatePresence>
          {allOut && (
            <motion.div
              key="finale-message"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 1.0, ease: SOFT_EASE, delay: 0.25 }}
              style={{
                maxWidth: '640px',
                margin: '1.8rem auto 0',
                padding: 'clamp(1.6rem, 5vw, 2.8rem) clamp(1.2rem, 4.6vw, 2.6rem)',
                borderRadius: '18px',
                background: 'rgba(58, 41, 54, 0.56)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(235, 198, 210, 0.22)',
                boxShadow: '0 24px 60px -24px rgba(10, 4, 10, 0.6)',
              }}
            >
              <p
                className="font-script"
                style={{
                  margin: '0 0 0.85rem',
                  fontSize: 'clamp(1.7rem, 4.2vw, 2.2rem)',
                  color: '#F7D2AE',
                }}
              >
                One more thing...
              </p>

              <p
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.36rem, 3.2vw, 1.88rem)',
                  fontWeight: 300,
                  lineHeight: 1.54,
                  color: '#FAF1EB',
                }}
              >
                Never stop believing in yourself, Chandini. The world has so many beautiful things
                waiting for you. I genuinely want to see you win.
              </p>

              <div
                aria-hidden="true"
                style={{
                  margin: '1.85rem auto 1.45rem',
                  width: '72px',
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(242, 198, 210, 0.55), transparent)',
                }}
              />

              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.42rem, 3.4vw, 1.78rem)',
                  color: '#F4CBD7',
                  letterSpacing: '0.01em',
                }}
              >
                With lots of good wishes, always. <span aria-hidden="true">❤️</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Replay Footer Controls */}
        <footer
          style={{
            marginTop: 'clamp(3rem, 7vw, 4.2rem)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.9rem 1.8rem',
            fontSize: '0.78rem',
            color: 'var(--dusk-muted)',
          }}
        >
          {allOut && (
            <button
              type="button"
              onClick={relight}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: 'transparent',
                border: 'none',
                color: '#E7CDD7',
                cursor: 'pointer',
                padding: '0.35rem 0.2rem',
                letterSpacing: '0.05em',
              }}
            >
              <Flame size={13} strokeWidth={1.6} />
              <span>Relight candles</span>
            </button>
          )}
          <button
            type="button"
            onClick={onReplayEnvelope}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: 'transparent',
              border: 'none',
              color: '#CCB7C3',
              cursor: 'pointer',
              padding: '0.35rem 0.2rem',
              letterSpacing: '0.05em',
            }}
          >
            <Mail size={13} strokeWidth={1.6} />
            <span>Replay envelope</span>
          </button>
          {!allOut && extinguished.length > 0 && (
            <button
              type="button"
              onClick={relight}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: 'transparent',
                border: 'none',
                color: '#CCB7C3',
                cursor: 'pointer',
                padding: '0.35rem 0.2rem',
                letterSpacing: '0.05em',
              }}
            >
              <RotateCcw size={13} strokeWidth={1.6} />
              <span>Relight</span>
            </button>
          )}
        </footer>

        <p
          className="eyebrow"
          style={{
            marginTop: '1.8rem',
            fontSize: '0.58rem',
            letterSpacing: '0.26em',
            color: 'rgba(218, 198, 210, 0.48)',
          }}
        >
          A little world for Chandini
        </p>
      </div>
    </section>
  );
}
