import { GameMode } from '../types/game';

export interface GameModeInfo {
  id: GameMode;
  name: string;
  subtitle: string;
  description: string;
  bgColor: string;
  accentColor: string;
  icon: string;
  defaultCategories: string[];
}

export const gameModes: GameModeInfo[] = [
  {
    id: 'sweet-soft',
    name: 'Sweet & Soft',
    subtitle: 'Nežné a romantické',
    description: 'Trochu romantiky, nežností a času len pre nás.',
    bgColor: '#FAF7F1',
    accentColor: '#123B28',
    icon: 'heart',
    defaultCategories: ['kisses', 'touch-massage', 'positions', 'secrets', 'christmas'],
  },
  {
    id: 'little-trouble',
    name: 'A Little Trouble',
    subtitle: 'Hravé a odvážne',
    description: 'Trochu odvahy, trochu smiechu a veľa prekvapení.',
    bgColor: '#F8E9E7',
    accentColor: '#B51D28',
    icon: 'ribbon',
    defaultCategories: ['kisses', 'dares', 'wildcard', 'secrets', 'christmas'],
  },
  {
    id: 'after-dark',
    name: 'After Dark',
    subtitle: 'Súkromné a osobné',
    description: 'Naše pravidlá. Naše želania. Náš večer.',
    bgColor: '#09291B',
    accentColor: '#FAF7F1',
    icon: 'moon',
    defaultCategories: ['kisses', 'touch-massage', 'dares', 'positions', 'secrets', 'wildcard'],
  },
  {
    id: 'surprise-me',
    name: 'Surprise Me',
    subtitle: 'Nech rozhodne náhoda',
    description: 'Tentokrát rozhodne náhoda.',
    bgColor: '#FFFFFF',
    accentColor: '#C5A46D',
    icon: 'gift',
    defaultCategories: ['kisses', 'touch-massage', 'dares', 'positions', 'secrets', 'wildcard', 'christmas'],
  },
];
