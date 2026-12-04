import { useState } from 'react';
import { Plus, Trash2, Heart, Eye, EyeOff } from 'lucide-react';
import { Challenge, Category, GameMode } from '../types/game';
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

export function CustomCards({ challenges, categories, onAdd, onRemove, onUpdate, onToggleFavourite, isFavourite }: CustomCardsProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [viewCategory, setViewCategory] = useState<string | null>(null);

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({
      id: generateId(), categoryId, title: title.trim(),
      modes: ['sweet-soft', 'little-trouble', 'after-dark', 'surprise-me'] as GameMode[],
      enabled: true, custom: true, favourite: false,
    });
    setTitle('');
    setShowAdd(false);
  };

  // Group by category
  const grouped = categories.map((cat) => ({
    ...cat,
    items: challenges.filter((ch) => ch.categoryId === cat.id),
  }));

  return (
    <div style={{ background: '#0A0A0A', minHeight: '100dvh', padding: '0 24px', paddingTop: 'max(24px, env(safe-area-inset-top, 24px))', paddingBottom: '100px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>Kartičky</h1>
      <p style={{ fontSize: '14px', color: '#CCCCCC', marginBottom: '24px' }}>Všetky výzvy podľa kategórií.</p>

      {/* Add button */}
      <button
        onClick={() => setShowAdd(true)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', height: '48px', borderRadius: '14px', border: '1px dashed #333', background: 'none', color: '#666', cursor: 'pointer', fontSize: '13px', fontFamily: "'DM Sans'", marginBottom: '24px' }}
      >
        <Plus size={16} strokeWidth={1.5} />
        Pridať kartičku
      </button>

      {/* Categories */}
      {grouped.map((cat) => (
        <div key={cat.id} style={{ marginBottom: '24px' }}>
          <button
            onClick={() => setViewCategory(viewCategory === cat.id ? null : cat.id)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', cursor: 'pointer', background: 'none', border: 'none', borderBottom: '1px solid #1A1A1A' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.color }} />
              <span style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>{cat.name}</span>
              <span style={{ fontSize: '12px', color: '#555' }}>{cat.items.length}</span>
            </div>
            {viewCategory === cat.id ? <EyeOff size={16} color="#444" /> : <Eye size={16} color="#444" />}
          </button>

          {viewCategory === cat.id && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: '8px' }}>
              {cat.items.map((ch) => (
                <div key={ch.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '10px', background: '#141414' }}>
                  <p style={{ flex: 1, fontSize: '13px', color: ch.enabled ? '#CCC' : '#555', lineHeight: 1.4 }}>{ch.title || '(obrázok)'}</p>
                  {ch.custom && (
                    <button onClick={() => onRemove(ch.id)} style={{ padding: '4px', cursor: 'pointer', background: 'none', border: 'none' }}>
                      <Trash2 size={14} color="#444" />
                    </button>
                  )}
                  <button onClick={() => onUpdate(ch.id, { enabled: !ch.enabled })} style={{ padding: '4px', cursor: 'pointer', background: 'none', border: 'none' }}>
                    {ch.enabled ? <Eye size={14} color="#666" /> : <EyeOff size={14} color="#333" />}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Add modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Nová kartička">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input
            type="text" value={title} onChange={(e) => setTitle(e.target.value)}
            placeholder="Názov výzvy"
            style={{ width: '100%', height: '48px', padding: '0 16px', borderRadius: '12px', background: '#141414', border: '1px solid #222', color: '#FFFFFF', fontSize: '15px', outline: 'none', fontFamily: "'DM Sans'" }}
          />
          <select
            value={categoryId} onChange={(e) => setCategoryId(e.target.value)}
            style={{ width: '100%', height: '48px', padding: '0 16px', borderRadius: '12px', background: '#141414', border: '1px solid #222', color: '#FFFFFF', fontSize: '15px', outline: 'none', cursor: 'pointer', fontFamily: "'DM Sans'" }}
          >
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button
            onClick={handleAdd} disabled={!title.trim()}
            style={{ width: '100%', height: '56px', borderRadius: '28px', border: 'none', background: title.trim() ? '#B51D28' : '#222', color: '#FFFFFF', fontSize: '16px', fontWeight: 700, cursor: title.trim() ? 'pointer' : 'not-allowed', fontFamily: "'DM Sans'" }}
          >
            Pridať
          </button>
        </div>
      </Modal>
    </div>
  );
}
