import { motion } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import { Challenge, Category } from '../types/game';
import { Card } from '../components/ui/Card';
import { ChristmasTree } from '../components/branding/ChristmasTree';

interface FavouritesProps {
  favourites: Challenge[];
  categories: Category[];
  onRemove: (challenge: Challenge) => void;
}

export function Favourites({ favourites, categories, onRemove }: FavouritesProps) {
  return (
    <div className="px-6 py-8 pb-24">
      <div className="max-w-[400px] mx-auto">
        <h1
          className="font-serif text-[32px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          Nase oblubene
        </h1>
        <p className="text-[14px] mb-6" style={{ color: '#777D73' }}>
          Karticky, ktore sa vam pacili.
        </p>

        {favourites.length === 0 ? (
          <div className="text-center py-16">
            <div className="flex justify-center mb-4">
              <ChristmasTree index={2} size={56} />
            </div>
            <p className="font-serif text-[18px] italic" style={{ color: '#777D73' }}>
              &bdquo;Nase oblubene chvile este len vzniknu.&ldquo;
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {favourites.map((ch) => {
              const cat = categories.find((c) => c.id === ch.categoryId);
              return (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span
                          className="text-[10px] font-semibold tracking-label uppercase"
                          style={{ color: cat?.color || '#777D73' }}
                        >
                          {cat?.name || ''}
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
                      <button
                        onClick={() => onRemove(ch)}
                        className="p-1.5 cursor-pointer ml-3"
                      >
                        <Trash2 size={16} strokeWidth={1.5} color="#777D73" />
                      </button>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
