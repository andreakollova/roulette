export type GameMode = 'sweet-soft' | 'little-trouble' | 'after-dark' | 'surprise-me';

export type AvatarType = 'heart' | 'star' | 'tree' | 'ribbon' | 'snowflake' | 'mistletoe';

export interface Player {
  id: string;
  name: string;
  avatar: AvatarType;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  enabled: boolean;
  custom: boolean;
  modes: GameMode[];
}

export interface Challenge {
  id: string;
  categoryId: string;
  title: string;
  description?: string;
  duration?: number;
  image?: string;
  modes: GameMode[];
  enabled: boolean;
  custom: boolean;
  favourite: boolean;
  special?: boolean;
}

export interface SpecialCard {
  id: string;
  name: string;
  description: string;
  icon: string;
  action: string;
}

export interface GameSettings {
  mode: GameMode;
  enabledCategories: string[];
  enableSpecialCards: boolean;
  specialCardProbability: number;
  preventRepeats: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  reducedMotion: boolean;
  maxRounds: number | null;
  language: 'sk';
  autoAlternate: boolean;
}

export interface GameSession {
  id: string;
  players: Player[];
  currentPlayerIndex: number;
  round: number;
  completedChallenges: number;
  usedChallengeIds: string[];
  currentChallenge: Challenge | null;
  currentSpecialCard: SpecialCard | null;
  startedAt: string;
  state: GameState;
  mode: GameMode;
  enabledCategories: string[];
}

export type GameState =
  | 'welcome'
  | 'player-setup'
  | 'mode-selection'
  | 'category-selection'
  | 'ready'
  | 'spinning'
  | 'challenge-revealed'
  | 'timer-running'
  | 'round-complete'
  | 'game-complete';

export type Page = 'home' | 'play' | 'cards' | 'favourites' | 'settings' | 'how-to-play';
