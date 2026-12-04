import { Category, GameMode } from '../types/game';

const allModes: GameMode[] = ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'];

export const defaultCategories: Category[] = [
  {
    id: 'kisses',
    name: 'Bozky',
    description: 'Romantické bozkávanie',
    icon: 'lips',
    color: '#E8456B',
    enabled: true,
    custom: false,
    modes: allModes,
  },
  {
    id: 'touch-massage',
    name: 'Dotyky & Masáž',
    description: 'Nežné masáže a dotyky',
    icon: 'hand-heart',
    color: '#1DB954',
    enabled: true,
    custom: false,
    modes: allModes,
  },
  {
    id: 'positions',
    name: 'Polohy',
    description: 'Výber rôznych polôh',
    icon: 'hearts',
    color: '#7C6FAB',
    enabled: true,
    custom: false,
    modes: allModes,
  },
  {
    id: 'wildcard',
    name: 'Živelná karta',
    description: 'Prekvapenia a flexibilné výzvy',
    icon: 'gift',
    color: '#F59E0B',
    enabled: true,
    custom: false,
    modes: allModes,
  },
];
