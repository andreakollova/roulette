import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Player, AvatarType } from '../types/game';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { generateId } from '../utils/random';
import { ChristmasTree } from '../components/branding/ChristmasTree';

const avatars: { type: AvatarType; label: string; emoji: string }[] = [
  { type: 'heart', label: 'Srdce', emoji: '&#9825;' },
  { type: 'star', label: 'Hviezda', emoji: '&#9734;' },
  { type: 'tree', label: 'Stromcek', emoji: '&#9670;' },
  { type: 'ribbon', label: 'Maslicka', emoji: '&#9733;' },
  { type: 'snowflake', label: 'Snehova vlocka', emoji: '&#10052;' },
  { type: 'mistletoe', label: 'Imelo', emoji: '&#10047;' },
];

const avatarSymbols: Record<AvatarType, string> = {
  heart: '\u2661',
  star: '\u2606',
  tree: '\u25C6',
  ribbon: '\u2605',
  snowflake: '\u2744',
  mistletoe: '\u2740',
};

interface PlayerSetupProps {
  onContinue: (players: Player[], startingPlayer: number) => void;
  onBack: () => void;
  initialPlayers?: Player[];
}

export function PlayerSetup({ onContinue, onBack, initialPlayers }: PlayerSetupProps) {
  const [name1, setName1] = useState(initialPlayers?.[0]?.name || '');
  const [name2, setName2] = useState(initialPlayers?.[1]?.name || '');
  const [avatar1, setAvatar1] = useState<AvatarType>(initialPlayers?.[0]?.avatar || 'heart');
  const [avatar2, setAvatar2] = useState<AvatarType>(initialPlayers?.[1]?.avatar || 'star');
  const [startOption, setStartOption] = useState<'p1' | 'p2' | 'random'>('random');

  const canContinue = name1.trim().length > 0 && name2.trim().length > 0;

  const handleContinue = () => {
    const players: Player[] = [
      { id: initialPlayers?.[0]?.id || generateId(), name: name1.trim(), avatar: avatar1 },
      { id: initialPlayers?.[1]?.id || generateId(), name: name2.trim(), avatar: avatar2 },
    ];
    let starting = 0;
    if (startOption === 'p2') starting = 1;
    if (startOption === 'random') starting = Math.random() < 0.5 ? 0 : 1;
    onContinue(players, starting);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh px-6 py-8"
      style={{ background: '#FFFFFF' }}
    >
      <div className="max-w-[400px] mx-auto">
        <button onClick={onBack} className="mb-6 p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={22} strokeWidth={1.5} color="#172B20" />
        </button>

        <h1
          className="font-serif text-[36px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          Just the two of us
        </h1>
        <p className="text-[14px] mb-8" style={{ color: '#777D73' }}>
          Zadajte vase mena alebo prezyvky.
        </p>

        {/* Player 1 */}
        <div className="mb-6">
          <Input
            value={name1}
            onChange={setName1}
            label="Hracka 1"
            placeholder="Meno alebo prezyvka"
          />
          <div className="flex gap-2 mt-3">
            {avatars.map((a) => (
              <button
                key={a.type}
                onClick={() => setAvatar1(a.type)}
                className="w-10 h-10 rounded-lg border flex items-center justify-center text-lg cursor-pointer transition-colors"
                style={{
                  borderColor: avatar1 === a.type ? '#123B28' : '#E5E0D7',
                  background: avatar1 === a.type ? '#123B28' : 'transparent',
                  color: avatar1 === a.type ? 'white' : '#777D73',
                }}
                aria-label={a.label}
              >
                {avatarSymbols[a.type]}
              </button>
            ))}
          </div>
        </div>

        {/* Player 2 */}
        <div className="mb-8">
          <Input
            value={name2}
            onChange={setName2}
            label="Hracka 2"
            placeholder="Meno alebo prezyvka"
          />
          <div className="flex gap-2 mt-3">
            {avatars.map((a) => (
              <button
                key={a.type}
                onClick={() => setAvatar2(a.type)}
                className="w-10 h-10 rounded-lg border flex items-center justify-center text-lg cursor-pointer transition-colors"
                style={{
                  borderColor: avatar2 === a.type ? '#123B28' : '#E5E0D7',
                  background: avatar2 === a.type ? '#123B28' : 'transparent',
                  color: avatar2 === a.type ? 'white' : '#777D73',
                }}
                aria-label={a.label}
              >
                {avatarSymbols[a.type]}
              </button>
            ))}
          </div>
        </div>

        {/* Starting player */}
        <div className="mb-8">
          <p className="text-xs font-medium tracking-label uppercase mb-3" style={{ color: '#777D73' }}>
            Kto zacina?
          </p>
          <div className="flex gap-2">
            {[
              { key: 'p1' as const, label: name1 || 'Hracka 1' },
              { key: 'p2' as const, label: name2 || 'Hracka 2' },
              { key: 'random' as const, label: 'Nahodny vyber' },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => setStartOption(opt.key)}
                className="flex-1 h-10 rounded-lg border text-[13px] font-medium cursor-pointer transition-colors"
                style={{
                  borderColor: startOption === opt.key ? '#123B28' : '#E5E0D7',
                  background: startOption === opt.key ? '#123B28' : 'transparent',
                  color: startOption === opt.key ? 'white' : '#172B20',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <ChristmasTree index={4} size={48} />
        </div>

        <Button
          variant="primary"
          onClick={handleContinue}
          disabled={!canContinue}
          className="w-full"
        >
          Pokracovat
        </Button>
      </div>
    </motion.div>
  );
}
