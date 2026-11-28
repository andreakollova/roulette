import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Ribbon, Moon, Gift } from 'lucide-react';
import { GameMode } from '../types/game';
import { gameModes, GameModeInfo } from '../data/gameModes';
import { Card } from '../components/ui/Card';

const modeIcons: Record<string, typeof Heart> = {
  heart: Heart,
  ribbon: Ribbon,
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
          Vyber si mod
        </h1>
        <p className="text-[14px] mb-8" style={{ color: '#777D73' }}>
          Kazdy mod ma inu naladu a kategoriu.
        </p>

        <div className="flex flex-col gap-4">
          {gameModes.map((mode, i) => {
            const Icon = modeIcons[mode.icon] || Heart;
            const isDark = mode.id === 'after-dark';

            return (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  bg={mode.bgColor}
                  onClick={() => onSelect(mode.id)}
                  className="active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: isDark ? '#123B28' : '#FFFFFF',
                        border: `1px solid ${isDark ? '#1a4a35' : '#E5E0D7'}`,
                      }}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        color={isDark ? '#FAF7F1' : mode.accentColor}
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className="font-serif text-[20px] font-semibold mb-0.5"
                        style={{ color: isDark ? '#FAF7F1' : '#172B20' }}
                      >
                        {mode.name}
                      </h3>
                      <p
                        className="text-[12px] font-medium tracking-label uppercase mb-2"
                        style={{ color: isDark ? '#A6B39D' : mode.accentColor }}
                      >
                        {mode.subtitle}
                      </p>
                      <p
                        className="text-[13px] leading-relaxed"
                        style={{ color: isDark ? '#A6B39D' : '#777D73' }}
                      >
                        {mode.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
