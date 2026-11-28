import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { GameMode } from '../types/game';
import { gameModes } from '../data/gameModes';

interface GameModeSelectionProps {
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

const modeEmojis: Record<string, string> = {
  heart: '\u2661',
  ribbon: '\u2726',
  moon: '\u263E',
  gift: '\u2737',
};

export function GameModeSelection({ onSelect, onBack }: GameModeSelectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      <div className="px-5 pt-4">
        <button onClick={onBack} className="p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={20} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-4 pb-8">
        <h1 className="font-serif text-[28px] font-semibold text-center mb-1" style={{ color: '#172B20' }}>
          Aká bude nálada?
        </h1>
        <p className="text-[13px] text-center mb-8" style={{ color: '#999D96' }}>
          Vyber si mód pre váš večer.
        </p>

        <div className="flex flex-col gap-3 max-w-[360px] mx-auto w-full">
          {gameModes.map((mode, i) => {
            const isDark = mode.id === 'after-dark';
            return (
              <motion.button
                key={mode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(mode.id)}
                className="w-full text-left rounded-2xl p-5 cursor-pointer transition-all"
                style={{
                  background: isDark ? '#09291B' : '#FFFFFF',
                  border: `1px solid ${isDark ? '#1a4a35' : '#EBE7E0'}`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-[18px]"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.08)' : '#FAF7F1',
                      color: isDark ? '#C5A46D' : mode.accentColor,
                    }}
                  >
                    {modeEmojis[mode.icon] || '\u2661'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-[16px] font-semibold"
                      style={{ color: isDark ? '#FAF7F1' : '#172B20', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {mode.name}
                    </h3>
                    <p
                      className="text-[12px] mt-0.5 leading-relaxed"
                      style={{ color: isDark ? 'rgba(166,179,157,0.8)' : '#999D96' }}
                    >
                      {mode.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
