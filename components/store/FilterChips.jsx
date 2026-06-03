'use client';

import { useState } from 'react';

const FILTERS = ['Todo', 'Novedades', 'Más vendidos', 'Oferta'];

export default function FilterChips() {
  const [active, setActive] = useState('Todo');
  return (
    <div className="flex" style={{ gap: 8 }}>
      {FILTERS.map((f) => (
        <button key={f} className={`chip ${active === f ? 'active' : ''}`} onClick={() => setActive(f)}>
          {f}
        </button>
      ))}
    </div>
  );
}
