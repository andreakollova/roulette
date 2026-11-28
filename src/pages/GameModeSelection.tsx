import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Sparkles, Moon, Gift } from 'lucide-react';
import { GameMode } from '../types/game';
import { gameModes } from '../data/gameModes';

interface GameModeSelectionProps {
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

const modeIcons: Record<string, typeof Heart> = {
  heart: Heart,
  ribbon: Sparkles,
  moon: Moon,
  gift: Gift,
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
      {/* Back button */}
      <div
        className="px-6"
        style={{ paddingTop: 'max(16px, env(safe-area-inset-top, 16px))' }}
      >
        <button onClick={onBack} className="p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={20} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      {/* Content - centered */}
      <div className="flex-1 flex flex-col items-center justify-center px-7">
        {/* Heading image */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-10"
        >
          <img
            src="/images/aka-bude-nalada.png"
            alt="Aká bude nálada?"
            className="w-[200px]"
            style={{ objectFit: 'contain' }}
          />
        </motion.div>

        {/* Mode cards */}
        <div className="flex flex-col gap-3 w-full max-w-[340px]">
          {gameModes.map((mode, i) => {
            const Icon = modeIcons[mode.icon] || Heart;
            const isDark = mode.id === 'after-dark';

            return (
              <motion.button
                key={mode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(mode.id)}
                className="w-full text-left rounded-2xl px-5 py-4 cursor-pointer transition-all"
                style={{
                  background: isDark ? '#09291B' : '#FFFFFF',
                  border: `1px solid ${isDark ? 'transparent' : '#EDEBE6'}`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.08)' : '#FAF7F1',
                      border: isDark ? 'none' : '1px solid #EDEBE6',
                    }}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      color={isDark ? '#C5A46D' : mode.accentColor}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-[15px] font-semibold"
                      style={{ color: isDark ? '#FAF7F1' : '#172B20' }}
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
                  <ArrowLeft
                    size={16}
                    strokeWidth={1.5}
                    color={isDark ? '#A6B39D' : '#C5C0B8'}
                    style={{ transform: 'rotate(180deg)' }}
                    className="shrink-0"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom spacer for safe area */}
      <div style={{ height: 'max(24px, env(safe-area-inset-bottom, 24px))' }} />
    </motion.div>
  );
}
