import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Player } from '../types/game';
import { Button } from '../components/ui/Button';
import { generateId } from '../utils/random';

interface PlayerSetupProps {
  onContinue: (players: Player[], startingPlayer: number) => void;
  onBack: () => void;
  initialPlayers?: Player[];
}

export function PlayerSetup({ onContinue, onBack, initialPlayers }: PlayerSetupProps) {
  const [name1, setName1] = useState(initialPlayers?.[0]?.name || '');
  const [name2, setName2] = useState(initialPlayers?.[1]?.name || '');

  const canContinue = name1.trim().length > 0 && name2.trim().length > 0;

  const handleContinue = () => {
    const players: Player[] = [
      { id: initialPlayers?.[0]?.id || generateId(), name: name1.trim(), avatar: 'heart' },
      { id: initialPlayers?.[1]?.id || generateId(), name: name2.trim(), avatar: 'star' },
    ];
    const starting = Math.random() < 0.5 ? 0 : 1;
    onContinue(players, starting);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      {/* Header */}
      <div className="px-5 pt-4">
        <button onClick={onBack} className="p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={20} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-[320px]"
        >
          {/* Title */}
          <h1 className="font-serif text-[28px] font-semibold text-center mb-2" style={{ color: '#172B20' }}>
            Kto sa hrá?
          </h1>
          <p className="text-[13px] text-center mb-10" style={{ color: '#999D96' }}>
            Stačí zadať mená.
          </p>

          {/* Player A */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#123B28' }}>
                <span className="text-[13px] font-semibold text-white">A</span>
              </div>
              <span className="text-[12px] font-medium uppercase" style={{ color: '#999D96', letterSpacing: '1.5px' }}>
                Hráčka 1
              </span>
            </div>
            <input
              type="text"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder="Meno"
              className="w-full h-[48px] px-4 rounded-xl text-[15px] outline-none transition-all"
              style={{
                background: '#FFFFFF',
                border: `1.5px solid ${name1 ? '#123B28' : '#E8E4DC'}`,
                color: '#172B20',
              }}
            />
          </div>

          {/* Player N */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#B51D28' }}>
                <span className="text-[13px] font-semibold text-white">N</span>
              </div>
              <span className="text-[12px] font-medium uppercase" style={{ color: '#999D96', letterSpacing: '1.5px' }}>
                Hráčka 2
              </span>
            </div>
            <input
              type="text"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder="Meno"
              className="w-full h-[48px] px-4 rounded-xl text-[15px] outline-none transition-all"
              style={{
                background: '#FFFFFF',
                border: `1.5px solid ${name2 ? '#B51D28' : '#E8E4DC'}`,
                color: '#172B20',
              }}
            />
          </div>

          {/* Info */}
          <p className="text-[11px] text-center mb-6" style={{ color: '#C5A46D' }}>
            Kto začína? Rozhodne náhoda &#9825;
          </p>

          <Button
            variant="primary"
            onClick={handleContinue}
            disabled={!canContinue}
            className="w-full"
          >
            Pokračovať
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
