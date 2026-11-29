import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Category } from '../../types/game';
import { getSegmentPath, getLabelPosition, computeSpinRotation } from '../../utils/wheelGeometry';

interface RouletteWheelProps {
  categories: Category[];
  targetCategoryId: string | null;
  spinning: boolean;
  onSpinComplete: () => void;
  reducedMotion?: boolean;
  accentColor?: string;
}

const SIZE = 320;
const CX = SIZE / 2;
const CY = SIZE / 2;
const OUTER_RING = SIZE / 2 - 2;
const RADIUS = SIZE / 2 - 14;
const INNER_RADIUS = 30;

// Split long names into two lines
function splitLabel(name: string): string[] {
  if (name.length <= 8) return [name];
  const words = name.split(/[\s&]+/);
  if (words.length >= 2) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
  }
  return [name];
}

export function RouletteWheel({
  categories,
  targetCategoryId,
  spinning,
  onSpinComplete,
  reducedMotion = false,
  accentColor = '#B51D28',
}: RouletteWheelProps) {
  const [rotation, setRotation] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const count = categories.length;

  useEffect(() => {
    if (spinning && targetCategoryId && count > 0) {
      const targetIndex = categories.findIndex((c) => c.id === targetCategoryId);
      if (targetIndex === -1) return;

      const extraSpins = 4 + Math.floor(Math.random() * 3);
      const spinDeg = computeSpinRotation(targetIndex, count, extraSpins);
      setRotation((prev) => prev + spinDeg);

      const duration = reducedMotion ? 500 : 3600;
      timeoutRef.current = setTimeout(onSpinComplete, duration);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [spinning, targetCategoryId]);

  if (count === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
        <p className="text-[14px] text-center" style={{ color: '#999D96' }}>
          Zapni aspoň jednu kategóriu
        </p>
      </div>
    );
  }

  const anglePerSegment = 360 / count;

  return (
    <div className="relative flex items-center justify-center" style={{ width: SIZE + 8, height: SIZE + 8 }}>
      {/* Pointer */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-10">
        <svg width="18" height="26" viewBox="0 0 18 26">
          <path d="M9 26L1 5C0.5 3 2 1 4 1H14C16 1 17.5 3 17 5L9 26Z" fill="#C5A46D" />
          <path d="M9 22L3 5C2.5 3.5 3.5 2.5 5 2.5H13C14.5 2.5 15.5 3.5 15 5L9 22Z" fill="#D4A94E" />
        </svg>
      </div>

      <motion.div
        animate={{ rotate: rotation }}
        transition={{
          duration: reducedMotion ? 0.5 : 3.5,
          ease: [0.12, 0.82, 0.22, 1],
        }}
        style={{ width: SIZE, height: SIZE }}
      >
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {/* Outer rings */}
          <circle cx={CX} cy={CY} r={OUTER_RING} fill="none" stroke="#8B6914" strokeWidth="5" opacity="0.25" />
          <circle cx={CX} cy={CY} r={OUTER_RING - 3} fill="none" stroke="#A67C2E" strokeWidth="1.5" opacity="0.2" />
          <circle cx={CX} cy={CY} r={RADIUS + 1} fill="none" stroke="#123B28" strokeWidth="2" />

          {/* Segments */}
          {categories.map((cat, i) => {
            const startAngle = i * anglePerSegment;
            const endAngle = (i + 1) * anglePerSegment;
            const path = getSegmentPath(CX, CY, RADIUS, startAngle, endAngle);
            const isColored = i % 2 === 0;
            const fillColor = isColored ? accentColor : '#FAF7F1';
            const textColor = isColored ? '#FAF7F1' : '#172B20';
            const heartColor = isColored ? '#FAF7F1' : accentColor;
            const midAngle = (startAngle + endAngle) / 2;
            const labelPos = getLabelPosition(CX, CY, RADIUS, midAngle, 0.6);
            const heartPos = getLabelPosition(CX, CY, RADIUS, midAngle, 0.32);
            const lines = splitLabel(cat.name);
            const fontSize = count > 5 ? 6.5 : 8;

            return (
              <g key={cat.id}>
                <path d={path} fill={fillColor} stroke={isColored ? accentColor : '#E5E0D7'} strokeWidth="0.4" />
                <text
                  x={heartPos.x} y={heartPos.y}
                  textAnchor="middle" dominantBaseline="central"
                  fontSize="11" fill={heartColor} opacity={isColored ? 0.4 : 0.5}
                  transform={`rotate(${midAngle}, ${heartPos.x}, ${heartPos.y})`}
                >&#9829;</text>
                {/* Label - supports two lines */}
                {lines.map((line, li) => {
                  const yOffset = lines.length > 1 ? (li - 0.5) * (fontSize + 2) : 0;
                  return (
                    <text
                      key={li}
                      x={labelPos.x}
                      y={labelPos.y + yOffset}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={fontSize}
                      fontFamily="'DM Sans', sans-serif"
                      fontWeight="600"
                      fill={textColor}
                      transform={`rotate(${midAngle}, ${labelPos.x}, ${labelPos.y})`}
                      style={{ textTransform: 'uppercase' } as React.CSSProperties}
                    >
                      {line}
                    </text>
                  );
                })}
              </g>
            );
          })}

          {/* Divider lines */}
          {categories.map((_, i) => {
            const angle = i * anglePerSegment;
            const rad = ((angle - 90) * Math.PI) / 180;
            return (
              <line key={`l-${i}`}
                x1={CX + INNER_RADIUS * Math.cos(rad)} y1={CY + INNER_RADIUS * Math.sin(rad)}
                x2={CX + RADIUS * Math.cos(rad)} y2={CY + RADIUS * Math.sin(rad)}
                stroke="#C5A46D" strokeWidth="0.4" opacity="0.25"
              />
            );
          })}

          {/* Center */}
          <circle cx={CX} cy={CY} r={INNER_RADIUS} fill="#FAF7F1" stroke="#C5A46D" strokeWidth="1.5" />
          <circle cx={CX} cy={CY} r={INNER_RADIUS - 4} fill="#FFFFFF" stroke="#E5E0D7" strokeWidth="0.5" />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="central" fontSize="16" fill="#B51D28">&#9829;</text>
        </svg>
      </motion.div>
    </div>
  );
}
