import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Page, Player, GameMode } from './types/game';
import { useGame } from './hooks/useGame';
import { Welcome } from './pages/Welcome';
import { PlayerSetup } from './pages/PlayerSetup';
import { GameModeSelection } from './pages/GameModeSelection';
import { CategorySelection } from './pages/CategorySelection';
import { Gameplay } from './pages/Gameplay';
import { GameComplete } from './pages/GameComplete';
import { CustomCards } from './pages/CustomCards';
import { Favourites } from './pages/Favourites';
import { Settings } from './pages/Settings';
import { HowToPlay } from './pages/HowToPlay';
import { BottomNav } from './components/ui/BottomNav';
import { gameModes } from './data/gameModes';

export default function App() {
  const game = useGame();
  const [page, setPage] = useState<Page>('home');
  const [setupPlayers, setSetupPlayers] = useState<Player[]>([]);
  const [setupMode, setSetupMode] = useState<GameMode>('sweet-soft');

  const [flow, setFlow] = useState<
    'idle' | 'player-setup' | 'mode-select' | 'category-select' | 'how-to-play'
  >('idle');

  const isInGame = game.session !== null &&
    game.session.state !== 'game-complete' &&
    page === 'play';

  const handleStartFromWelcome = () => {
    setFlow('player-setup');
  };

  const handlePlayerSetupComplete = (players: Player[], startIndex: number) => {
    setSetupPlayers(players);
    setFlow('mode-select');
  };

  const handleModeSelect = (mode: GameMode) => {
    setSetupMode(mode);
    setFlow('category-select');
  };

  const handleCategoryConfirm = (enabledIds: string[]) => {
    game.startGame(setupPlayers, setupMode, enabledIds);
    setFlow('idle');
    setPage('play');
  };

  const handlePlayAgain = () => {
    game.resetGame();
    setFlow('player-setup');
    setPage('home');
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
        setFlow('player-setup');
      }
    } else {
      setPage(p);
    }
  };

  // Render setup flow
  if (flow === 'how-to-play') {
    return <HowToPlay onBack={() => setFlow('idle')} />;
  }

  if (flow === 'player-setup') {
    return (
      <PlayerSetup
        onContinue={handlePlayerSetupComplete}
        onBack={() => setFlow('idle')}
        initialPlayers={game.session?.players}
      />
    );
  }

  if (flow === 'mode-select') {
    return (
      <GameModeSelection
        onSelect={handleModeSelect}
        onBack={() => setFlow('player-setup')}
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

  // Game complete screen
  if (game.session?.state === 'game-complete' && page === 'play') {
    return (
      <GameComplete
        session={game.session}
        onPlayAgain={handlePlayAgain}
        onContinue={handleContinue}
        onHome={handleHome}
      />
    );
  }

  // Active gameplay - no bottom nav
  if (isInGame) {
    return (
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
    );
  }

  // Main app with bottom nav
  return (
    <div className="min-h-dvh" style={{ background: '#FFFFFF' }}>
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <Welcome
            key="home"
            onStart={handleStartFromWelcome}
            onHowToPlay={() => setFlow('how-to-play')}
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
