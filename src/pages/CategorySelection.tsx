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
      if (next.has(id)) { if (next.size > 1) next.delete(id); } else { next.add(id); }
      return next;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#0A0A0A', padding: '0 24px', paddingTop: 'max(12px, env(safe-area-inset-top, 12px))' }}
    >
      <button onClick={onBack} style={{ padding: '8px', marginLeft: '-4px', cursor: 'pointer', background: 'none', border: 'none', marginBottom: '24px' }}>
        <ChevronLeft size={22} strokeWidth={1.5} color="#666" />
      </button>

      <h1 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '28px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
        Čo chcete hrať?
      </h1>
      <p style={{ fontSize: '14px', color: '#B51D28', marginBottom: '24px' }}>
        Vyber kategórie.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {availableCategories.map((cat, i) => {
          const isOn = selected.has(cat.id);
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggle(cat.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '18px 20px',
                borderRadius: '16px',
                border: 'none',
                background: isOn ? '#1A1A1A' : '#111',
                cursor: 'pointer',
                textAlign: 'left',
                outline: isOn ? `2px solid ${cat.color}` : 'none',
              }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: isOn ? '#FFFFFF' : '#666' }}>{cat.name}</div>
                <div style={{ fontSize: '11px', color: isOn ? '#888' : '#444', marginTop: '2px' }}>{cat.description}</div>
              </div>
              <div style={{
                width: '22px', height: '22px', borderRadius: '6px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: isOn ? cat.color : '#222',
                flexShrink: 0, marginLeft: '16px', transition: 'all 0.15s',
              }}>
                {isOn && <svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '24px', paddingBottom: 'max(80px, calc(env(safe-area-inset-bottom, 0px) + 72px))' }}>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => onConfirm(Array.from(selected))}
          style={{
            width: '100%', height: '56px', borderRadius: '28px', border: 'none',
            background: '#B51D28', color: '#FFFFFF', fontSize: '16px', fontWeight: 700,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Začať hru
        </motion.button>
      </div>
    </motion.div>
  );
}
