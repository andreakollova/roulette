import { Home, Play, BookOpen, Heart, Settings } from 'lucide-react';
import { Page } from '../../types/game';

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const items: { page: Page; label: string; icon: typeof Home }[] = [
  { page: 'home', label: 'Domov', icon: Home },
  { page: 'play', label: 'Hrat', icon: Play },
  { page: 'cards', label: 'Karticky', icon: BookOpen },
  { page: 'favourites', label: 'Oblubene', icon: Heart },
  { page: 'settings', label: 'Nastavenia', icon: Settings },
];

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t z-40"
      style={{
        borderColor: '#E5E0D7',
        paddingBottom: 'env(safe-area-inset-bottom, 8px)',
      }}
    >
      <div className="flex items-center justify-around max-w-[480px] mx-auto h-14">
        {items.map(({ page, label, icon: Icon }) => {
          const active = currentPage === page;
          return (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 cursor-pointer"
            >
              <Icon
                size={20}
                strokeWidth={1.5}
                color={active ? '#123B28' : '#777D73'}
              />
              <span
                className="text-[10px] font-medium"
                style={{ color: active ? '#123B28' : '#777D73' }}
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
