import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { GameSession, Challenge, Category, SpecialCard, GameSettings } from '../types/game';
import { RouletteWheel } from '../components/game/RouletteWheel';
import { ChallengeCard } from '../components/game/ChallengeCard';
import { SpecialCardDisplay } from '../components/game/SpecialCardDisplay';
import { ChallengeTimer } from '../components/game/ChallengeTimer';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/branding/Logo';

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

  // Determine which category the wheel should land on
  const targetCategoryId = spinResult
    ? (spinResult.categoryId === 'special'
      ? enabledCats[Math.floor(Math.random() * enabledCats.length)]?.id ?? null
      : spinResult.categoryId)
    : null;

  return (
    <div className="min-h-dvh flex flex-col" style={{ background: '#FFFFFF' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-3 pb-1">
        <Logo size="small" />
        <button
          onClick={onEnd}
          className="p-2.5 rounded-full active:bg-black/5 cursor-pointer"
          aria-label="Ukoncit hru"
        >
          <X size={20} strokeWidth={1.5} color="#777D73" />
        </button>
      </div>

      {/* Round info */}
      <div className="text-center px-5 pb-1">
        <div className="flex items-center justify-center gap-3">
          <span className="text-[9px] font-semibold tracking-label uppercase" style={{ color: '#C5A46D', letterSpacing: '2px' }}>
            CHRISTMAS EDITION
          </span>
          <span className="text-[9px]" style={{ color: '#E5E0D7' }}>|</span>
          <span className="text-[9px] font-medium tracking-label uppercase" style={{ color: '#777D73', letterSpacing: '2px' }}>
            KOLO {String(session.round).padStart(2, '0')}
          </span>
        </div>
        <p className="font-serif text-[19px] font-semibold mt-2" style={{ color: '#172B20' }}>
          {currentPlayer.name}, si na rade.
        </p>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-4">
        <AnimatePresence mode="wait">
          {showTimer && session.currentChallenge?.duration ? (
            <motion.div
              key="timer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[380px]"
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[380px]"
            >
              <ChallengeCard
                challenge={session.currentChallenge}
                category={currentCategory}
                onComplete={onComplete}
                onSkip={onSkip}
                onReplace={onReplace}
                onToggleFavourite={() => onToggleFavourite(session.currentChallenge!)}
                isFavourite={isFavourite(session.currentChallenge.id)}
                onStartTimer={
                  session.currentChallenge.duration ? () => setShowTimer(true) : undefined
                }
              />
            </motion.div>
          ) : isRevealed && session.currentSpecialCard ? (
            <motion.div
              key="special"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[380px]"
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
              />

              <div className="mt-6 w-full max-w-[310px] flex flex-col items-center gap-3">
                <Button
                  variant="primary"
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className="w-full"
                >
                  {isSpinning ? 'Ruleta sa toci...' : 'Roztocit ruletu'}
                </Button>
                <Button variant="text" onClick={onChangeCategories}>
                  Zmenit kategorie
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
