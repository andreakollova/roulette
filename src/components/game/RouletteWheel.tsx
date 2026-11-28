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

// Voucher-inspired: alternating deep red and warm cream
const COLORS_A = '#B51D28';
const COLORS_B = '#FAF7F1';

const SIZE = 300;
const CX = SIZE / 2;
const CY = SIZE / 2;
const OUTER_RING = SIZE / 2 - 2;
const RADIUS = SIZE / 2 - 14;
const INNER_RADIUS = 32;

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
      timeoutRef.current = setTimeout(onSpinComplete, duration);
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
    <div className="relative flex items-center justify-center" style={{ width: SIZE + 8, height: SIZE + 8 }}>
      {/* Pointer at top */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-10">
        <svg width="20" height="30" viewBox="0 0 20 30">
          <path d="M10 30L1 6C0.5 4 2 1.5 4 1.5H16C18 1.5 19.5 4 19 6L10 30Z" fill="#C5A46D" />
          <path d="M10 26L3 6C2.5 4.5 3.5 3 5 3H15C16.5 3 17.5 4.5 17 6L10 26Z" fill="#D4A94E" />
        </svg>
      </div>

      {/* Wheel container with wooden ring effect */}
      <motion.div
        animate={{ rotate: rotation }}
        transition={{
          duration: reducedMotion ? 0.5 : 3.5,
          ease: [0.12, 0.82, 0.22, 1],
        }}
        style={{ width: SIZE, height: SIZE }}
      >
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {/* Wooden ring - outer */}
          <circle cx={CX} cy={CY} r={OUTER_RING} fill="none" stroke="#8B6914" strokeWidth="6" opacity="0.3" />
          <circle cx={CX} cy={CY} r={OUTER_RING - 3} fill="none" stroke="#A67C2E" strokeWidth="2" opacity="0.25" />
          {/* Inner border */}
          <circle cx={CX} cy={CY} r={RADIUS + 1} fill="none" stroke="#123B28" strokeWidth="2" />
          <circle cx={CX} cy={CY} r={RADIUS - 0.5} fill="none" stroke="#C5A46D" strokeWidth="0.5" opacity="0.4" />

          {/* Segments */}
          {categories.map((cat, i) => {
            const startAngle = i * anglePerSegment;
            const endAngle = (i + 1) * anglePerSegment;
            const path = getSegmentPath(CX, CY, RADIUS, startAngle, endAngle);
            const isRed = i % 2 === 0;
            const fillColor = isRed ? COLORS_A : COLORS_B;
            const textColor = isRed ? '#FAF7F1' : '#172B20';
            const heartColor = isRed ? '#FAF7F1' : '#B51D28';
            const midAngle = (startAngle + endAngle) / 2;
            const labelPos = getLabelPosition(CX, CY, RADIUS, midAngle, 0.62);
            const heartPos = getLabelPosition(CX, CY, RADIUS, midAngle, 0.35);

            return (
              <g key={cat.id}>
                <path d={path} fill={fillColor} stroke={isRed ? '#8F1721' : '#E5E0D7'} strokeWidth="0.5" />
                {/* Heart icon */}
                <text
                  x={heartPos.x}
                  y={heartPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="13"
                  fill={heartColor}
                  opacity={isRed ? 0.5 : 0.6}
                  transform={`rotate(${midAngle}, ${heartPos.x}, ${heartPos.y})`}
                >
                  &#9829;
                </text>
                {/* Label */}
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={count > 5 ? '7.5' : '9.5'}
                  fontFamily="'DM Sans', sans-serif"
                  fontWeight="600"
                  fill={textColor}
                  transform={`rotate(${midAngle}, ${labelPos.x}, ${labelPos.y})`}
                  style={{ letterSpacing: '0.3px', textTransform: 'uppercase' } as React.CSSProperties}
                >
                  {cat.name.length > 12 ? cat.name.substring(0, 11) + '..' : cat.name}
                </text>
              </g>
            );
          })}

          {/* Thin divider lines */}
          {categories.map((_, i) => {
            const angle = i * anglePerSegment;
            const rad = ((angle - 90) * Math.PI) / 180;
            const x1 = CX + INNER_RADIUS * Math.cos(rad);
            const y1 = CY + INNER_RADIUS * Math.sin(rad);
            const x2 = CX + RADIUS * Math.cos(rad);
            const y2 = CY + RADIUS * Math.sin(rad);
            return (
              <line
                key={`line-${i}`}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#C5A46D" strokeWidth="0.5" opacity="0.3"
              />
            );
          })}

          {/* Center circle */}
          <circle cx={CX} cy={CY} r={INNER_RADIUS} fill="#FAF7F1" stroke="#C5A46D" strokeWidth="1.5" />
          <circle cx={CX} cy={CY} r={INNER_RADIUS - 4} fill="#FFFFFF" stroke="#E5E0D7" strokeWidth="0.5" />
          {/* Center heart */}
          <text
            x={CX}
            y={CY + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="18"
            fill="#B51D28"
          >
            &#9829;
          </text>
        </svg>
      </motion.div>
    </div>
  );
}
