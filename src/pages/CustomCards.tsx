import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Heart } from 'lucide-react';
import { Challenge, Category, GameMode } from '../types/game';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { generateId } from '../utils/random';

interface CustomCardsProps {
  challenges: Challenge[];
  categories: Category[];
  onAdd: (challenge: Challenge) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Challenge>) => void;
  onToggleFavourite: (challenge: Challenge) => void;
  isFavourite: (id: string) => boolean;
}

export function CustomCards({ challenges, categories, onAdd, onRemove, onToggleFavourite, isFavourite }: CustomCardsProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');

  const customChallenges = challenges.filter((c) => c.custom);

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({
      id: generateId(),
      categoryId,
      title: title.trim(),
      modes: ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'] as GameMode[],
      enabled: true,
      custom: true,
      favourite: false,
    });
    setTitle('');
    setShowAdd(false);
  };

  return (
    <div className="min-h-dvh" style={{ background: '#FEFDFB', padding: '0 24px', paddingTop: 'max(24px, env(safe-area-inset-top, 24px))', paddingBottom: '96px' }}>
      <div className="max-w-[360px] mx-auto">
        <h1 className="font-serif text-[28px] font-semibold text-center mb-1" style={{ color: '#172B20' }}>
          Naše kartičky
        </h1>
        <p className="text-[13px] text-center mb-8" style={{ color: '#999D96' }}>
          Vlastné výzvy len pre vás.
        </p>

        <button
          onClick={() => setShowAdd(true)}
          className="w-full flex items-center justify-center gap-2 h-[48px] rounded-xl border border-dashed cursor-pointer transition-all active:bg-white"
          style={{ borderColor: '#D4D0C8', color: '#999D96' }}
        >
          <Plus size={16} strokeWidth={1.5} />
          <span className="text-[13px] font-medium">Pridať kartičku</span>
        </button>

        {customChallenges.length > 0 && (
          <div className="flex flex-col gap-2 mt-6">
            {customChallenges.map((ch) => {
              const cat = categories.find((c) => c.id === ch.categoryId);
              return (
                <div
                  key={ch.id}
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: '#FFFFFF', border: '1px solid #EDEBE6' }}
                >
                  <div className="w-1 h-8 rounded-full shrink-0" style={{ background: cat?.color || '#E5E0D7' }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium truncate" style={{ color: '#172B20' }}>{ch.title}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: '#999D96' }}>{cat?.name}</p>
                  </div>
                  <button onClick={() => onToggleFavourite(ch)} className="p-1.5 cursor-pointer">
                    <Heart size={15} strokeWidth={1.5} color="#B51D28" fill={isFavourite(ch.id) ? '#B51D28' : 'none'} />
                  </button>
                  <button onClick={() => onRemove(ch.id)} className="p-1.5 cursor-pointer">
                    <Trash2 size={15} strokeWidth={1.5} color="#B5B0A8" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Nová kartička">
          <div className="flex flex-col gap-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Názov výzvy"
              className="w-full h-[48px] px-4 rounded-xl text-[15px] outline-none"
              style={{ background: '#FAF9F7', border: '1.5px solid #E8E4DC', color: '#172B20' }}
            />
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full h-[48px] px-4 rounded-xl text-[15px] outline-none cursor-pointer"
              style={{ background: '#FAF9F7', border: '1.5px solid #E8E4DC', color: '#172B20' }}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <Button variant="primary" onClick={handleAdd} disabled={!title.trim()} className="w-full">
              Pridať
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
