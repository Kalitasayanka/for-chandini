import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { createConfettiEngine } from './utils/confetti.js';
import FloatingAtmosphere from './components/FloatingAtmosphere.jsx';
import AmbientControls from './components/AmbientControls.jsx';
import EnvelopeIntro from './components/EnvelopeIntro.jsx';
import HeroSection from './components/HeroSection.jsx';
import AppreciationSection from './components/AppreciationSection.jsx';
import FlowerGarden from './components/FlowerGarden.jsx';
import FutureWishSection from './components/FutureWishSection.jsx';
import CakeSurpriseSection from './components/CakeSurpriseSection.jsx';

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const canvasRef = useRef(null);
  const confettiRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    confettiRef.current = createConfettiEngine(canvasRef.current);
    return () => {
      confettiRef.current?.destroy();
      confettiRef.current = null;
    };
  }, []);

  // Lock page scroll while full-screen envelope intro is visible
  useEffect(() => {
    if (!hasOpened) {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasOpened]);

  const handleEnvelopeConfetti = useCallback((x, y) => {
    confettiRef.current?.burstEnvelope(x, y);
  }, []);

  const handleEnvelopeOpened = useCallback(() => {
    setHasOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setHasOpened(false);
    }, 320);
  }, []);

  const handleFlowerBloom = useCallback((flower, _index, coords, isNew) => {
    if (coords && (isNew || Math.random() > 0.25)) {
      confettiRef.current?.burstFlower(coords.x, coords.y, flower.pollenColors);
    }
  }, []);

  const handleAllCandlesOut = useCallback(() => {
    confettiRef.current?.burstFinale();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle cotton paper grain texture */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Single lightweight high-DPI confetti overlay canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 58,
        }}
      />

      {/* Desktop chapter progress dots */}
      <AmbientControls showChapters={hasOpened} />

      {/* Sparse floating petals, sparkles, and tiny hearts */}
      <FloatingAtmosphere active={hasOpened} />

      {/* Opening Full-Screen Interactive Envelope */}
      <AnimatePresence>
        {!hasOpened && (
          <EnvelopeIntro
            key="envelope-intro"
            onOpen={handleEnvelopeOpened}
            onTriggerConfetti={handleEnvelopeConfetti}
          />
        )}
      </AnimatePresence>

      {/* Main Scrolling Keepsake Experience */}
      {hasOpened && (
        <main style={{ position: 'relative', zIndex: 10 }}>
          <HeroSection />
          <AppreciationSection />
          <FlowerGarden onFlowerBloom={handleFlowerBloom} />
          <FutureWishSection />
          <CakeSurpriseSection
            onAllCandlesOut={handleAllCandlesOut}
            onReplayEnvelope={handleReplayEnvelope}
          />
        </main>
      )}
    </MotionConfig>
  );
}
