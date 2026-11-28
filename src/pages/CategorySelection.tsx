import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Check } from 'lucide-react';
import { Category, GameMode } from '../types/game';
import { Button } from '../components/ui/Button';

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
      style={{ background: '#FEFDFB' }}
    >
      {/* Back */}
      <div style={{ paddingTop: 'max(12px, env(safe-area-inset-top, 12px))' }} className="px-4">
        <button onClick={onBack} className="p-3 cursor-pointer">
          <ChevronLeft size={22} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      {/* Heading */}
      <div className="flex justify-center px-8 pt-6 pb-8">
        <img src="/images/co-chcete-hrat.png" alt="Čo chcete hrať?" className="w-[160px]" style={{ objectFit: 'contain' }} />
      </div>

      {/* Category list */}
      <div className="flex flex-col gap-3 px-6 pb-6">
        {availableCategories.map((cat) => {
          const isOn = selected.has(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggle(cat.id)}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer active:scale-[0.98] transition-transform text-left"
              style={{
                background: isOn ? '#FFFFFF' : '#FAFAF8',
                border: `1.5px solid ${isOn ? cat.color : '#EDEBE6'}`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                style={{ background: isOn ? cat.color : '#F0EDE6' }}
              >
                {isOn && <Check size={16} strokeWidth={2.5} color="#FFFFFF" />}
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-semibold" style={{ color: '#172B20' }}>
                  {cat.name}
                </h3>
                <p className="text-[12px] mt-0.5" style={{ color: '#999D96' }}>
                  {cat.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Button */}
      <div className="px-6 pb-10 mt-auto">
        <Button
          variant="primary"
          onClick={() => onConfirm(Array.from(selected))}
          className="w-full"
        >
          Začať hru
        </Button>
      </div>
    </motion.div>
  );
}
