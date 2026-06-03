'use client';

import { useState } from 'react';

// Imagen que, si la URL externa falla, degrada a una imagen siempre disponible (Picsum).
// Es un Client Component porque usa el evento onError del navegador.
export default function FallbackImage({ src, fallbackSeed = 'palma', alt = '', style, className }) {
  const [current, setCurrent] = useState(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={current}
      alt={alt}
      style={style}
      className={className}
      onError={() => setCurrent(`https://picsum.photos/seed/${fallbackSeed}/800/1000`)}
    />
  );
}
