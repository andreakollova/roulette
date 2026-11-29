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
      style={{ background: '#FEFDFB', padding: '0 24px', paddingTop: 'max(12px, env(safe-area-inset-top, 12px))' }}
    >
      {/* Back */}
      <button onClick={onBack} style={{ padding: '8px', marginLeft: '-4px', cursor: 'pointer', background: 'none', border: 'none', marginBottom: '16px' }}>
        <ChevronLeft size={22} strokeWidth={1.5} color="#172B20" />
      </button>

      {/* Heading */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
        <img src="/images/aka-bude-nalada.png" alt="Aká bude nálada?" style={{ width: '170px', objectFit: 'contain' }} />
      </div>

      {/* Mode cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '100px' }}>
        {gameModes.map((mode) => {
          const Icon = modeIcons[mode.icon] || Heart;
          const isDark = mode.id === 'after-dark';

          return (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px',
                borderRadius: '16px',
                border: 'none',
                background: isDark ? '#09291B' : '#FFFFFF',
                cursor: 'pointer',
                textAlign: 'left',
                outline: isDark ? 'none' : '1px solid #EDEBE6',
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isDark ? 'rgba(255,255,255,0.08)' : '#FAF7F1',
                flexShrink: 0,
              }}>
                <Icon size={18} strokeWidth={1.5} color={isDark ? '#C5A46D' : mode.accentColor} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '15px', fontWeight: 600, color: isDark ? '#FAF7F1' : '#172B20' }}>
                  {mode.name}
                </div>
                <div style={{ fontSize: '11px', color: isDark ? 'rgba(255,255,255,0.4)' : '#B5B0A8', marginTop: '2px' }}>
                  {mode.id === 'sweet-soft' && 'Nežné bozky a dotyky'}
                  {mode.id === 'little-trouble' && 'Odvážnejšie výzvy'}
                  {mode.id === 'after-dark' && 'Len pre nás dve'}
                  {mode.id === 'surprise-me' && 'Nech rozhodne náhoda'}
                </div>
              </div>
              <ChevronRight size={14} strokeWidth={1.5} color={isDark ? 'rgba(255,255,255,0.2)' : '#C5C0B8'} style={{ flexShrink: 0 }} />
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
