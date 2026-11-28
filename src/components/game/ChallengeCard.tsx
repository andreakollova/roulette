import { motion } from 'framer-motion';
import { Heart, RefreshCw, SkipForward, Clock, Star } from 'lucide-react';
import { Challenge, Category } from '../../types/game';
import { Button } from '../ui/Button';

interface ChallengeCardProps {
  challenge: Challenge;
  category: Category | undefined;
  onComplete: () => void;
  onSkip: () => void;
  onReplace: () => void;
  onToggleFavourite: () => void;
  isFavourite: boolean;
  onStartTimer?: () => void;
}

export function ChallengeCard({
  challenge,
  category,
  onComplete,
  onSkip,
  onReplace,
  onToggleFavourite,
  isFavourite,
  onStartTimer,
}: ChallengeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="rounded-xl border overflow-hidden"
      style={{ background: '#FAF7F1', borderColor: '#E5E0D7' }}
    >
      {/* Category label */}
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{ borderBottom: '1px solid #E5E0D7' }}
      >
        <span
          className="text-[11px] font-semibold tracking-label uppercase"
          style={{ color: category?.color || '#777D73' }}
        >
          {category?.name || 'Vyzva'}
        </span>
        <button
          onClick={onToggleFavourite}
          className="p-1 cursor-pointer"
          aria-label={isFavourite ? 'Odstranit z oblubenych' : 'Pridat medzi oblubene'}
        >
          <Heart
            size={18}
            strokeWidth={1.5}
            color="#B51D28"
            fill={isFavourite ? '#B51D28' : 'none'}
          />
        </button>
      </div>

      {/* Challenge content */}
      <div className="px-6 py-8 text-center">
        <h2
          className="font-serif text-[28px] font-semibold leading-tight mb-3"
          style={{ color: '#172B20' }}
        >
          {challenge.title}
        </h2>
        {challenge.description && (
          <p className="text-[14px] leading-relaxed" style={{ color: '#777D73' }}>
            {challenge.description}
          </p>
        )}
        {challenge.duration && (
          <div className="flex items-center justify-center gap-2 mt-4">
            <Clock size={16} strokeWidth={1.5} color="#777D73" />
            <span className="text-[13px]" style={{ color: '#777D73' }}>
              {challenge.duration >= 60
                ? `${Math.floor(challenge.duration / 60)} min`
                : `${challenge.duration} sek`}
            </span>
            {onStartTimer && (
              <button
                onClick={onStartTimer}
                className="ml-2 text-[12px] font-medium underline cursor-pointer"
                style={{ color: '#123B28' }}
              >
                Spustit casovac
              </button>
            )}
          </div>
        )}
      </div>

      {/* Consent note */}
      <div className="px-6 pb-4">
        <p
          className="text-[12px] text-center italic"
          style={{ color: '#A6B39D' }}
        >
          Len ak je vam to obom prijemne.
        </p>
      </div>

      {/* Actions */}
      <div className="px-5 pb-5 flex flex-col gap-2">
        <Button variant="romantic" onClick={onComplete} className="w-full">
          Splnene &#9825;
        </Button>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={onReplace}
            className="flex-1"
            icon={<RefreshCw size={16} strokeWidth={1.5} />}
          >
            Vymenit
          </Button>
          <Button
            variant="text"
            onClick={onSkip}
            className="flex-1"
            icon={<SkipForward size={16} strokeWidth={1.5} />}
          >
            Preskocit
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
