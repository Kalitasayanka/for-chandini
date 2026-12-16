import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'intro', label: 'Intro' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'garden', label: 'Garden' },
  { id: 'wish', label: 'Wishes' },
  { id: 'cake', label: 'Cake' },
];

export default function AmbientControls({ showChapters }) {
  const [activeId, setActiveId] = useState('intro');
  const [isDarkZone, setIsDarkZone] = useState(false);

  useEffect(() => {
    if (!showChapters) return undefined;

    const handleScroll = () => {
      const marker = window.innerHeight * 0.45;
      let current = 'intro';
      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = chapter.id;
        }
      }
      setActiveId(current);
      setIsDarkZone(current === 'cake');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showChapters]);

  if (!showChapters) return null;

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav aria-label="Page chapters" className="chapter-rail">
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            aria-label={`Jump to ${chapter.label}`}
            title={chapter.label}
            style={{
              width: '18px',
              height: '18px',
              padding: 0,
              border: 'none',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                display: 'block',
                width: isActive ? '7px' : '5px',
                height: isActive ? '7px' : '5px',
                borderRadius: '999px',
                transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                backgroundColor: isActive
                  ? isDarkZone
                    ? '#F3C892'
                    : '#B86982'
                  : isDarkZone
                    ? 'rgba(220, 198, 210, 0.34)'
                    : 'rgba(154, 118, 134, 0.32)',
                boxShadow: isActive
                  ? isDarkZone
                    ? '0 0 0 4px rgba(243, 200, 146, 0.2)'
                    : '0 0 0 4px rgba(200, 123, 146, 0.16)'
                  : 'none',
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
