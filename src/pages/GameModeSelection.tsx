import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { GameMode } from '../types/game';
import { gameModes } from '../data/gameModes';

interface GameModeSelectionProps {
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

const modeEmojis: Record<string, string> = {
  'sweet-soft': '💕',
  'little-trouble': '🔥',
  'after-dark': '🌙',
  'surprise-me': '🎲',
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
      style={{ background: '#FEFDFB', padding: '0 24px', paddingTop: 'max(12px, env(safe-area-inset-top, 12px))' }}
    >
      <button onClick={onBack} style={{ padding: '8px', marginLeft: '-4px', cursor: 'pointer', background: 'none', border: 'none', marginBottom: '16px' }}>
        <ChevronLeft size={22} strokeWidth={1.5} color="#172B20" />
      </button>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
        <img src="/images/aka-bude-nalada.png" alt="Aká bude nálada?" style={{ width: '170px', objectFit: 'contain' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '100px' }}>
        {gameModes.map((mode) => {
          const isDark = mode.id === 'after-dark';
          return (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '18px 20px',
                borderRadius: '16px',
                border: 'none',
                background: isDark ? '#09291B' : '#FFFFFF',
                cursor: 'pointer',
                textAlign: 'left',
                outline: isDark ? 'none' : '1px solid #EDEBE6',
              }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: isDark ? '#FAF7F1' : '#172B20' }}>
                  {mode.name}
                </div>
                <div style={{ fontSize: '12px', color: isDark ? 'rgba(255,255,255,0.4)' : '#999D96', marginTop: '2px' }}>
                  {subtitles[mode.id]}
                </div>
              </div>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '7px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isDark ? 'rgba(255,255,255,0.1)' : '#F0EDE6',
                flexShrink: 0,
                marginLeft: '16px',
                fontSize: '13px',
              }}>
                {modeEmojis[mode.id]}
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
