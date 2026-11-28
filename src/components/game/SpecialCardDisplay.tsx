import { motion } from 'framer-motion';
import { Gift, Star, Heart, Repeat, Ticket, Copy, Sparkles, Flower } from 'lucide-react';
import { SpecialCard } from '../../types/game';
import { Button } from '../ui/Button';

const iconMap: Record<string, typeof Gift> = {
  gift: Gift, star: Star, heart: Heart, repeat: Repeat,
  ticket: Ticket, copy: Copy, sparkles: Sparkles, flower: Flower,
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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: '#FFFFFF', border: '1px solid #EDEBE6' }}
    >
      {/* Gold accent */}
      <div className="h-[3px]" style={{ background: '#C5A46D' }} />

      <div className="px-5 pt-4">
        <span className="text-[10px] font-medium uppercase" style={{ color: '#C5A46D', letterSpacing: '2px' }}>
          Špeciálna karta
        </span>
      </div>

      <div className="px-6 py-8 text-center">
        <div className="flex justify-center mb-5">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: '#FAF7F1', border: '1.5px solid #E5E0D7' }}
          >
            <Icon size={22} strokeWidth={1.5} color="#C5A46D" />
          </div>
        </div>

        <h2 className="font-serif text-[24px] font-semibold mb-2" style={{ color: '#172B20' }}>
          {card.name}
        </h2>
        <p className="text-[13px] leading-relaxed" style={{ color: '#999D96' }}>
          {card.description}
        </p>
      </div>

      <div className="px-5 pb-5 flex flex-col gap-3">
        <Button variant="primary" onClick={onAccept} className="w-full">
          Prijať &#9825;
        </Button>
        <button onClick={onSkip} className="text-[12px] cursor-pointer py-2" style={{ color: '#B5B0A8' }}>
          Preskočiť
        </button>
      </div>
    </motion.div>
  );
}
