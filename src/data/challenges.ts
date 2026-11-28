import { Challenge, GameMode } from '../types/game';

const allModes: GameMode[] = ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'];

export const defaultChallenges: Challenge[] = [
  // KISSES
  { id: 'k1', categoryId: 'kisses', title: 'Pobozkaj ju na celo', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k2', categoryId: 'kisses', title: 'Minuta bozkavani', description: 'Uzivajte si kazdu sekundu.', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k3', categoryId: 'kisses', title: 'Daj jej tri bozky podla vlastneho vyberu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k4', categoryId: 'kisses', title: 'Bozk so zatvorenymi ocami', description: 'Zatvorte oci a nechajte sa viest.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k5', categoryId: 'kisses', title: 'Nechaj ju vybrat dalsi bozk', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k6', categoryId: 'kisses', title: 'Bozk na ruku', description: 'Jemny, galantny bozk.', modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k7', categoryId: 'kisses', title: 'Eskimacky bozk', description: 'Nosom o nos.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k8', categoryId: 'kisses', title: 'Bozk na krk', modes: ['little-trouble', 'after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k9', categoryId: 'kisses', title: 'Pobozkaj ju tam, kde ta to napadne', modes: ['after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k10', categoryId: 'kisses', title: 'Francesa - bozk po francuzsky', duration: 30, modes: ['little-trouble', 'after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'k11', categoryId: 'kisses', title: 'Bozk na ucho a posepkaj jej nieco', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k12', categoryId: 'kisses', title: 'Daj jej motylikov bozk mihalnicami', modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // TOUCH & MASSAGE
  { id: 't1', categoryId: 'touch-massage', title: 'Patminutova masaz sije', duration: 300, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't2', categoryId: 'touch-massage', title: 'Jemna masaz ruk', duration: 180, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't3', categoryId: 'touch-massage', title: 'Masaz hlavy', description: 'Pomale a jemne.', duration: 180, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't4', categoryId: 'touch-massage', title: 'Minuta objimani', description: 'Len tak. Bez slov.', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't5', categoryId: 'touch-massage', title: 'Nechaj ju vybrat druh masaze', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't6', categoryId: 'touch-massage', title: 'Pohladkaj ju po vlasoch', duration: 60, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 't7', categoryId: 'touch-massage', title: 'Masaz chodidiel', description: 'Relax a starostlivost.', duration: 300, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't8', categoryId: 'touch-massage', title: 'Jemne jej kresli prstom po chrbte', duration: 120, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't9', categoryId: 'touch-massage', title: 'Masaz ramien', duration: 180, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't10', categoryId: 'touch-massage', title: 'Objimanie pod dekou', description: 'Zabalte sa a uzite si teplo.', duration: 120, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // DARES
  { id: 'd1', categoryId: 'dares', title: 'Posepkaj jej nieco pekne', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd2', categoryId: 'dares', title: 'Zatancujte si spolu na jednu pesnicku', description: 'Pustite si oblubenu a nechajte sa uniest.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd3', categoryId: 'dares', title: 'Rozosmej ju do 30 sekund', duration: 30, modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd4', categoryId: 'dares', title: 'Povedz jej tri veci, ktore na nej milujes', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd5', categoryId: 'dares', title: 'Nechaj ju vybrat tvoju dalsiu vyzvu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd6', categoryId: 'dares', title: 'Zahraj sa na cisnicku a prines jej nieco na pitie', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd7', categoryId: 'dares', title: 'Spievaj jej oblubenu pisnicku', description: 'Neva, ak spievas falosne.', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd8', categoryId: 'dares', title: 'Napodobni, ako sa ona smeje', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd9', categoryId: 'dares', title: 'Povedz jej kompliment, ktory si jej este nikdy nepovedala', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd10', categoryId: 'dares', title: 'Napodobni jej oblubenu filmovu scenu', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'd11', categoryId: 'dares', title: 'Pozri sa jej do oci 30 sekund bez slova', duration: 30, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'd12', categoryId: 'dares', title: 'Napis jej kratku milostnu spravu na papier', modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // POSITIONS
  { id: 'p1', categoryId: 'positions', title: 'Pritulte sa tvarou k sebe', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p2', categoryId: 'positions', title: 'Objatie zozadu', description: 'Poloz hlavu na jej rameno.', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p3', categoryId: 'positions', title: 'Poloz si hlavu do jej lona', duration: 120, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'p4', categoryId: 'positions', title: 'Vyberte si oblubenu polohu na maznanie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p5', categoryId: 'positions', title: 'Lyzicky - tulenie zozadu', duration: 120, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p6', categoryId: 'positions', title: 'Celo na celo, nos na nos', duration: 60, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'p7', categoryId: 'positions', title: 'Objimte sa v stoji na jednu piesen', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p8', categoryId: 'positions', title: 'Drzanie sa za ruky a spolocne dychanie', description: 'Synchronizujte dych na 1 minutu.', duration: 60, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // SECRETS & DESIRES
  { id: 's1', categoryId: 'secrets', title: 'Prezrad svoje romanticke zelanie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's2', categoryId: 'secrets', title: 'Ktora nasa spolocna spomienka je tvoja najoblubenejsia?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's3', categoryId: 'secrets', title: 'Co by si so mnou chcela zazit?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's4', categoryId: 'secrets', title: 'Opis nase idealne rande', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's5', categoryId: 'secrets', title: 'Povedz mi nieco, co ti este nikdy nenapadlo povedat', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's6', categoryId: 'secrets', title: 'Kedy si si uvedomila, ze ma milujes?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's7', categoryId: 'secrets', title: 'Co ta na mne najviac prekvapilo?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's8', categoryId: 'secrets', title: 'Aky je tvoj tajny sen pre nas dve?', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 's9', categoryId: 'secrets', title: 'Co by si chcela, aby som robila castejsie?', modes: ['little-trouble', 'after-dark', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 's10', categoryId: 'secrets', title: 'Kde by si chcela so mnou cestovat?', modes: allModes, enabled: true, custom: false, favourite: false },

  // WILDCARD
  { id: 'w1', categoryId: 'wildcard', title: 'Vyber si lubovolnu kategoriu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w2', categoryId: 'wildcard', title: 'Vymysli vlastnu vyzvu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w3', categoryId: 'wildcard', title: 'Spln jej male zelanie', description: 'Cokovlek si povie.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w4', categoryId: 'wildcard', title: 'Vyber si oblubenu karticku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w5', categoryId: 'wildcard', title: 'Roztoc ruletu este raz', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w6', categoryId: 'wildcard', title: 'Obe si splnte tu istu vyzvu', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },

  // CHRISTMAS SPECIALS
  { id: 'c1', categoryId: 'christmas', title: 'Vianocne objatie pod stromcekom', description: 'Ak mate stromcek, tulte sa pri nom.', duration: 120, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c2', categoryId: 'christmas', title: 'Spievajte si spolu koledy', description: 'Ticha noc alebo vasa oblubena.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c3', categoryId: 'christmas', title: 'Povedz jej, preco su Vianoce s nou krajsie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c4', categoryId: 'christmas', title: 'Pripravte si spolu horuce kakao', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c5', categoryId: 'christmas', title: 'Vianocne zelanie - povedz jej, co si zelis pre buduci rok', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c6', categoryId: 'christmas', title: 'Bozk pod imelom', description: 'Aj imaginarne imelo sa pocita.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'c7', categoryId: 'christmas', title: 'Zabalte sa do deky a pozerajte sa na svetielka', duration: 300, modes: ['sweet-soft', 'surprise-me'], enabled: true, custom: false, favourite: false },
  { id: 'c8', categoryId: 'christmas', title: 'Napiste si navzajom vianocne prianicky', modes: allModes, enabled: true, custom: false, favourite: false },
];
