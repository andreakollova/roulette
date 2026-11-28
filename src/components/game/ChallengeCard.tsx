import { motion } from 'framer-motion';
import { Heart, RefreshCw, SkipForward, Clock } from 'lucide-react';
import { Challenge, Category } from '../../types/game';
import { Button } from '../ui/Button';
import { ChristmasTree } from '../branding/ChristmasTree';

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
  const treeIndex = Math.floor(Math.random() * 24) + 1;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="rounded-xl overflow-hidden"
      style={{
        background: '#FAF7F1',
        border: '1.5px solid #E5E0D7',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
      }}
    >
      {/* Top decorative bar */}
      <div
        className="h-1.5"
        style={{ background: category?.color || '#123B28' }}
      />

      {/* Category label + favourite */}
      <div className="px-5 pt-4 pb-2 flex items-center justify-between">
        <span
          className="text-[10px] font-semibold tracking-label uppercase"
          style={{ color: category?.color || '#777D73', letterSpacing: '2px' }}
        >
          {category?.name || 'Vyzva'}
        </span>
        <button
          onClick={onToggleFavourite}
          className="p-1.5 -mr-1 cursor-pointer"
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

      {/* Divider */}
      <div className="mx-5 flex items-center gap-2">
        <div className="flex-1 h-px" style={{ background: '#E5E0D7' }} />
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M4 0L5 3L8 4L5 5L4 8L3 5L0 4L3 3Z" fill="#B51D28" opacity="0.4" />
        </svg>
        <div className="flex-1 h-px" style={{ background: '#E5E0D7' }} />
      </div>

      {/* Challenge content */}
      <div className="px-6 py-7 text-center">
        <h2
          className="font-serif text-[26px] font-semibold leading-snug mb-3"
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
            <Clock size={15} strokeWidth={1.5} color="#777D73" />
            <span className="text-[13px]" style={{ color: '#777D73' }}>
              {challenge.duration >= 60
                ? `${Math.floor(challenge.duration / 60)} min`
                : `${challenge.duration} sek`}
            </span>
            {onStartTimer && (
              <button
                onClick={onStartTimer}
                className="ml-2 text-[12px] font-medium cursor-pointer"
                style={{ color: '#123B28', textDecoration: 'underline', textUnderlineOffset: '2px' }}
              >
                Spustit casovac
              </button>
            )}
          </div>
        )}

        {/* Small tree decoration */}
        <div className="flex justify-center mt-5">
          <ChristmasTree index={treeIndex} size={32} />
        </div>
      </div>

      {/* Consent note */}
      <div className="px-6 pb-3">
        <p className="text-[11px] text-center italic" style={{ color: '#A6B39D' }}>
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
            icon={<RefreshCw size={15} strokeWidth={1.5} />}
          >
            Vymenit
          </Button>
          <Button
            variant="text"
            onClick={onSkip}
            className="flex-1"
            icon={<SkipForward size={15} strokeWidth={1.5} />}
          >
            Preskocit
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
