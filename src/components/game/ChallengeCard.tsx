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
      transition={{ duration: 0.35 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: '#FFFFFF', border: '1px solid #EDEBE6' }}
    >
      {/* Color accent */}
      <div className="h-[3px]" style={{ background: category?.color || '#123B28' }} />

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="text-[10px] font-medium uppercase" style={{ color: category?.color || '#999D96', letterSpacing: '2px' }}>
          {category?.name || 'Výzva'}
        </span>
        <button onClick={onToggleFavourite} className="p-1 cursor-pointer">
          <Heart size={16} strokeWidth={1.5} color="#B51D28" fill={isFavourite ? '#B51D28' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-6 text-center">
        {challenge.image && (
          <div className="flex justify-center mb-5">
            <img
              src={challenge.image}
              alt={challenge.title}
              className="w-[180px] h-auto"
              style={{ objectFit: 'contain' }}
            />
          </div>
        )}
        {challenge.title && (
          <h2 className="font-serif text-[24px] font-semibold leading-snug" style={{ color: '#172B20' }}>
            {challenge.title}
          </h2>
        )}
        {challenge.description && (
          <p className="text-[13px] mt-3 leading-relaxed" style={{ color: '#999D96' }}>
            {challenge.description}
          </p>
        )}
        {challenge.duration && (
          <div className="flex items-center justify-center gap-2 mt-4">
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
      </div>

      {/* Consent */}
      <p className="text-[10px] text-center italic px-6 pb-4" style={{ color: '#C5C0B8' }}>
        Len ak je vám to obom príjemné.
      </p>

      {/* Actions */}
      <div className="px-5 pb-5 flex flex-col gap-2">
        <Button variant="romantic" onClick={onComplete} className="w-full">
          Splnené &#9825;
        </Button>
        <div className="flex gap-2">
          <button
            onClick={onReplace}
            className="flex-1 h-[44px] rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all active:bg-[#F5F3EE]"
            style={{ border: '1px solid #EDEBE6', color: '#777D73' }}
          >
            <RefreshCw size={14} strokeWidth={1.5} />
            <span className="text-[13px]">Vymeniť</span>
          </button>
          <button
            onClick={onSkip}
            className="flex-1 h-[44px] rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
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
