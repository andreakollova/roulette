import { useState } from 'react';

export function ChristmasTree({
  index = 1,
  size = 48,
}: {
  index?: number;
  size?: number;
}) {
  const [imgError, setImgError] = useState(false);
  const safeIndex = ((index - 1) % 24) + 1;
  const paddedIndex = String(safeIndex).padStart(2, '0');
  const src = `/images/christmas-trees/stromcek_${paddedIndex}.png`;

  if (imgError) return null;

  return (
    <img
      src={src}
      alt=""
      width={size}
      style={{ objectFit: 'contain', height: 'auto' }}
      onError={() => setImgError(true)}
    />
  );
}

export function ChristmasTrees({ count = 3, size = 44 }: { count?: number; size?: number }) {
  return (
    <div className="flex items-end justify-center gap-2">
      {Array.from({ length: count }, (_, i) => (
        <ChristmasTree
          key={i}
          index={i + 1}
          size={i === Math.floor(count / 2) ? size * 1.2 : size}
        />
      ))}
    </div>
  );
}
