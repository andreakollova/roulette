import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { Category, GameMode } from '../types/game';

interface CategorySelectionProps {
  categories: Category[];
  mode: GameMode;
  onConfirm: (enabledIds: string[]) => void;
  onBack: () => void;
}

export function CategorySelection({ categories, mode, onConfirm, onBack }: CategorySelectionProps) {
  const availableCategories = categories.filter((c) => c.modes.includes(mode));
  const [selected, setSelected] = useState<Set<string>>(
    new Set(availableCategories.filter((c) => c.enabled).map((c) => c.id))
  );

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size > 1) next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB', padding: '0 24px', paddingTop: 'max(12px, env(safe-area-inset-top, 12px))' }}
    >
      {/* Back */}
      <button onClick={onBack} style={{ padding: '8px', marginLeft: '-4px', cursor: 'pointer', background: 'none', border: 'none', marginBottom: '16px', alignSelf: 'flex-start' }}>
        <ChevronLeft size={22} strokeWidth={1.5} color="#172B20" />
      </button>

      {/* Heading */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
        <img src="/images/co-chcete-hrat.png" alt="Čo chcete hrať?" style={{ width: '150px', objectFit: 'contain' }} />
      </div>

      {/* Category list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {availableCategories.map((cat) => {
          const isOn = selected.has(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggle(cat.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '18px 20px',
                borderRadius: '16px',
                border: 'none',
                background: isOn ? '#FFFFFF' : '#F8F7F5',
                cursor: 'pointer',
                textAlign: 'left',
                outline: isOn ? `2px solid ${cat.color}` : '1px solid #EDEBE6',
              }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#172B20' }}>{cat.name}</div>
                <div style={{ fontSize: '12px', color: '#999D96', marginTop: '2px' }}>{cat.description}</div>
              </div>
              {/* Checkbox */}
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '7px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isOn ? cat.color : '#E8E4DC',
                flexShrink: 0,
                marginLeft: '16px',
                transition: 'background 0.15s',
              }}>
                {isOn && (
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Button at bottom */}
      <div style={{ marginTop: 'auto', paddingTop: '32px', paddingBottom: 'max(32px, calc(env(safe-area-inset-bottom, 0px) + 16px))' }}>
        <button
          onClick={() => onConfirm(Array.from(selected))}
          style={{
            width: '100%',
            height: '54px',
            borderRadius: '14px',
            border: 'none',
            background: '#123B28',
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Začať hru
        </button>
      </div>
    </motion.div>
  );
}
