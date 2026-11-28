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
}

const SEGMENT_COLORS_LIGHT = ['#FAF7F1', '#F8E9E7', '#F4EEE4', '#FFF5F5', '#F5F0E8', '#FFF9F5', '#F0EDE6'];
const SEGMENT_COLORS_DARK = ['#B51D28', '#123B28', '#8F1721', '#09291B', '#A6B39D', '#C5A46D', '#6B2A30'];

const SIZE = 310;
const CX = SIZE / 2;
const CY = SIZE / 2;
const RADIUS = SIZE / 2 - 8;
const INNER_RADIUS = 34;

export function RouletteWheel({
  categories,
  targetCategoryId,
  spinning,
  onSpinComplete,
  reducedMotion = false,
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
      timeoutRef.current = setTimeout(() => {
        onSpinComplete();
      }, duration);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [spinning, targetCategoryId]);

  if (count === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
        <p className="text-[14px] text-center" style={{ color: '#777D73' }}>
          Zapni aspon jednu kategoriu
        </p>
      </div>
    );
  }

  const anglePerSegment = 360 / count;

  return (
    <div className="relative" style={{ width: SIZE, height: SIZE }}>
      {/* Pointer at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10">
        <svg width="22" height="26" viewBox="0 0 22 26">
          <path d="M11 26L1.5 4C1.5 2 3.5 0.5 5.5 0.5H16.5C18.5 0.5 20.5 2 20.5 4L11 26Z" fill="#C5A46D" />
          <path d="M11 22L3.5 4C3.5 3 4.5 2 5.5 2H16.5C17.5 2 18.5 3 18.5 4L11 22Z" fill="#B51D28" />
        </svg>
      </div>

      {/* Wheel */}
      <motion.div
        animate={{ rotate: rotation }}
        transition={{
          duration: reducedMotion ? 0.5 : 3.5,
          ease: [0.15, 0.85, 0.25, 1],
        }}
        style={{ width: SIZE, height: SIZE }}
      >
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {/* Outer ring */}
          <circle cx={CX} cy={CY} r={RADIUS + 4} fill="none" stroke="#123B28" strokeWidth="3" />
          <circle cx={CX} cy={CY} r={RADIUS + 1} fill="none" stroke="#C5A46D" strokeWidth="0.5" opacity="0.5" />

          {/* Segments */}
          {categories.map((cat, i) => {
            const startAngle = i * anglePerSegment;
            const endAngle = (i + 1) * anglePerSegment;
            const path = getSegmentPath(CX, CY, RADIUS, startAngle, endAngle);
            const isAlternate = i % 2 === 0;
            const fillColor = isAlternate
              ? SEGMENT_COLORS_LIGHT[i % SEGMENT_COLORS_LIGHT.length]
              : SEGMENT_COLORS_DARK[i % SEGMENT_COLORS_DARK.length];
            const textColor = isAlternate ? '#172B20' : '#FFFFFF';
            const midAngle = (startAngle + endAngle) / 2;
            const labelPos = getLabelPosition(CX, CY, RADIUS, midAngle, 0.58);
            const heartPos = getLabelPosition(CX, CY, RADIUS, midAngle, 0.3);

            return (
              <g key={cat.id}>
                <path d={path} fill={fillColor} stroke="#E5E0D7" strokeWidth="0.5" />
                <text
                  x={heartPos.x}
                  y={heartPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fill={isAlternate ? '#B51D28' : '#FAF7F1'}
                  opacity="0.4"
                  transform={`rotate(${midAngle}, ${heartPos.x}, ${heartPos.y})`}
                >
                  &#9825;
                </text>
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={count > 5 ? '8.5' : '10.5'}
                  fontFamily="'DM Sans', sans-serif"
                  fontWeight="600"
                  fill={textColor}
                  transform={`rotate(${midAngle}, ${labelPos.x}, ${labelPos.y})`}
                  style={{ letterSpacing: '0.5px', textTransform: 'uppercase' } as React.CSSProperties}
                >
                  {cat.name.length > 12 ? cat.name.substring(0, 11) + '..' : cat.name}
                </text>
              </g>
            );
          })}

          {/* Center circle */}
          <circle cx={CX} cy={CY} r={INNER_RADIUS} fill="#FFFFFF" stroke="#E5E0D7" strokeWidth="1" />
          <circle cx={CX} cy={CY} r={INNER_RADIUS - 3} fill="#FAF7F1" stroke="none" />
          <text
            x={CX}
            y={CY + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="20"
            fill="#B51D28"
          >
            &#9829;
          </text>
        </svg>
      </motion.div>
    </div>
  );
}
