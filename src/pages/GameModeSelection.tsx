import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Sparkles, Moon, Gift } from 'lucide-react';
import { GameMode } from '../types/game';
import { gameModes } from '../data/gameModes';

const modeIcons: Record<string, typeof Heart> = {
  heart: Heart,
  ribbon: Sparkles,
  moon: Moon,
  gift: Gift,
};

interface GameModeSelectionProps {
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

export function GameModeSelection({ onSelect, onBack }: GameModeSelectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-dvh px-5 py-8"
      style={{ background: '#FFFFFF' }}
    >
      <div className="max-w-[400px] mx-auto">
        <button onClick={onBack} className="mb-5 p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={22} strokeWidth={1.5} color="#172B20" />
        </button>

        <h1
          className="font-serif text-[32px] font-semibold mb-1"
          style={{ color: '#172B20' }}
        >
          Vyber si mod
        </h1>
        <p className="text-[14px] mb-7" style={{ color: '#777D73' }}>
          Kazdy mod ma inu naladu a kategorie.
        </p>

        <div className="flex flex-col gap-3">
          {gameModes.map((mode, i) => {
            const Icon = modeIcons[mode.icon] || Heart;
            const isDark = mode.id === 'after-dark';

            return (
              <motion.button
                key={mode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(mode.id)}
                className="w-full text-left rounded-xl border p-5 cursor-pointer transition-colors"
                style={{
                  background: mode.bgColor,
                  borderColor: isDark ? '#1a4a35' : '#E5E0D7',
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.04)',
                    }}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      color={isDark ? '#FAF7F1' : mode.accentColor}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-serif text-[19px] font-semibold"
                      style={{ color: isDark ? '#FAF7F1' : '#172B20' }}
                    >
                      {mode.name}
                    </h3>
                    <p
                      className="text-[10px] font-semibold tracking-label uppercase mt-0.5 mb-1.5"
                      style={{ color: isDark ? '#A6B39D' : mode.accentColor, letterSpacing: '1.5px' }}
                    >
                      {mode.subtitle}
                    </p>
                    <p
                      className="text-[13px] leading-relaxed"
                      style={{ color: isDark ? 'rgba(166,179,157,0.9)' : '#777D73' }}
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
