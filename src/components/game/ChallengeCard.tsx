import { motion } from 'framer-motion';
import { Heart, RefreshCw, SkipForward, Clock } from 'lucide-react';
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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center"
    >
      {/* Category + fav */}
      <div className="flex items-center justify-between w-full mb-4">
        <span className="text-[10px] font-medium uppercase" style={{ color: category?.color || '#999D96', letterSpacing: '2px' }}>
          {category?.name || ''}
        </span>
        <button onClick={onToggleFavourite} className="p-1 cursor-pointer">
          <Heart size={16} strokeWidth={1.5} color="#B51D28" fill={isFavourite ? '#B51D28' : 'none'} />
        </button>
      </div>

      {/* Image */}
      {challenge.image && (
        <img
          src={challenge.image}
          alt=""
          style={{ width: '220px', height: 'auto', objectFit: 'contain', marginBottom: '24px' }}
        />
      )}

      {/* Title */}
      {challenge.title && (
        <h2 className="font-serif text-[22px] font-semibold leading-snug text-center" style={{ color: '#172B20', marginBottom: '8px' }}>
          {challenge.title}
        </h2>
      )}

      {/* Description */}
      {challenge.description && (
        <p className="text-[13px] leading-relaxed text-center" style={{ color: '#999D96', marginBottom: '8px' }}>
          {challenge.description}
        </p>
      )}

      {/* Timer */}
      {challenge.duration && (
        <div className="flex items-center justify-center gap-2" style={{ marginBottom: '8px' }}>
          <Clock size={14} strokeWidth={1.5} color="#B5B0A8" />
          <span className="text-[12px]" style={{ color: '#B5B0A8' }}>
            {challenge.duration >= 60 ? `${Math.floor(challenge.duration / 60)} min` : `${challenge.duration} sek`}
          </span>
          {onStartTimer && (
            <button onClick={onStartTimer} className="ml-1 text-[11px] font-medium cursor-pointer underline" style={{ color: '#123B28', textUnderlineOffset: '2px' }}>
              Spustiť
            </button>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="w-full flex flex-col gap-2" style={{ marginTop: '32px' }}>
        <Button variant="romantic" onClick={onComplete} className="w-full">
          Splnené &#9825;
        </Button>
        <div className="flex gap-3">
          <button
            onClick={onReplace}
            className="flex-1 flex items-center justify-center gap-1.5 cursor-pointer py-3"
            style={{ color: '#777D73' }}
          >
            <RefreshCw size={14} strokeWidth={1.5} />
            <span className="text-[13px]">Vymeniť</span>
          </button>
          <button
            onClick={onSkip}
            className="flex-1 flex items-center justify-center gap-1.5 cursor-pointer py-3"
            style={{ color: '#B5B0A8' }}
          >
            <SkipForward size={14} strokeWidth={1.5} />
            <span className="text-[13px]">Preskočiť</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
