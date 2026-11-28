import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Hand, Sparkles, Users, Mail, Gift, TreePine } from 'lucide-react';
import { Category, GameMode } from '../types/game';
import { Button } from '../components/ui/Button';

const catIcons: Record<string, typeof Heart> = {
  lips: Heart,
  'hand-heart': Hand,
  sparkles: Sparkles,
  hearts: Users,
  mail: Mail,
  gift: Gift,
  'tree-pine': TreePine,
};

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
          className="font-serif text-[32px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          Vyber kategorie
        </h1>
        <p className="text-[14px] mb-6" style={{ color: '#777D73' }}>
          Zapni tie, ktore sa vam pacia. Aspon jedna musi byt zapnuta.
        </p>

        <div className="flex flex-col gap-3 mb-8">
          {availableCategories.map((cat) => {
            const Icon = catIcons[cat.icon] || Heart;
            const isSelected = selected.has(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => toggle(cat.id)}
                className="flex items-center gap-4 p-4 rounded-xl border transition-colors cursor-pointer text-left"
                style={{
                  borderColor: isSelected ? cat.color : '#E5E0D7',
                  background: isSelected ? `${cat.color}08` : '#FFFFFF',
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: isSelected ? cat.color : '#F4EEE4',
                  }}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    color={isSelected ? '#FFFFFF' : cat.color}
                  />
                </div>
                <div className="flex-1">
                  <h3
                    className="text-[15px] font-semibold"
                    style={{ color: '#172B20' }}
                  >
                    {cat.name}
                  </h3>
                  <p className="text-[12px]" style={{ color: '#777D73' }}>
                    {cat.description}
                  </p>
                </div>
                <div
                  className="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0"
                  style={{
                    borderColor: isSelected ? cat.color : '#E5E0D7',
                    background: isSelected ? cat.color : 'transparent',
                  }}
                >
                  {isSelected && (
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <Button
          variant="primary"
          onClick={() => onConfirm(Array.from(selected))}
          className="w-full"
        >
          Zacat hru
        </Button>
      </div>
    </motion.div>
  );
}
