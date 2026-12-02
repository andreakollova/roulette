import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { GameSession, Challenge, Category, SpecialCard, GameSettings } from '../types/game';
import { RouletteWheel } from '../components/game/RouletteWheel';
import { ChallengeCard } from '../components/game/ChallengeCard';
import { SpecialCardDisplay } from '../components/game/SpecialCardDisplay';
import { ChallengeTimer } from '../components/game/ChallengeTimer';
import { Button } from '../components/ui/Button';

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
  session,
  categories,
  settings,
  onSpin,
  onReveal,
  onComplete,
  onSkip,
  onReplace,
  onToggleFavourite,
  isFavourite,
  onSetState,
  onEnd,
  onChangeCategories,
}: GameplayProps) {
  const [showTimer, setShowTimer] = useState(false);
  const [spinResult, setSpinResult] = useState<{
    categoryId: string;
    challenge: Challenge | null;
    specialCard: SpecialCard | null;
  } | null>(null);

  const currentPlayer = session.players[session.currentPlayerIndex];
  const enabledCats = categories.filter((c) => session.enabledCategories.includes(c.id));
  const currentCategory = session.currentChallenge
    ? categories.find((c) => c.id === session.currentChallenge!.categoryId)
    : undefined;

  const isSpinning = session.state === 'spinning';
  const isRevealed = session.state === 'challenge-revealed';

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
    <div className="min-h-dvh flex flex-col" style={{ background: '#FEFDFB', padding: '0 24px' }}>
      {/* Minimal header */}
      <div
        className="flex items-center justify-between"
        style={{ paddingTop: 'max(14px, env(safe-area-inset-top, 14px))' }}
      >
        <span style={{ fontSize: '9px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', color: currentPlayer.name === 'A' ? '#B51D28' : '#123B28' }}>
          Kolo {String(session.round).padStart(2, '0')}
        </span>
        <button
          onClick={onEnd}
          className="p-2 -mr-2 cursor-pointer"
          aria-label="Ukončiť"
        >
          <X size={18} strokeWidth={1.5} color="#B5B0A8" />
        </button>
      </div>

      {/* Player indicator */}
      <div className="text-center px-6 pb-3">
        <div className="flex items-center justify-center gap-2">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold text-white"
            style={{ background: currentPlayer.name === 'A' ? '#B51D28' : '#123B28' }}
          >
            {currentPlayer.name}
          </div>
          <p className="font-serif text-[18px] font-semibold" style={{ color: '#172B20' }}>
            si na rade &#9825;
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-5">
        <AnimatePresence mode="wait">
          {showTimer && session.currentChallenge?.duration ? (
            <motion.div
              key="timer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[340px]"
            >
              <ChallengeTimer
                duration={session.currentChallenge.duration}
                onFinish={() => { setShowTimer(false); onComplete(); }}
                onClose={() => setShowTimer(false)}
              />
            </motion.div>
          ) : isRevealed && session.currentChallenge ? (
            <motion.div
              key="challenge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[340px]"
            >
              <ChallengeCard
                challenge={session.currentChallenge}
                category={currentCategory}
                onComplete={onComplete}
                onSkip={onSkip}
                onReplace={onReplace}
                onToggleFavourite={() => onToggleFavourite(session.currentChallenge!)}
                isFavourite={isFavourite(session.currentChallenge.id)}
                playerColor={currentPlayer.name === 'A' ? '#B51D28' : '#123B28'}
                onStartTimer={
                  session.currentChallenge.duration ? () => setShowTimer(true) : undefined
                }
              />
            </motion.div>
          ) : isRevealed && session.currentSpecialCard ? (
            <motion.div
              key="special"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[340px]"
            >
              <SpecialCardDisplay
                card={session.currentSpecialCard}
                onAccept={onComplete}
                onSkip={onSkip}
              />
            </motion.div>
          ) : (
            <motion.div
              key="wheel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <RouletteWheel
                categories={enabledCats}
                targetCategoryId={targetCategoryId}
                spinning={isSpinning}
                onSpinComplete={handleSpinComplete}
                reducedMotion={settings.reducedMotion}
                accentColor={currentPlayer.name === 'A' ? '#B51D28' : '#123B28'}
              />

              <div style={{ marginTop: '32px' }} className="w-full max-w-[280px] flex flex-col items-center gap-4">
                <button
                  onClick={handleSpin}
                  disabled={isSpinning}
                  style={{
                    width: '100%',
                    height: '54px',
                    borderRadius: '14px',
                    border: 'none',
                    background: currentPlayer.name === 'A' ? '#B51D28' : '#123B28',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: 600,
                    cursor: isSpinning ? 'not-allowed' : 'pointer',
                    opacity: isSpinning ? 0.5 : 1,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {isSpinning ? 'Točí sa...' : 'Roztočiť'}
                </button>
                <button
                  onClick={onChangeCategories}
                  className="text-[11px] cursor-pointer"
                  style={{ color: '#B5B0A8' }}
                >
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
