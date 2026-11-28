import { SpecialCard } from '../types/game';

export const specialCards: SpecialCard[] = [
  {
    id: 'sp-mistletoe',
    name: 'Pod imelom',
    description: 'Bonusový romantický bozk. Vyberte si akýkoľvek.',
    icon: 'flower',
    action: 'bonus-kiss',
  },
  {
    id: 'sp-santa',
    name: 'Santovo tajomstvo',
    description: 'Prezraď romantické želanie alebo si vyber osobnú otázku.',
    icon: 'gift',
    action: 'reveal-wish',
  },
  {
    id: 'sp-wish',
    name: 'Tvoje želanie',
    description: 'Vytvor si vlastnú výzvu. Čokoľvek chceš.',
    icon: 'star',
    action: 'custom-challenge',
  },
  {
    id: 'sp-double',
    name: 'Dvojitá dávka',
    description: 'Vytiahni dve výzvy a vyber si jednu alebo obe.',
    icon: 'copy',
    action: 'double-draw',
  },
  {
    id: 'sp-miracle',
    name: 'Vianočný zázrak',
    description: 'Vyber si akúkoľvek kategóriu. Dnes je všetko možné.',
    icon: 'sparkles',
    action: 'choose-category',
  },
  {
    id: 'sp-switch',
    name: 'Výmena',
    description: 'Vymeň aktuálnu hráčku. Teraz si na rade ty!',
    icon: 'repeat',
    action: 'switch-player',
  },
  {
    id: 'sp-golden',
    name: 'Zlatý lístok',
    description: 'Vyber si akúkoľvek dostupnú kartičku.',
    icon: 'ticket',
    action: 'choose-any',
  },
  {
    id: 'sp-surprise',
    name: 'Malé prekvapenie',
    description: 'Náhodný romantický bonus len pre vás.',
    icon: 'heart',
    action: 'random-bonus',
  },
];
