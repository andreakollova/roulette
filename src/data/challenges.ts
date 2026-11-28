import { Challenge, GameMode } from '../types/game';

const allModes: GameMode[] = ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'];

export const defaultChallenges: Challenge[] = [
  // KISSES
  { id: 'k1', categoryId: 'kisses', title: 'Pobozkaj ju na krk so zatvorenými očami', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k2', categoryId: 'kisses', title: 'Daj jej 10 pomalých bozkov', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k3', categoryId: 'kisses', title: 'Pobozkaj ju na vnútornú stranu zápästia', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k4', categoryId: 'kisses', title: 'Pobozkaj ju na pery bez použitia rúk', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k5', categoryId: 'kisses', title: 'Začni bozkom na čelo a pomaly pokračuj k perám', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k6', categoryId: 'kisses', title: 'Pobozkaj ju tesne pod uchom', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k7', categoryId: 'kisses', title: 'Daj jej bozk, ktorý bude trvať 30 sekúnd', duration: 30, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k8', categoryId: 'kisses', title: 'Pobozkaj ju na kľúčnu kosť', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k9', categoryId: 'kisses', title: 'Zašepkaj jej kompliment a potom ju pobozkaj', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k10', categoryId: 'kisses', title: 'Pobozkaj ju na ramená', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k11', categoryId: 'kisses', title: 'Nechaj ju vybrať miesto, kam ju pobozkáš', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k12', categoryId: 'kisses', title: 'Daj jej tri bozky, každý na iné miesto', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k13', categoryId: 'kisses', title: 'Priblíž sa k jej perám a počkaj 5 sekúnd, kým ju pobozkáš', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k14', categoryId: 'kisses', title: 'Pobozkaj ju tak, ako pri vašom prvom bozku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k15', categoryId: 'kisses', title: 'Daj jej bozk, na ktorý len tak nezabudne', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k16', categoryId: 'kisses', title: 'Pobozkaj ju na zátylok', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k17', categoryId: 'kisses', title: 'Prekvap ju nečakaným bozkom', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k18', categoryId: 'kisses', title: 'Striedaj jemné a vášnivé bozky', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k19', categoryId: 'kisses', title: 'Pobozkaj ju bez toho, aby si prerušila očný kontakt pred bozkom', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'k20', categoryId: 'kisses', title: 'Nechaj ju zavrieť oči a prekvap ju miestom bozku', modes: allModes, enabled: true, custom: false, favourite: false },

  // TOUCH & MASSAGE
  { id: 't1', categoryId: 'touch-massage', title: 'Jemne jej prejdi končekmi prstov po chrbte', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't2', categoryId: 'touch-massage', title: 'Pohlaď ju po krku so zatvorenými očami', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't3', categoryId: 'touch-massage', title: 'Nakresli jej prstom srdce na chrbát', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't4', categoryId: 'touch-massage', title: 'Pomaly jej prejdi rukou po vlasoch', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't5', categoryId: 'touch-massage', title: 'Pohlaď ju po vnútornej strane predlaktia', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't6', categoryId: 'touch-massage', title: 'Objím ju zozadu a pobozkaj na krk', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't7', categoryId: 'touch-massage', title: 'Jemne jej prejdi nechtami po chrbte', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't8', categoryId: 'touch-massage', title: 'Pohlaď ju po tvári a pozeraj sa jej do očí', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't9', categoryId: 'touch-massage', title: 'Striedaj jemné a pevnejšie dotyky na jej ramenách', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't10', categoryId: 'touch-massage', title: 'Prstami jej pomaly obkresli kľúčnu kosť', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't11', categoryId: 'touch-massage', title: 'Nechaj ju zavrieť oči a prekvap ju nežným dotykom', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't12', categoryId: 'touch-massage', title: 'Prstom jej nakresli na dlaň tajný odkaz, ktorý musí uhádnuť', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't13', categoryId: 'touch-massage', title: 'Pridrž si ju v objatí na 30 sekúnd', duration: 30, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't14', categoryId: 'touch-massage', title: 'Masíruj jej krk 60 sekúnd', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't15', categoryId: 'touch-massage', title: 'Jemne jej masíruj pokožku hlavy', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't16', categoryId: 'touch-massage', title: 'Masíruj jej ramená a šepkaj jej komplimenty', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't17', categoryId: 'touch-massage', title: 'Dopraj jej masáž dlaní', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't18', categoryId: 'touch-massage', title: 'Masíruj jej chodidlá jednu minútu', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't19', categoryId: 'touch-massage', title: 'Striedaj masáž ramien s jemnými bozkami', modes: allModes, enabled: true, custom: false, favourite: false },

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

  // WILDCARD
  { id: 'w1', categoryId: 'wildcard', title: 'Vyber si ľubovoľnú kategóriu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w2', categoryId: 'wildcard', title: 'Vymysli vlastnú výzvu', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w3', categoryId: 'wildcard', title: 'Splň jej malé želanie', description: 'Čokoľvek si povie.', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w4', categoryId: 'wildcard', title: 'Vyber si obľúbenú kartičku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w5', categoryId: 'wildcard', title: 'Roztoč ruletu ešte raz', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w6', categoryId: 'wildcard', title: 'Obe si splňte tú istú výzvu', modes: ['little-trouble', 'surprise-me'], enabled: true, custom: false, favourite: false },

];
