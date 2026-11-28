import { motion } from 'framer-motion';
import { ChevronLeft, Heart, Sparkles, Moon, Gift, ChevronRight } from 'lucide-react';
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
      transition={{ duration: 0.25 }}
      className="min-h-dvh"
      style={{ background: '#FEFDFB' }}
    >
      {/* Back */}
      <div style={{ paddingTop: 'max(12px, env(safe-area-inset-top, 12px))' }} className="px-5">
        <button onClick={onBack} className="p-3 -ml-1 cursor-pointer">
          <ChevronLeft size={22} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      <div className="max-w-[380px] mx-auto px-8">
        {/* Heading */}
        <div className="flex justify-center pt-6 pb-10">
          <img src="/images/aka-bude-nalada.png" alt="Aká bude nálada?" className="w-[170px]" style={{ objectFit: 'contain' }} />
        </div>

        {/* Mode cards */}
        <div className="flex flex-col gap-3 pb-10">
          {gameModes.map((mode) => {
            const Icon = modeIcons[mode.icon] || Heart;
            const isDark = mode.id === 'after-dark';

            return (
              <button
                key={mode.id}
                onClick={() => onSelect(mode.id)}
                className="w-full text-left rounded-2xl px-5 py-5 cursor-pointer active:scale-[0.98] transition-transform"
                style={{
                  background: isDark ? '#09291B' : '#FFFFFF',
                  border: `1px solid ${isDark ? 'transparent' : '#EDEBE6'}`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: isDark ? 'rgba(255,255,255,0.08)' : '#FAF7F1' }}
                  >
                    <Icon size={18} strokeWidth={1.5} color={isDark ? '#C5A46D' : mode.accentColor} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold" style={{ color: isDark ? '#FAF7F1' : '#172B20' }}>
                      {mode.name}
                    </h3>
                  </div>
                  <ChevronRight size={16} strokeWidth={1.5} color={isDark ? 'rgba(255,255,255,0.3)' : '#D4D0C8'} className="shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
