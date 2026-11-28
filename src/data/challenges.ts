import { Challenge, GameMode } from '../types/game';

const allModes: GameMode[] = ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'];

export const defaultChallenges: Challenge[] = [
  // KISSES
  { id: 'k1', categoryId: 'kisses', title: 'Pobozkaj ju na čelo', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k2', categoryId: 'kisses', title: 'Minúta bozkávania', description: 'Užívajte si každú sekundu.', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k3', categoryId: 'kisses', title: 'Daj jej tri bozky podľa vlastného výberu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k4', categoryId: 'kisses', title: 'Bozk so zatvorenými očami', description: 'Zatvorte oči a nechajte sa viesť.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k5', categoryId: 'kisses', title: 'Nechaj ju vybrať ďalší bozk', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k6', categoryId: 'kisses', title: 'Bozk na ruku', description: 'Jemný, galantný bozk.', modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k7', categoryId: 'kisses', title: 'Eskimácky bozk', description: 'Nosom o nos.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k8', categoryId: 'kisses', title: 'Bozk na krk', modes: ['little-trouble', 'after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k9', categoryId: 'kisses', title: 'Pobozkaj ju tam, kde ťa to napadne', modes: ['after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k10', categoryId: 'kisses', title: 'Francúzsky bozk', duration: 30, modes: ['little-trouble', 'after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k11', categoryId: 'kisses', title: 'Bozk na ucho a pošepkaj jej niečo', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k12', categoryId: 'kisses', title: 'Motýlikov bozk mihalnicami', modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // TOUCH & MASSAGE
  { id: 't1', categoryId: 'touch-massage', title: 'Päťminútová masáž šije', duration: 300, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't2', categoryId: 'touch-massage', title: 'Jemná masáž rúk', duration: 180, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't3', categoryId: 'touch-massage', title: 'Masáž hlavy', description: 'Pomaly a jemne.', duration: 180, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't4', categoryId: 'touch-massage', title: 'Minúta objímania', description: 'Len tak. Bez slov.', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't5', categoryId: 'touch-massage', title: 'Nechaj ju vybrať druh masáže', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't6', categoryId: 'touch-massage', title: 'Pohláďkaj ju po vlasoch', duration: 60, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 't7', categoryId: 'touch-massage', title: 'Masáž chodidiel', description: 'Relax a starostlivosť.', duration: 300, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't8', categoryId: 'touch-massage', title: 'Jemne jej kresli prstom po chrbte', duration: 120, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't9', categoryId: 'touch-massage', title: 'Masáž ramien', duration: 180, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't10', categoryId: 'touch-massage', title: 'Objímanie pod dekou', description: 'Zabaľte sa a užite si teplo.', duration: 120, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // DARES
  { id: 'd1', categoryId: 'dares', title: 'Pošepkaj jej niečo pekné', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd2', categoryId: 'dares', title: 'Zatancujte si spolu na jednu pesničku', description: 'Pustite si obľúbenú a nechajte sa uniesť.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd3', categoryId: 'dares', title: 'Rozosmej ju do 30 sekúnd', duration: 30, modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd4', categoryId: 'dares', title: 'Povedz jej tri veci, ktoré na nej miluješ', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd5', categoryId: 'dares', title: 'Nechaj ju vybrať tvoju ďalšiu výzvu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd6', categoryId: 'dares', title: 'Zahraj sa na čašníčku a prines jej niečo na pitie', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd7', categoryId: 'dares', title: 'Spievaj jej obľúbenú pesničku', description: 'Nevadí, ak spievaš falošne.', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd8', categoryId: 'dares', title: 'Napodobni, ako sa ona smeje', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd9', categoryId: 'dares', title: 'Povedz jej kompliment, ktorý si jej ešte nikdy nepovedala', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd10', categoryId: 'dares', title: 'Napodobni jej obľúbenú filmovú scénu', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd11', categoryId: 'dares', title: 'Pozri sa jej do očí 30 sekúnd bez slova', duration: 30, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd12', categoryId: 'dares', title: 'Napíš jej krátku ľúbostnú správu na papier', modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // POSITIONS
  { id: 'p1', categoryId: 'positions', title: 'Pritúľte sa tvárou k sebe', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p2', categoryId: 'positions', title: 'Objatie zozadu', description: 'Polož hlavu na jej rameno.', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p3', categoryId: 'positions', title: 'Polož si hlavu do jej lona', duration: 120, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'p4', categoryId: 'positions', title: 'Vyberte si obľúbenú polohu na maznanie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p5', categoryId: 'positions', title: 'Lyžičky - túlenie zozadu', duration: 120, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p6', categoryId: 'positions', title: 'Čelo na čelo, nos na nos', duration: 60, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'p7', categoryId: 'positions', title: 'Objímte sa v stoji na jednu pieseň', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p8', categoryId: 'positions', title: 'Držanie sa za ruky a spoločné dýchanie', description: 'Synchronizujte dych na 1 minútu.', duration: 60, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // SECRETS & DESIRES
  { id: 's1', categoryId: 'secrets', title: 'Prezraď svoje romantické želanie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's2', categoryId: 'secrets', title: 'Ktorá naša spoločná spomienka je tvoja najobľúbenejšia?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's3', categoryId: 'secrets', title: 'Čo by si so mnou chcela zažiť?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's4', categoryId: 'secrets', title: 'Opíš naše ideálne rande', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's5', categoryId: 'secrets', title: 'Povedz mi niečo, čo ti ešte nikdy nenapadlo povedať', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's6', categoryId: 'secrets', title: 'Kedy si si uvedomila, že ma miluješ?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's7', categoryId: 'secrets', title: 'Čo ťa na mne najviac prekvapilo?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's8', categoryId: 'secrets', title: 'Aký je tvoj tajný sen pre nás dve?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's9', categoryId: 'secrets', title: 'Čo by si chcela, aby som robila častejšie?', modes: ['little-trouble', 'after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 's10', categoryId: 'secrets', title: 'Kde by si chcela so mnou cestovať?', modes: allModes, enabled: true, custom: false, favourite: false },

  // WILDCARD
  { id: 'w1', categoryId: 'wildcard', title: 'Vyber si ľubovoľnú kategóriu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w2', categoryId: 'wildcard', title: 'Vymysli vlastnú výzvu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w3', categoryId: 'wildcard', title: 'Splň jej malé želanie', description: 'Čokoľvek si povie.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w4', categoryId: 'wildcard', title: 'Vyber si obľúbenú kartičku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w5', categoryId: 'wildcard', title: 'Roztoč ruletu ešte raz', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w6', categoryId: 'wildcard', title: 'Obe si splňte tú istú výzvu', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // CHRISTMAS SPECIALS
  { id: 'c1', categoryId: 'christmas', title: 'Vianočné objatie pod stromčekom', description: 'Ak máte stromček, túľte sa pri ňom.', duration: 120, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c2', categoryId: 'christmas', title: 'Spievajte si spolu koledy', description: 'Tichá noc alebo vaša obľúbená.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c3', categoryId: 'christmas', title: 'Povedz jej, prečo sú Vianoce s ňou krajšie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c4', categoryId: 'christmas', title: 'Pripravte si spolu horúce kakao', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c5', categoryId: 'christmas', title: 'Vianočné želanie - povedz jej, čo si želáš pre budúci rok', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c6', categoryId: 'christmas', title: 'Bozk pod imelom', description: 'Aj imaginárne imelo sa počíta.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c7', categoryId: 'christmas', title: 'Zabaľte sa do deky a pozerajte sa na svetielka', duration: 300, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'c8', categoryId: 'christmas', title: 'Napíšte si navzájom vianočné priáničky', modes: allModes, enabled: true, custom: false, favourite: false },
];
