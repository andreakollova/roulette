import { motion } from 'framer-motion';
import { ChevronLeft, Heart, Sparkles, Moon, Shuffle } from 'lucide-react';
import { GameMode } from '../types/game';
import { gameModes } from '../data/gameModes';

interface GameModeSelectionProps {
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

const modeIcons: Record<string, typeof Heart> = {
  'sweet-soft': Heart,
  'little-trouble': Sparkles,
  'after-dark': Moon,
  'surprise-me': Shuffle,
};

const modeColors: Record<string, string> = {
  'sweet-soft': '#E8456B',
  'little-trouble': '#F59E0B',
  'after-dark': '#B51D28',
  'surprise-me': '#1DB954',
};

const subtitles: Record<string, string> = {
  'sweet-soft': 'Nežné bozky a dotyky',
  'little-trouble': 'Odvážnejšie výzvy',
  'after-dark': 'Len pre nás dve',
  'surprise-me': 'Nech rozhodne náhoda',
};

export function GameModeSelection({ onSelect, onBack }: GameModeSelectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="min-h-dvh"
      style={{ background: '#0A0A0A', padding: '0 24px', paddingTop: 'max(12px, env(safe-area-inset-top, 12px))', paddingBottom: '100px' }}
    >
      <button onClick={onBack} style={{ padding: '8px', marginLeft: '-4px', cursor: 'pointer', background: 'none', border: 'none', marginBottom: '24px' }}>
        <ChevronLeft size={22} strokeWidth={1.5} color="#666" />
      </button>

      <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
        Aká bude nálada?
      </h1>
      <p style={{ fontSize: '14px', color: '#CCCCCC', marginBottom: '32px' }}>
        Vyber si mód pre váš večer.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {gameModes.map((mode, i) => {
          const Icon = modeIcons[mode.id] || Heart;
          const color = modeColors[mode.id] || '#B51D28';
          return (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(mode.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '16px',
                padding: '20px', borderRadius: '16px', border: 'none',
                background: '#141414', cursor: 'pointer', textAlign: 'left',
              }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `${color}15`, flexShrink: 0,
              }}>
                <Icon size={20} strokeWidth={1.5} color={color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>{mode.name}</span>
                  {mode.id === 'after-dark' && (
                    <span style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#B51D28', background: '#B51D2818', padding: '2px 8px', borderRadius: '10px' }}>
                      Recommended
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>{subtitles[mode.id]}</div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
