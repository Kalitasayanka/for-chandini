const PETALS = [
  { left: '6%', size: 11, dur: '23s', delay: '-4s', dx: '34px', rot: '185deg', opacity: 0.34, kind: 'petal', color: '#EAB9C8' },
  { left: '16%', size: 9, dur: '27s', delay: '-15s', dx: '-28px', rot: '220deg', opacity: 0.28, kind: 'star', color: '#D7B98D' },
  { left: '29%', size: 12, dur: '25s', delay: '-9s', dx: '40px', rot: '140deg', opacity: 0.28, kind: 'petal', color: '#CEC0E3' },
  { left: '44%', size: 8, dur: '29s', delay: '-21s', dx: '-24px', rot: '110deg', opacity: 0.26, kind: 'heart', color: '#D795AA' },
  { left: '58%', size: 10, dur: '24s', delay: '-6s', dx: '32px', rot: '210deg', opacity: 0.32, kind: 'petal', color: '#F1CBD6' },
  { left: '72%', size: 9, dur: '28s', delay: '-18s', dx: '-36px', rot: '165deg', opacity: 0.26, kind: 'star', color: '#CBB8E0' },
  { left: '84%', size: 11, dur: '22s', delay: '-11s', dx: '-22px', rot: '195deg', opacity: 0.3, kind: 'petal', color: '#E9C5B6' },
  { left: '93%', size: 8, dur: '26s', delay: '-2s', dx: '-30px', rot: '130deg', opacity: 0.25, kind: 'heart', color: '#CFA0B3' },
];

export default function FloatingAtmosphere({ active = true }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="floating-atmosphere"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 8,
      }}
    >
      {PETALS.map((item, idx) => (
        <div
          key={idx}
          className="animate-drift"
          style={{
            position: 'absolute',
            left: item.left,
            top: '-24px',
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationName: 'float-drift',
            animationDuration: item.dur,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationDelay: item.delay,
            '--drift-x': item.dx,
            '--drift-rot': item.rot,
            '--drift-opacity': String(item.opacity),
            willChange: 'transform, opacity',
          }}
        >
          {item.kind === 'petal' && (
            <svg viewBox="0 0 24 24" width={item.size} height={item.size} fill="none">
              <path
                d="M12 2C7.4 6.2 4.6 11.2 6.8 16.5C8.1 19.6 10.1 21 12 22C13.9 21 15.9 19.6 17.2 16.5C19.4 11.2 16.6 6.2 12 2Z"
                fill={item.color}
                fillOpacity="0.82"
              />
            </svg>
          )}
          {item.kind === 'star' && (
            <svg viewBox="0 0 24 24" width={item.size} height={item.size} fill="none">
              <path
                d="M12 2C12.8 7.5 16.5 11.2 22 12C16.5 12.8 12.8 16.5 12 22C11.2 16.5 7.5 12.8 2 12C7.5 11.2 11.2 7.5 12 2Z"
                fill={item.color}
              />
            </svg>
          )}
          {item.kind === 'heart' && (
            <svg viewBox="0 0 24 24" width={item.size} height={item.size} fill="none">
              <path
                d="M12 20.4C12 20.4 4.2 15 4.2 9.4C4.2 6.8 6.2 5 8.5 5C10.1 5 11.4 5.9 12 7.1C12.6 5.9 13.9 5 15.5 5C17.8 5 19.8 6.8 19.8 9.4C19.8 15 12 20.4 12 20.4Z"
                stroke={item.color}
                strokeWidth="1.4"
                fill={item.color}
                fillOpacity="0.18"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
