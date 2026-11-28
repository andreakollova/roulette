import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Check } from 'lucide-react';
import { useTimer } from '../../hooks/useTimer';
import { Button } from '../ui/Button';

interface ChallengeTimerProps {
  duration: number;
  onFinish: () => void;
  onClose: () => void;
}

export function ChallengeTimer({ duration, onFinish, onClose }: ChallengeTimerProps) {
  const { seconds, isRunning, isFinished, progress, start, pause, resume, reset } =
    useTimer(duration);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const displayTime = `${minutes}:${secs.toString().padStart(2, '0')}`;

  const circumference = 2 * Math.PI * 56;
  const strokeDashoffset = circumference * (1 - progress);

  if (isFinished) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-8"
      >
        <h3
          className="font-serif text-[28px] font-semibold mb-2"
          style={{ color: '#172B20' }}
        >
          Cas len pre nas &#9825;
        </h3>
        <div className="flex justify-center gap-3 mt-6">
          <Button variant="primary" onClick={onFinish}>
            Pokracovat
          </Button>
          <Button variant="secondary" onClick={() => reset(duration)}>
            Este raz
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center py-6">
      {/* Timer circle */}
      <div className="relative w-32 h-32 mb-6">
        <svg width="128" height="128" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r="56"
            fill="none"
            stroke="#E5E0D7"
            strokeWidth="2"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            fill="none"
            stroke="#123B28"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 64 64)"
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-serif text-[32px] font-semibold"
            style={{ color: '#172B20' }}
          >
            {displayTime}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isRunning && seconds === duration && (
          <Button variant="primary" onClick={start} icon={<Play size={18} />}>
            Spustit
          </Button>
        )}
        {isRunning && (
          <Button variant="secondary" onClick={pause} icon={<Pause size={18} />}>
            Pauza
          </Button>
        )}
        {!isRunning && seconds < duration && seconds > 0 && (
          <Button variant="primary" onClick={resume} icon={<Play size={18} />}>
            Pokracovat
          </Button>
        )}
        <Button
          variant="text"
          onClick={() => reset(duration)}
          icon={<RotateCcw size={16} />}
        >
          Reset
        </Button>
        <Button
          variant="text"
          onClick={onClose}
          icon={<Check size={16} />}
        >
          Hotovo
        </Button>
      </div>
    </div>
  );
}
