export interface WheelSegment {
  id: string;
  label: string;
  color: string;
  startAngle: number;
  endAngle: number;
  midAngle: number;
}

export function computeSegments(
  categories: { id: string; name: string; color: string }[]
): WheelSegment[] {
  const count = categories.length;
  if (count === 0) return [];
  const anglePerSegment = 360 / count;

  return categories.map((cat, i) => {
    const startAngle = i * anglePerSegment;
    const endAngle = (i + 1) * anglePerSegment;
    return {
      id: cat.id,
      label: cat.name,
      color: cat.color,
      startAngle,
      endAngle,
      midAngle: (startAngle + endAngle) / 2,
    };
  });
}

export function getSegmentPath(
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg: number,
  endAngleDeg: number
): string {
  const startRad = ((startAngleDeg - 90) * Math.PI) / 180;
  const endRad = ((endAngleDeg - 90) * Math.PI) / 180;

  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);

  const largeArc = endAngleDeg - startAngleDeg > 180 ? 1 : 0;

  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export function getLabelPosition(
  cx: number,
  cy: number,
  radius: number,
  midAngleDeg: number,
  offset = 0.6
): { x: number; y: number; rotation: number } {
  const rad = ((midAngleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * offset * Math.cos(rad),
    y: cy + radius * offset * Math.sin(rad),
    rotation: midAngleDeg,
  };
}

export function computeSpinRotation(
  targetIndex: number,
  segmentCount: number,
  extraSpins = 5
): number {
  const anglePerSegment = 360 / segmentCount;
  const targetMidAngle = targetIndex * anglePerSegment + anglePerSegment / 2;
  // Pointer is at top (0 degrees), we need to rotate so target lands at top
  // The rotation is clockwise, so we subtract from 360
  const baseRotation = 360 - targetMidAngle;
  return extraSpins * 360 + baseRotation;
}
