import { Home, Disc, BookOpen, Heart, MoreHorizontal } from 'lucide-react';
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
  { page: 'settings', label: 'Viac', icon: MoreHorizontal },
];

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40"
      style={{
        background: 'rgba(254,253,251,0.88)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderTop: '0.5px solid rgba(0,0,0,0.06)',
        paddingBottom: 'env(safe-area-inset-bottom, 4px)',
      }}
    >
      <div className="flex items-center justify-around max-w-[420px] mx-auto h-[50px]">
        {items.map(({ page, label, icon: Icon }) => {
          const active = currentPage === page;
          return (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              className="flex flex-col items-center gap-[1px] px-4 py-1 cursor-pointer"
            >
              <Icon
                size={20}
                strokeWidth={active ? 2 : 1.5}
                color={active ? '#123B28' : '#B5B0A8'}
              />
              <span
                className="text-[9px]"
                style={{
                  color: active ? '#123B28' : '#B5B0A8',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
