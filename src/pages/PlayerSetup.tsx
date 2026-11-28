import { Player } from '../types/game';
import { generateId } from '../utils/random';

// A and N are hardcoded - no setup needed
export function getDefaultPlayers(): Player[] {
  return [
    { id: generateId(), name: 'A', avatar: 'heart' },
    { id: generateId(), name: 'N', avatar: 'star' },
  ];
}
