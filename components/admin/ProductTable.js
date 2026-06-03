'use client';

import { useState } from 'react';
import { formatPrice } from '@/lib/format';
import { IconSearch, IconTrash } from '@/components/icons';

function statusBadge(stock) {
  if (Number(stock) <= 0) return <span className="badge is-out"><span className="dot" />Agotado</span>;
  if (Number(stock) <= 5) return <span className="badge is-draft"><span className="dot" />Stock bajo</span>;
  return <span className="badge is-active"><span className="dot" />Activo</span>;
}

export default function ProductTable({ products, selectedId, onSelect, onDelete }) {
  const [search, setSearch] = useState('');
  const [seg, setSeg] = useState('Todos');

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchSeg =
      seg === 'Todos' ||
      (seg === 'Activos' && Number(p.stock) > 0) ||
      (seg === 'Agotados' && Number(p.stock) <= 0);
    return matchSearch && matchSeg;
  });

  return (
    <div className="table-card">
      <div className="table-head">
        <div className="search">
          <IconSearch style={{ width: 16, height: 16 }} />
          <input
            placeholder="Buscar por nombre…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="seg">
          {['Todos', 'Activos', 'Agotados'].map((s) => (
            <button key={s} className={seg === s ? 'on' : ''} onClick={() => setSeg(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th className="num">Precio</th>
              <th className="num">Stock</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className={selectedId === p.id ? 'sel' : ''} onClick={() => onSelect(p)}>
                <td>
                  <div className="prod">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="pic" src={p.image_url || 'https://picsum.photos/80'} alt={p.name} />
                    <div>
                      <div className="nm">{p.name}</div>
                      <div className="sku">#{String(p.id).padStart(3, '0')}</div>
                    </div>
                  </div>
                </td>
                <td className="num">{formatPrice(p.price)}</td>
                <td className="num">
                  <span className={`stock ${Number(p.stock) <= 5 ? 'low' : ''}`}>{p.stock}</span>
                </td>
                <td>{statusBadge(p.stock)}</td>
                <td>
                  <button
                    className="row-act"
                    aria-label="Eliminar"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(p);
                    }}
                  >
                    <IconTrash style={{ width: 16, height: 16 }} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: 'var(--muted)', padding: 30 }}>
                  No hay productos que coincidan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-foot">
        <span>
          Mostrando {filtered.length} de {products.length} productos
        </span>
        <div className="pager">
          <button>‹</button>
          <button className="on">1</button>
          <button>›</button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .table-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-md); overflow: hidden; }
        .table-head { display: flex; align-items: center; gap: 12px; padding: 16px 18px; border-bottom: 1px solid var(--line); }
        .search { flex: 1; display: flex; align-items: center; gap: 9px; background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--r-sm); padding: 9px 13px; color: var(--muted); }
        .search input { border: none; background: none; outline: none; font: inherit; font-size: 13.5px; color: var(--ink); width: 100%; }
        .seg { display: flex; gap: 2px; background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--r-sm); padding: 3px; }
        .seg button { border: none; background: none; font-size: 13px; font-weight: 600; color: var(--muted); padding: 6px 12px; border-radius: 5px; }
        .seg button.on { background: var(--surface); color: var(--ink); box-shadow: var(--shadow-sm); }
        table { width: 100%; border-collapse: collapse; }
        thead th { text-align: left; font-size: 11.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); font-weight: 600; padding: 12px 18px; border-bottom: 1px solid var(--line); background: var(--surface-2); }
        thead th.num { text-align: right; }
        tbody td { padding: 13px 18px; border-bottom: 1px solid var(--line-soft); font-size: 14px; vertical-align: middle; }
        tbody tr { cursor: pointer; transition: background .12s; }
        tbody tr:hover { background: var(--green-soft); }
        tbody tr.sel { background: var(--green-soft); box-shadow: inset 3px 0 0 var(--green); }
        tbody tr:last-child td { border-bottom: none; }
        .prod { display: flex; align-items: center; gap: 12px; }
        .prod .pic { width: 42px; height: 42px; border-radius: 9px; flex: none; object-fit: cover; background: var(--surface-2); }
        .prod .nm { font-weight: 600; font-size: 14px; }
        .prod .sku { font-size: 12px; color: var(--muted); font-family: var(--mono); }
        td.num { text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; }
        .stock { font-variant-numeric: tabular-nums; }
        .stock.low { color: oklch(0.55 0.13 25); font-weight: 600; }
        .row-act { color: var(--faint); display: grid; place-items: center; background: none; border: none; padding: 6px; border-radius: 6px; }
        .row-act:hover { color: oklch(0.55 0.14 25); background: var(--surface-2); }
        .table-foot { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; font-size: 13px; color: var(--muted); }
        .pager { display: flex; gap: 6px; }
        .pager button { width: 30px; height: 30px; border-radius: 7px; border: 1px solid var(--line); background: var(--surface); font-size: 13px; color: var(--ink-soft); }
        .pager button.on { background: var(--ink); color: #fff; border-color: var(--ink); }
      ` }} />
    </div>
  );
}
