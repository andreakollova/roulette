import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Page, GameMode } from './types/game';
import { useGame } from './hooks/useGame';
import { getDefaultPlayers } from './pages/PlayerSetup';
import { Welcome } from './pages/Welcome';
import { GameModeSelection } from './pages/GameModeSelection';
import { CategorySelection } from './pages/CategorySelection';
import { Gameplay } from './pages/Gameplay';
import { GameComplete } from './pages/GameComplete';
import { CustomCards } from './pages/CustomCards';
import { Favourites } from './pages/Favourites';
import { Settings } from './pages/Settings';
import { HowToPlay } from './pages/HowToPlay';
import { BottomNav } from './components/ui/BottomNav';

export default function App() {
  const game = useGame();
  const [page, setPage] = useState<Page>('home');
  const [setupMode, setSetupMode] = useState<GameMode>('sweet-soft');

  const [flow, setFlow] = useState<
    'idle' | 'mode-select' | 'category-select' | 'pre-game'
  >('idle');
  const [pendingCategoryIds, setPendingCategoryIds] = useState<string[]>([]);

  const isInGame = game.session !== null &&
    game.session.state !== 'game-complete' &&
    page === 'play';

  // Start -> go straight to mode selection (players are always A & N)
  const handleStart = () => {
    setFlow('mode-select');
  };

  const handleModeSelect = (mode: GameMode) => {
    setSetupMode(mode);
    setFlow('category-select');
  };

  const handleCategoryConfirm = (enabledIds: string[]) => {
    setPendingCategoryIds(enabledIds);
    setFlow('pre-game');
  };

  const handlePreGameStart = () => {
    const players = getDefaultPlayers();
    game.startGame(players, setupMode, pendingCategoryIds);
    setFlow('idle');
    setPage('play');
  };

  const handlePlayAgain = () => {
    game.resetGame();
    setFlow('mode-select');
  };

  const handleContinue = () => {
    if (game.session) {
      game.setState('ready');
      setPage('play');
    }
  };

  const handleHome = () => {
    game.resetGame();
    setFlow('idle');
    setPage('home');
  };

  const handleNavigate = (p: Page) => {
    if (p === 'play') {
      if (game.session && game.session.state !== 'game-complete') {
        setPage('play');
      } else {
        setFlow('mode-select');
      }
    } else {
      setPage(p);
    }
  };

  // Setup flow

  if (flow === 'pre-game') {
    return (
      <>
        <PreGame onStart={handlePreGameStart} />
        <BottomNav currentPage={page} onNavigate={handleNavigate} />
      </>
    );
  }

  if (flow === 'mode-select') {
    return (
      <>
        <GameModeSelection
          onSelect={handleModeSelect}
          onBack={() => setFlow('idle')}
        />
        <BottomNav currentPage={page} onNavigate={handleNavigate} />
      </>
    );
  }

  if (flow === 'category-select') {
    const catsForMode = game.categories.filter((c) => c.modes.includes(setupMode));
    return (
      <>
        <CategorySelection
          categories={catsForMode}
          mode={setupMode}
          onConfirm={handleCategoryConfirm}
          onBack={() => setFlow('mode-select')}
        />
        <BottomNav currentPage={page} onNavigate={handleNavigate} />
      </>
    );
  }

  // Game complete
  if (game.session?.state === 'game-complete' && page === 'play') {
    return (
      <>
        <GameComplete
          session={game.session}
          onPlayAgain={handlePlayAgain}
          onContinue={handleContinue}
          onHome={handleHome}
        />
        <BottomNav currentPage={page} onNavigate={handleNavigate} />
      </>
    );
  }

  // Active gameplay
  if (isInGame) {
    return (
      <>
      <Gameplay
        session={game.session!}
        categories={game.categories}
        settings={game.settings}
        onSpin={game.spinWheel}
        onReveal={game.revealChallenge}
        onComplete={game.completeChallenge}
        onSkip={game.skipChallenge}
        onReplace={game.replaceChallenge}
        onToggleFavourite={game.toggleFavourite}
        isFavourite={game.isFavourite}
        onSetState={game.setState}
        onEnd={game.endGame}
        onChangeCategories={() => {
          setSetupMode(game.session!.mode);
          setFlow('category-select');
        }}
      />
      <BottomNav currentPage={page} onNavigate={handleNavigate} />
      </>
    );
  }

  // Main app with bottom nav
  return (
    <div className="min-h-dvh" style={{ background: '#0A0A0A' }}>
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <Welcome
            key="home"
            onStart={handleStart}
          />
        )}
        {page === 'cards' && (
          <CustomCards
            key="cards"
            challenges={game.challenges}
            categories={game.categories}
            onAdd={game.addCustomChallenge}
            onRemove={game.removeCustomChallenge}
            onUpdate={game.updateCustomChallenge}
            onToggleFavourite={game.toggleFavourite}
            isFavourite={game.isFavourite}
          />
        )}
        {page === 'favourites' && (
          <Favourites
            key="favourites"
            favourites={game.favourites}
            categories={game.categories}
            onRemove={game.toggleFavourite}
          />
        )}
        {page === 'settings' && (
          <Settings
            key="settings"
            settings={game.settings}
            onUpdate={game.updateSettings}
            onReset={game.resetToDefaults}
            players={game.session?.players ?? null}
          />
        )}
      </AnimatePresence>

      <BottomNav currentPage={page} onNavigate={handleNavigate} />
    </div>
  );
}

