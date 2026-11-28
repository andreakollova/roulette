import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Edit3, Heart } from 'lucide-react';
import { Challenge, Category, GameMode } from '../types/game';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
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

export function CustomCards({
  challenges,
  categories,
  onAdd,
  onRemove,
  onUpdate,
  onToggleFavourite,
  isFavourite,
}: CustomCardsProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [duration, setDuration] = useState('');

  const customChallenges = challenges.filter((c) => c.custom);

  const handleAdd = () => {
    if (!title.trim()) return;
    const challenge: Challenge = {
      id: generateId(),
      categoryId,
      title: title.trim(),
      description: description.trim() || undefined,
      duration: duration ? parseInt(duration) * 60 : undefined,
      modes: ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'] as GameMode[],
      enabled: true,
      custom: true,
      favourite: false,
    };
    onAdd(challenge);
    setTitle('');
    setDescription('');
    setDuration('');
    setShowAdd(false);
  };

  return (
    <div className="px-6 py-8 pb-24">
      <div className="max-w-[400px] mx-auto">
        <h1
          className="font-serif text-[32px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          Nase male tajomstva
        </h1>
        <p className="text-[14px] mb-6" style={{ color: '#777D73' }}>
          Vytvorte si vlastne karticky pre vasu hru.
        </p>

        <Button
          variant="secondary"
          onClick={() => setShowAdd(true)}
          className="w-full mb-6"
          icon={<Plus size={18} />}
        >
          Pridat karticku
        </Button>

        {customChallenges.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-serif text-[18px] italic" style={{ color: '#777D73' }}>
              &bdquo;Nase tajomstva este len vzniknu.&ldquo;
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {customChallenges.map((ch) => {
              const cat = categories.find((c) => c.id === ch.categoryId);
              return (
                <Card key={ch.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span
                        className="text-[10px] font-semibold tracking-label uppercase"
                        style={{ color: cat?.color || '#777D73' }}
                      >
                        {cat?.name || 'Vlastna'}
                      </span>
                      <h3 className="text-[15px] font-semibold mt-1" style={{ color: '#172B20' }}>
                        {ch.title}
                      </h3>
                      {ch.description && (
                        <p className="text-[13px] mt-1" style={{ color: '#777D73' }}>
                          {ch.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 ml-3">
                      <button
                        onClick={() => onToggleFavourite(ch)}
                        className="p-1.5 cursor-pointer"
                      >
                        <Heart
                          size={16}
                          strokeWidth={1.5}
                          color="#B51D28"
                          fill={isFavourite(ch.id) ? '#B51D28' : 'none'}
                        />
                      </button>
                      <button
                        onClick={() => onRemove(ch.id)}
                        className="p-1.5 cursor-pointer"
                      >
                        <Trash2 size={16} strokeWidth={1.5} color="#777D73" />
                      </button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Add modal */}
        <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Nova karticka">
          <div className="flex flex-col gap-4">
            <Input
              value={title}
              onChange={setTitle}
              label="Nazov vyzvy"
              placeholder="Napr. Dvojminuta bozkavani"
            />
            <Input
              value={description}
              onChange={setDescription}
              label="Popis (volitelne)"
              placeholder="Kratky popis vyzvy"
            />
            <div>
              <label className="text-xs font-medium tracking-label uppercase block mb-1.5" style={{ color: '#777D73' }}>
                Kategoria
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border text-[15px] outline-none cursor-pointer"
                style={{ borderColor: '#E5E0D7', color: '#172B20' }}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <Input
              value={duration}
              onChange={setDuration}
              label="Trvanie v minutach (volitelne)"
              placeholder="Napr. 5"
            />
            <Button
              variant="primary"
              onClick={handleAdd}
              disabled={!title.trim()}
              className="w-full mt-2"
            >
              Pridat
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
