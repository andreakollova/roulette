import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { GameSession, Challenge, Category, SpecialCard, GameSettings } from '../types/game';
import { RouletteWheel } from '../components/game/RouletteWheel';
import { ChallengeCard } from '../components/game/ChallengeCard';
import { SpecialCardDisplay } from '../components/game/SpecialCardDisplay';
import { ChallengeTimer } from '../components/game/ChallengeTimer';

interface GameplayProps {
  session: GameSession;
  categories: Category[];
  settings: GameSettings;
  onSpin: () => { categoryId: string; challenge: Challenge | null; specialCard: SpecialCard | null };
  onReveal: (challenge: Challenge | null, specialCard: SpecialCard | null) => void;
  onComplete: () => void;
  onSkip: () => void;
  onReplace: () => void;
  onToggleFavourite: (challenge: Challenge) => void;
  isFavourite: (id: string) => boolean;
  onSetState: (state: 'spinning' | 'ready') => void;
  onEnd: () => void;
  onChangeCategories: () => void;
}

export function Gameplay({
  session, categories, settings, onSpin, onReveal, onComplete, onSkip, onReplace,
  onToggleFavourite, isFavourite, onSetState, onEnd, onChangeCategories,
}: GameplayProps) {
  const [showTimer, setShowTimer] = useState(false);
  const [spinResult, setSpinResult] = useState<{
    categoryId: string; challenge: Challenge | null; specialCard: SpecialCard | null;
  } | null>(null);

  const currentPlayer = session.players[session.currentPlayerIndex];
  const enabledCats = categories.filter((c) => session.enabledCategories.includes(c.id));
  const currentCategory = session.currentChallenge
    ? categories.find((c) => c.id === session.currentChallenge!.categoryId)
    : undefined;

  const isSpinning = session.state === 'spinning';
  const isRevealed = session.state === 'challenge-revealed';
  const playerColor = currentPlayer.name === 'A' ? '#B51D28' : '#1DB954';

  const handleSpin = useCallback(() => {
    if (isSpinning) return;
    const result = onSpin();
    setSpinResult(result);
    onSetState('spinning');
  }, [isSpinning, onSpin, onSetState]);

  const handleSpinComplete = useCallback(() => {
    if (spinResult) {
      onReveal(spinResult.challenge, spinResult.specialCard);
      setSpinResult(null);
    }
  }, [spinResult, onReveal]);

  const targetCategoryId = spinResult
    ? (spinResult.categoryId === 'special'
      ? enabledCats[Math.floor(Math.random() * enabledCats.length)]?.id ?? null
      : spinResult.categoryId)
    : null;

  return (
    <div className="min-h-dvh flex flex-col" style={{ background: '#0A0A0A', padding: '0 24px', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 'max(14px, env(safe-area-inset-top, 14px))' }}>
        <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: playerColor }}>
          Kolo {String(session.round).padStart(2, '0')}
        </span>
        <button onClick={onEnd} style={{ padding: '8px', cursor: 'pointer', background: 'none', border: 'none' }}>
          <X size={18} strokeWidth={1.5} color="#444" />
        </button>
      </div>

      {/* Player */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px 0' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: playerColor, fontSize: '13px', fontWeight: 700, color: '#FFFFFF',
        }}>
          {currentPlayer.name}
        </div>
        <span style={{ fontSize: '16px', fontWeight: 600, color: '#FFFFFF' }}>si na rade</span>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {showTimer && session.currentChallenge?.duration ? (
            <motion.div key="timer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-[340px]">
              <ChallengeTimer
                duration={session.currentChallenge.duration}
                onFinish={() => { setShowTimer(false); onComplete(); }}
                onClose={() => setShowTimer(false)}
              />
            </motion.div>
          ) : isRevealed && session.currentChallenge ? (
            <motion.div key="challenge" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full max-w-[340px]">
              <ChallengeCard
                challenge={session.currentChallenge}
                category={currentCategory}
                onComplete={onComplete}
                onSkip={onSkip}
                onReplace={onReplace}
                onToggleFavourite={() => onToggleFavourite(session.currentChallenge!)}
                isFavourite={isFavourite(session.currentChallenge.id)}
                onStartTimer={session.currentChallenge.duration ? () => setShowTimer(true) : undefined}
                playerColor={playerColor}
              />
            </motion.div>
          ) : isRevealed && session.currentSpecialCard ? (
            <motion.div key="special" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full max-w-[340px]">
              <SpecialCardDisplay card={session.currentSpecialCard} onAccept={onComplete} onSkip={onSkip} />
            </motion.div>
          ) : (
            <motion.div key="wheel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
              <RouletteWheel
                categories={enabledCats}
                targetCategoryId={targetCategoryId}
                spinning={isSpinning}
                onSpinComplete={handleSpinComplete}
                reducedMotion={settings.reducedMotion}
                accentColor={playerColor}
              />
              <div style={{ marginTop: '32px', width: '100%', maxWidth: '280px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleSpin}
                  disabled={isSpinning}
                  style={{
                    width: '100%', height: '56px', borderRadius: '28px', border: 'none',
                    background: playerColor, color: '#FFFFFF', fontSize: '16px', fontWeight: 700,
                    cursor: isSpinning ? 'not-allowed' : 'pointer', opacity: isSpinning ? 0.5 : 1,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {isSpinning ? 'Točí sa...' : 'Roztočiť'}
                </motion.button>
                <button onClick={onChangeCategories} style={{ fontSize: '12px', color: '#444', cursor: 'pointer', background: 'none', border: 'none', fontFamily: "'DM Sans', sans-serif" }}>
                  Zmeniť kategórie
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
