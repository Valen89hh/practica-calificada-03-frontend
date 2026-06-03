'use client';

import { useState } from 'react';

export default function FallbackImage({ src, fallbackSeed = 'palma', alt = '', style, className }) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      src={current}
      alt={alt}
      style={style}
      className={className}
      onError={() => setCurrent(`https://picsum.photos/seed/${fallbackSeed}/800/1000`)}
    />
  );
}
