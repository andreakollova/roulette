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
  { id: 't14', categoryId: 'touch-massage', title: 'Zvodnе jej masíruj krk 60 sekúnd', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't15', categoryId: 'touch-massage', title: 'Jemne jej masíruj pokožku hlavy', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't16', categoryId: 'touch-massage', title: 'Masíruj jej ramená a šepkaj jej komplimenty', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't17', categoryId: 'touch-massage', title: 'Dopraj jej masáž dlaní', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't18', categoryId: 'touch-massage', title: 'Masíruj jej chodidlá jednu minútu', duration: 60, modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 't19', categoryId: 'touch-massage', title: 'Striedaj masáž ramien s jemnými bozkami', modes: allModes, enabled: true, custom: false, favourite: false },

  // POSITIONS
  { id: 'p1', categoryId: 'positions', title: '', image: '/images/positions/p1.png', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p2', categoryId: 'positions', title: '', image: '/images/positions/p2.png', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p3', categoryId: 'positions', title: '', image: '/images/positions/p3.png', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p4', categoryId: 'positions', title: '', image: '/images/positions/p4.png', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'p5', categoryId: 'positions', title: '', image: '/images/positions/p5.png', modes: allModes, enabled: true, custom: false, favourite: false },

  // WILDCARD
  { id: 'w1', categoryId: 'wildcard', title: 'Zaviaž jej oči svojím tričkom a zisti, či je vlhká', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w2', categoryId: 'wildcard', title: 'Nechaj ju ukázať ti, kde chce cítiť tvoje ruky', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w3', categoryId: 'wildcard', title: 'Prilož jej vibrujúci mobil na vnútornú stranu stehna', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w4', categoryId: 'wildcard', title: 'Jemne ju zahryzni do krku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w5', categoryId: 'wildcard', title: 'Zahryzni jej do spodnej pery a potom ju pobozkaj', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w6', categoryId: 'wildcard', title: 'Prejdi jej jazykom po spodnej pere', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w7', categoryId: 'wildcard', title: 'Zlíž jej kvapku medu z kľúčnej kosti', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w8', categoryId: 'wildcard', title: 'Zviaz jej ruky mäkkou šatkou a pobozkaj ju tam, kam ti povie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w9', categoryId: 'wildcard', title: 'Zaviaž jej oči mäkkou šatkou a prejdi jej jazykom po mieste, ktoré si sama vyberie', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w10', categoryId: 'wildcard', title: 'Pomaly sa spusti tesne nad jej tvár a nechaj ju, aby ti jazykom jemne prešla po tých najcitlivejších miestach', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w11', categoryId: 'wildcard', title: 'Polož jej ruku na krk a prstami zisti, či je vlhká', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w12', categoryId: 'wildcard', title: 'Vyzleč jej jeden kus oblečenia, ale iba pomocou úst a jazyka', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w13', categoryId: 'wildcard', title: 'Pomaly jej bozkávaj prsia, až kým jej bradavky nestvrdnú', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w14', categoryId: 'wildcard', title: 'Otoč ju na brucho a pomaly ju bozkávaj po celom zadku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w15', categoryId: 'wildcard', title: 'Chyť ju zozadu za boky, pritiahni si ju zadkom k sebe a bozkávaj ju na krku', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w16', categoryId: 'wildcard', title: 'Pritlač ju jemne k stene a vášnivo ju pobozkaj', modes: allModes, enabled: true, custom: false, favourite: false },
  { id: 'w17', categoryId: 'wildcard', title: 'Jemne ju kusni do krku a striedaj kúsanie s bozkami', modes: allModes, enabled: true, custom: false, favourite: false },

];
