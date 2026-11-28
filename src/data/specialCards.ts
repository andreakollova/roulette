import { SpecialCard } from '../types/game';

export const specialCards: SpecialCard[] = [
  {
    id: 'sp-mistletoe',
    name: 'Pod imelom',
    description: 'Bonusovy romanticky bozk. Vyberte si akykolvek.',
    icon: 'flower',
    action: 'bonus-kiss',
  },
  {
    id: 'sp-santa',
    name: 'Santovo tajomstvo',
    description: 'Prezrad romanticke zelanie alebo si vyber osobnu otazku.',
    icon: 'gift',
    action: 'reveal-wish',
  },
  {
    id: 'sp-wish',
    name: 'Tvoje zelanie',
    description: 'Vytvor si vlastnu vyzvu. Cokovlek chces.',
    icon: 'star',
    action: 'custom-challenge',
  },
  {
    id: 'sp-double',
    name: 'Dvojita davka',
    description: 'Vytiahni dve vyzvy a vyber si jednu alebo obe.',
    icon: 'copy',
    action: 'double-draw',
  },
  {
    id: 'sp-miracle',
    name: 'Vianocny zazrak',
    description: 'Vyber si akukolvek kategoriu. Dnes je vsetko mozne.',
    icon: 'sparkles',
    action: 'choose-category',
  },
  {
    id: 'sp-switch',
    name: 'Vymena',
    description: 'Vymeni aktualnu hracku. Teraz si na rade ty!',
    icon: 'repeat',
    action: 'switch-player',
  },
  {
    id: 'sp-golden',
    name: 'Zlaty listok',
    description: 'Vyber si akukolvek dostupnu karticku.',
    icon: 'ticket',
    action: 'choose-any',
  },
  {
    id: 'sp-surprise',
    name: 'Male prekvapenie',
    description: 'Nahodny romanticky bonus len pre vas.',
    icon: 'heart',
    action: 'random-bonus',
  },
];
