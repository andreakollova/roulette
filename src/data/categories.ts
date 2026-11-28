import { Category, GameMode } from '../types/game';

const allModes: GameMode[] = ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'];

export const defaultCategories: Category[] = [
  {
    id: 'kisses',
    name: 'Bozky',
    description: 'Romantické bozkávanie',
    icon: 'lips',
    color: '#B51D28',
    enabled: true,
    custom: false,
    modes: allModes,
  },
  {
    id: 'touch-massage',
    name: 'Dotyky & Masáž',
    description: 'Nežné masáže a dotyky',
    icon: 'hand-heart',
    color: '#A6B39D',
    enabled: true,
    custom: false,
    modes: allModes,
  },
  {
    id: 'dares',
    name: 'Výzvy',
    description: 'Hravé a romantické výzvy',
    icon: 'sparkles',
    color: '#8F1721',
    enabled: true,
    custom: false,
    modes: ['little-trouble', 'after-dark', 'surprise-me'],
  },
  {
    id: 'positions',
    name: 'Polohy',
    description: 'Túlenie a maznávky',
    icon: 'hearts',
    color: '#123B28',
    enabled: true,
    custom: false,
    modes: ['sweet-soft', 'after-dark', 'surprise-me'],
  },
  {
    id: 'wildcard',
    name: 'Živeľná karta',
    description: 'Prekvapenia a flexibilné výzvy',
    icon: 'gift',
    color: '#C5A46D',
    enabled: true,
    custom: false,
    modes: allModes,
  },
];
