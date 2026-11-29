import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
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
    'idle' | 'mode-select' | 'category-select'
  >('idle');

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
    const players = getDefaultPlayers();
    game.startGame(players, setupMode, enabledIds);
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

  if (flow === 'mode-select') {
    return (
      <GameModeSelection
        onSelect={handleModeSelect}
        onBack={() => setFlow('idle')}
      />
    );
  }

  if (flow === 'category-select') {
    const catsForMode = game.categories.filter((c) => c.modes.includes(setupMode));
    return (
      <CategorySelection
        categories={catsForMode}
        mode={setupMode}
        onConfirm={handleCategoryConfirm}
        onBack={() => setFlow('mode-select')}
      />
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
    <div className="min-h-dvh" style={{ background: '#FEFDFB' }}>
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
