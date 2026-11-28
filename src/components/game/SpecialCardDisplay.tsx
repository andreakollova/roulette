import { motion } from 'framer-motion';
import { Gift, Star, Heart, Repeat, Ticket, Copy, Sparkles, Flower } from 'lucide-react';
import { SpecialCard } from '../../types/game';
import { Button } from '../ui/Button';
import { ChristmasTree } from '../branding/ChristmasTree';

const iconMap: Record<string, typeof Gift> = {
  gift: Gift,
  star: Star,
  heart: Heart,
  repeat: Repeat,
  ticket: Ticket,
  copy: Copy,
  sparkles: Sparkles,
  flower: Flower,
};

interface SpecialCardDisplayProps {
  card: SpecialCard;
  onAccept: () => void;
  onSkip: () => void;
}

export function SpecialCardDisplay({ card, onAccept, onSkip }: SpecialCardDisplayProps) {
  const Icon = iconMap[card.icon] || Star;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-xl border-2 overflow-hidden text-center"
      style={{ background: '#FAF7F1', borderColor: '#C5A46D' }}
    >
      <div className="px-6 pt-6 pb-2">
        <span
          className="text-[11px] font-semibold tracking-label uppercase"
          style={{ color: '#C5A46D' }}
        >
          Specialna karta
        </span>
      </div>

      <div className="px-6 py-6">
        <div className="flex justify-center mb-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: '#FDF8F0', border: '1px solid #C5A46D' }}
          >
            <Icon size={24} strokeWidth={1.5} color="#C5A46D" />
          </div>
        </div>

        <h2
          className="font-serif text-[26px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          {card.name}
        </h2>
        <p className="text-[14px] leading-relaxed" style={{ color: '#777D73' }}>
          {card.description}
        </p>

        <div className="flex justify-center mt-4">
          <ChristmasTree index={Math.floor(Math.random() * 5) + 1} size={36} />
        </div>
      </div>

      <div className="px-5 pb-5 flex flex-col gap-2">
        <Button variant="primary" onClick={onAccept} className="w-full">
          Prijat &#9825;
        </Button>
        <Button variant="text" onClick={onSkip}>
          Preskocit
        </Button>
      </div>
    </motion.div>
  );
}
