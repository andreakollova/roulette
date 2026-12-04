import { Trash2 } from 'lucide-react';
import { Challenge, Category } from '../types/game';

interface FavouritesProps {
  favourites: Challenge[];
  categories: Category[];
  onRemove: (challenge: Challenge) => void;
}

export function Favourites({ favourites, categories, onRemove }: FavouritesProps) {
  return (
    <div style={{ background: '#0A0A0A', minHeight: '100dvh', padding: '0 24px', paddingTop: 'max(24px, env(safe-area-inset-top, 24px))', paddingBottom: '100px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>Obľúbené</h1>
      <p style={{ fontSize: '14px', color: '#555', marginBottom: '24px' }}>Vaše najobľúbenejšie kartičky.</p>

      {favourites.length === 0 ? (
        <div style={{ textAlign: 'center', paddingTop: '64px' }}>
          <p style={{ fontSize: '48px', marginBottom: '16px' }}>&#9825;</p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontStyle: 'italic', color: '#555' }}>
            Naše obľúbené chvíle ešte len vzniknú.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {favourites.map((ch) => {
            const cat = categories.find((c) => c.id === ch.categoryId);
            return (
              <div key={ch.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderRadius: '14px', background: '#141414' }}>
                <div style={{ width: '3px', height: '32px', borderRadius: '2px', background: cat?.color || '#333', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ch.title}</p>
                  <p style={{ fontSize: '11px', color: '#555', marginTop: '2px' }}>{cat?.name}</p>
                </div>
                <button onClick={() => onRemove(ch)} style={{ padding: '8px', cursor: 'pointer', background: 'none', border: 'none' }}>
                  <Trash2 size={15} strokeWidth={1.5} color="#444" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
