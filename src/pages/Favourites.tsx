import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Challenge, Category } from '../types/game';
import { ChristmasTree } from '../components/branding/ChristmasTree';

interface FavouritesProps {
  favourites: Challenge[];
  categories: Category[];
  onRemove: (challenge: Challenge) => void;
}

export function Favourites({ favourites, categories, onRemove }: FavouritesProps) {
  return (
    <div className="min-h-dvh pb-24" style={{ background: '#FEFDFB', padding: '0 24px', paddingTop: 'max(24px, env(safe-area-inset-top, 24px))', paddingBottom: '96px' }}>
      <div className="max-w-[360px] mx-auto">
        <h1 className="font-serif text-[28px] font-semibold text-center mb-1" style={{ color: '#172B20' }}>
          Oblubene
        </h1>
        <p className="text-[13px] text-center mb-8" style={{ color: '#999D96' }}>
          Vaše najobľúbenejšie kartičky.
        </p>

        {favourites.length === 0 ? (
          <div className="text-center pt-16">
            <div className="flex justify-center mb-5">
              <ChristmasTree index={12} size={56} />
            </div>
            <p className="font-serif text-[15px] italic" style={{ color: '#B5B0A8' }}>
              &bdquo;Naše obľúbené chvíle ešte len vzniknú.&ldquo;
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {favourites.map((ch, i) => {
              const cat = categories.find((c) => c.id === ch.categoryId);
              return (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: '#FFFFFF', border: '1px solid #EDEBE6' }}
                >
                  <div className="w-1 h-8 rounded-full shrink-0" style={{ background: cat?.color || '#E5E0D7' }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium truncate" style={{ color: '#172B20' }}>{ch.title}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: '#999D96' }}>{cat?.name}</p>
                  </div>
                  <button onClick={() => onRemove(ch)} className="p-2 cursor-pointer shrink-0">
                    <Trash2 size={15} strokeWidth={1.5} color="#B5B0A8" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
