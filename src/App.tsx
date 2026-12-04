import { useState } from 'react';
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col items-center justify-center"
      style={{ background: '#0A0A0A', padding: '0 32px' }}
    >
      <div style={{ width: '100%', maxWidth: '320px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', textAlign: 'center', marginBottom: '8px' }}>
          Nalaďte sa
        </h2>
        <p style={{ fontSize: '13px', color: '#555', textAlign: 'center', lineHeight: 1.5, marginBottom: '36px' }}>
          Pár tipov pred začiatkom.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '40px' }}>
          {tips.map((tip, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 18px', borderRadius: '14px', background: '#141414' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1A1A1A', fontSize: '11px', fontWeight: 700, color: '#B51D28', flexShrink: 0 }}>
                {i + 1}
              </div>
              <p style={{ fontSize: '14px', color: '#CCC', lineHeight: 1.4 }}>{tip}</p>
            </div>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onStart}
          style={{ width: '100%', height: '56px', borderRadius: '28px', border: 'none', background: '#B51D28', color: '#FFFFFF', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}
        >
          Sme pripravené
        </motion.button>
      </div>
    </motion.div>
  );
}
