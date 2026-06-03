'use client';

import { useState } from 'react';

const FILTERS = ['Todo', 'Novedades', 'Más vendidos', 'Oferta'];

// Chips de filtro del escaparate. Interactividad visual (igual que el diseño original).
// Aislado como Client Component para no convertir toda la página en cliente.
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
