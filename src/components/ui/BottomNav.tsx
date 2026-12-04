import { Home, Disc, BookOpen, Heart } from 'lucide-react';
import { Page } from '../../types/game';

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const items: { page: Page; label: string; icon: typeof Home }[] = [
  { page: 'home', label: 'Domov', icon: Home },
  { page: 'play', label: 'Hrať', icon: Disc },
  { page: 'cards', label: 'Kartičky', icon: BookOpen },
  { page: 'favourites', label: 'Obľúbené', icon: Heart },
];

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
      background: 'rgba(10,10,10,0.92)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderTop: '1px solid #1A1A1A',
      paddingBottom: 'env(safe-area-inset-bottom, 4px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', maxWidth: '420px', margin: '0 auto', height: '50px' }}>
        {items.map(({ page, label, icon: Icon }) => {
          const active = currentPage === page;
          return (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1px', padding: '4px 16px', cursor: 'pointer', background: 'none', border: 'none' }}
            >
              <Icon size={20} strokeWidth={active ? 2 : 1.5} color={active ? '#B51D28' : '#888'} />
              <span style={{ fontSize: '9px', color: active ? '#B51D28' : '#888', fontWeight: active ? 600 : 400 }}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
