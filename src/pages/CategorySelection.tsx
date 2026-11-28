import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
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
      transition={{ duration: 0.3 }}
      className="min-h-dvh flex flex-col"
      style={{ background: '#FEFDFB' }}
    >
      <div className="px-5 pt-4">
        <button onClick={onBack} className="p-2 -ml-2 cursor-pointer">
          <ArrowLeft size={20} strokeWidth={1.5} color="#172B20" />
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-4 pb-8">
        <h1 className="font-serif text-[28px] font-semibold text-center mb-1" style={{ color: '#172B20' }}>
          Čo chcete hrať?
        </h1>
        <p className="text-[13px] text-center mb-8" style={{ color: '#999D96' }}>
          Vyber kategórie. Aspoň jedna musí byť zapnutá.
        </p>

        <div className="flex flex-col gap-2 max-w-[360px] mx-auto w-full mb-8">
          {availableCategories.map((cat, i) => {
            const isOn = selected.has(cat.id);
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggle(cat.id)}
                className="w-full flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all text-left"
                style={{
                  background: isOn ? '#FFFFFF' : '#FAFAF8',
                  border: `1.5px solid ${isOn ? cat.color : '#EDEBE6'}`,
                }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all"
                  style={{
                    background: isOn ? cat.color : '#F0EDE6',
                  }}
                >
                  {isOn && <Check size={16} strokeWidth={2.5} color="#FFFFFF" />}
                </div>
                <div className="flex-1">
                  <h3 className="text-[14px] font-semibold" style={{ color: '#172B20' }}>
                    {cat.name}
                  </h3>
                  <p className="text-[11px] mt-0.5" style={{ color: '#999D96' }}>
                    {cat.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="max-w-[360px] mx-auto w-full">
          <Button
            variant="primary"
            onClick={() => onConfirm(Array.from(selected))}
            className="w-full"
          >
            Začať hru
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