function PreGame({ onStart }: { onStart: () => void }) {
  const tips = [
    'Pustite si svoj obľúbený Bedroom Playlist.',
    'Oblečte si zvodné spodné prádlo.',
    'Pustite si v loope na pozadí romantické scény z obľúbeného seriálu.',
    'Stlmte svetlá alebo zapáľte sviečky.',
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % tips.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i: number) => setCurrent(i);
  const prev = () => setCurrent((c) => (c - 1 + tips.length) % tips.length);
  const next = () => setCurrent((c) => (c + 1) % tips.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col items-center justify-center"
      style={{ background: '#0A0A0A', padding: '0 32px' }}
    >
      <div style={{ width: '100%', maxWidth: '340px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', textAlign: 'center', marginBottom: '8px' }}>
          Nalaďte sa
        </h2>
        <p style={{ fontSize: '13px', color: '#B51D28', textAlign: 'center', lineHeight: 1.5, marginBottom: '40px' }}>
          Pár tipov pred začiatkom.
        </p>

        {/* Carousel */}
        <div style={{ position: 'relative', marginBottom: '32px' }}>
          {/* Arrows */}
          <button onClick={prev} style={{ position: 'absolute', left: '-8px', top: '50%', transform: 'translateY(-50%)', zIndex: 2, width: '32px', height: '32px', borderRadius: '50%', background: '#1A1A1A', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7L9 11" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button onClick={next} style={{ position: 'absolute', right: '-8px', top: '50%', transform: 'translateY(-50%)', zIndex: 2, width: '32px', height: '32px', borderRadius: '50%', background: '#1A1A1A', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3L9 7L5 11" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          {/* Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{
                padding: '32px 24px',
                borderRadius: '20px',
                background: '#141414',
                textAlign: 'center',
                minHeight: '120px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#B51D28', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>
                Tip {current + 1}
              </div>
              <p style={{ fontSize: '16px', fontWeight: 500, color: '#FFFFFF', lineHeight: 1.5 }}>
                {tips[current]}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '16px' }}>
            {tips.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: i === current ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i === current ? '#B51D28' : '#333',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onStart}
          style={{ width: '100%', height: '56px', borderRadius: '28px', border: 'none', background: '#B51D28', color: '#FFFFFF', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          Sme pripravené
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </motion.button>
      </div>
    </motion.div>
  );
}
