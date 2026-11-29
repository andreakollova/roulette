import { useState, useCallback, useEffect } from 'react';
import { GameSession, GameSettings, GameState, Player, Challenge, GameMode, Category, SpecialCard } from '../types/game';
import { defaultCategories } from '../data/categories';
import { defaultChallenges } from '../data/challenges';
import { specialCards } from '../data/specialCards';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { pickRandom, generateId } from '../utils/random';

const DEFAULT_SETTINGS: GameSettings = {
  mode: 'sweet-soft',
  enabledCategories: defaultCategories.filter((c) => c.enabled).map((c) => c.id),
  enableSpecialCards: true,
  specialCardProbability: 0.12,
  preventRepeats: true,
  soundEnabled: false,
  hapticsEnabled: true,
  reducedMotion: false,
  maxRounds: null,
  language: 'sk',
  autoAlternate: true,
};

export function useGame() {
  const [settings, setSettings] = useState<GameSettings>(() =>
    loadFromStorage('settings', DEFAULT_SETTINGS)
  );
  const [session, setSession] = useState<GameSession | null>(() =>
    loadFromStorage<GameSession | null>('session', null)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    loadFromStorage('categories', defaultCategories)
  );
  const [challenges, setChallenges] = useState<Challenge[]>(() =>
    loadFromStorage('challenges', defaultChallenges)
  );
  const [favourites, setFavourites] = useState<Challenge[]>(() =>
    loadFromStorage('favourites', [])
  );

  // Persist on changes
  useEffect(() => { saveToStorage('settings', settings); }, [settings]);
  useEffect(() => { saveToStorage('session', session); }, [session]);
  useEffect(() => { saveToStorage('categories', categories); }, [categories]);
  useEffect(() => { saveToStorage('challenges', challenges); }, [challenges]);
  useEffect(() => { saveToStorage('favourites', favourites); }, [favourites]);

  const updateSettings = useCallback((partial: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const startGame = useCallback((players: Player[], mode: GameMode, enabledCats: string[]) => {
    const newSession: GameSession = {
      id: generateId(),
      players,
      currentPlayerIndex: Math.random() < 0.5 ? 0 : 1,
      round: 1,
      completedChallenges: 0,
      usedChallengeIds: [],
      currentChallenge: null,
      currentSpecialCard: null,
      startedAt: new Date().toISOString(),
      state: 'ready',
      mode,
      enabledCategories: enabledCats,
    };
    setSession(newSession);
    updateSettings({ mode, enabledCategories: enabledCats });
  }, [updateSettings]);

  const getAvailableChallenges = useCallback((): Challenge[] => {
    if (!session) return [];
    const enabledCats = session.enabledCategories;
    let available = challenges.filter(
      (ch) => ch.enabled && enabledCats.includes(ch.categoryId) && ch.modes.includes(session.mode)
    );
    if (settings.preventRepeats && available.length > 0) {
      const unused = available.filter((ch) => !session.usedChallengeIds.includes(ch.id));
      if (unused.length > 0) available = unused;
      // If all used, reset the pool
    }
    return available;
  }, [session, challenges, settings.preventRepeats]);

  const spinWheel = useCallback((): { categoryId: string; challenge: Challenge | null; specialCard: SpecialCard | null } => {
    if (!session) return { categoryId: '', challenge: null, specialCard: null };

    // Check for special card
    if (settings.enableSpecialCards && Math.random() < settings.specialCardProbability) {
      const special = pickRandom(specialCards);
      return { categoryId: 'special', challenge: null, specialCard: special };
    }

    const available = getAvailableChallenges();
    if (available.length === 0) return { categoryId: '', challenge: null, specialCard: null };

    // Pick random challenge
    const challenge = pickRandom(available);
    return { categoryId: challenge.categoryId, challenge, specialCard: null };
  }, [session, settings, getAvailableChallenges]);

  const revealChallenge = useCallback((challenge: Challenge | null, specialCard: SpecialCard | null) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        currentChallenge: challenge,
        currentSpecialCard: specialCard,
        state: 'challenge-revealed',
        usedChallengeIds: challenge
          ? [...prev.usedChallengeIds, challenge.id]
          : prev.usedChallengeIds,
      };
    });
  }, []);

  const completeChallenge = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev;
      const nextPlayerIndex = settings.autoAlternate
        ? (prev.currentPlayerIndex + 1) % prev.players.length
        : prev.currentPlayerIndex;
      const newRound = nextPlayerIndex === 0 ? prev.round + 1 : prev.round;
      const isComplete = settings.maxRounds !== null && newRound > settings.maxRounds;
      return {
        ...prev,
        currentChallenge: null,
        currentSpecialCard: null,
        completedChallenges: prev.completedChallenges + 1,
        currentPlayerIndex: nextPlayerIndex,
        round: newRound,
        state: isComplete ? 'game-complete' : 'ready',
      };
    });
  }, [settings.autoAlternate, settings.maxRounds]);

  const skipChallenge = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev;
      const nextPlayerIndex = settings.autoAlternate
        ? (prev.currentPlayerIndex + 1) % prev.players.length
        : prev.currentPlayerIndex;
      const newRound = nextPlayerIndex === 0 ? prev.round + 1 : prev.round;
      return {
        ...prev,
        currentChallenge: null,
        currentSpecialCard: null,
        currentPlayerIndex: nextPlayerIndex,
        round: newRound,
        state: 'ready',
      };
    });
  }, [settings.autoAlternate]);

  const replaceChallenge = useCallback(() => {
    // Keep same player, just get a new challenge
    const result = spinWheel();
    if (result.challenge || result.specialCard) {
      revealChallenge(result.challenge, result.specialCard);
    }
  }, [spinWheel, revealChallenge]);

  const setState = useCallback((state: GameState) => {
    setSession((prev) => prev ? { ...prev, state } : prev);
  }, []);

  const endGame = useCallback(() => {
    setSession((prev) => prev ? { ...prev, state: 'game-complete' } : prev);
  }, []);

  const resetGame = useCallback(() => {
    setSession(null);
  }, []);

  const toggleFavourite = useCallback((challenge: Challenge) => {
    setFavourites((prev) => {
      const exists = prev.find((f) => f.id === challenge.id);
      if (exists) return prev.filter((f) => f.id !== challenge.id);
      return [...prev, { ...challenge, favourite: true }];
    });
  }, []);

  const isFavourite = useCallback(
    (challengeId: string) => favourites.some((f) => f.id === challengeId),
    [favourites]
  );

  const addCustomChallenge = useCallback((challenge: Challenge) => {
    setChallenges((prev) => [...prev, challenge]);
  }, []);

  const removeCustomChallenge = useCallback((id: string) => {
    setChallenges((prev) => prev.filter((c) => c.id !== id || !c.custom));
    setFavourites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const updateCustomChallenge = useCallback((id: string, updates: Partial<Challenge>) => {
    setChallenges((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }, []);

  const addCustomCategory = useCallback((category: Category) => {
    setCategories((prev) => [...prev, category]);
  }, []);

  const removeCustomCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id || !c.custom));
    setChallenges((prev) => prev.filter((c) => c.categoryId !== id || !c.custom));
  }, []);

  const toggleCategory = useCallback((categoryId: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === categoryId ? { ...c, enabled: !c.enabled } : c))
    );
  }, []);

  const resetToDefaults = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    setCategories(defaultCategories);
    setChallenges(defaultChallenges);
    setFavourites([]);
    setSession(null);
  }, []);

  const currentPlayer = session?.players[session.currentPlayerIndex] ?? null;

  return {
    settings,
    updateSettings,
    session,
    categories,
    challenges,
    favourites,
    currentPlayer,
    startGame,
    spinWheel,
    revealChallenge,
    completeChallenge,
    skipChallenge,
    replaceChallenge,
    setState,
    endGame,
    resetGame,
    toggleFavourite,
    isFavourite,
    addCustomChallenge,
    removeCustomChallenge,
    updateCustomChallenge,
    addCustomCategory,
    removeCustomCategory,
    toggleCategory,
    resetToDefaults,
    getAvailableChallenges,
  };
}
