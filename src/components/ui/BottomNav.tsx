import { Home, Disc, BookOpen, Heart, Settings } from 'lucide-react';
import { Page } from '../../types/game';

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const items: { page: Page; label: string; icon: typeof Home }[] = [
  { page: 'home', label: 'Domov', icon: Home },
  { page: 'play', label: 'Hrat', icon: Disc },
  { page: 'cards', label: 'Karticky', icon: BookOpen },
  { page: 'favourites', label: 'Oblubene', icon: Heart },
  { page: 'settings', label: 'Viac', icon: Settings },
];

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40"
      style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid #E5E0D7',
        paddingBottom: 'env(safe-area-inset-bottom, 6px)',
      }}
    >
      <div className="flex items-center justify-around max-w-[480px] mx-auto h-[52px]">
        {items.map(({ page, label, icon: Icon }) => {
          const active = currentPage === page;
          return (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              className="flex flex-col items-center gap-[2px] px-4 py-1 cursor-pointer min-w-[56px]"
            >
              <Icon
                size={21}
                strokeWidth={active ? 2 : 1.5}
                color={active ? '#123B28' : '#999D96'}
              />
              <span
                className="text-[9px]"
                style={{
                  color: active ? '#123B28' : '#999D96',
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
