'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import ProductTable from '@/components/admin/ProductTable';
import ProductFormPanel from '@/components/admin/ProductFormPanel';
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { IconUpload, IconPlus } from '@/components/icons';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // null = modo "nuevo"

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setProducts(await getProducts());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(() => {
    const activos = products.filter((p) => Number(p.stock) > 0).length;
    const valor = products.reduce((acc, p) => acc + Number(p.price) * Number(p.stock), 0);
    const bajo = products.filter((p) => Number(p.stock) > 0 && Number(p.stock) <= 5).length;
    const agotados = products.filter((p) => Number(p.stock) <= 0).length;
    return { activos, valor, bajo, agotados };
  }, [products]);

  const handleSubmit = async (payload) => {
    if (editing) {
      await updateProduct(editing.id, payload);
    } else {
      await createProduct(payload);
    }
    setEditing(null);
    await load();
  };

  const handleDelete = async (product) => {
    if (!confirm(`¿Eliminar "${product.name}"?`)) return;
    try {
      await deleteProduct(product.id);
      if (editing?.id === product.id) setEditing(null);
      await load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app">
      <Sidebar productCount={products.length} />

      <main>
        <div className="top">
          <div>
            <h1>Productos</h1>
            <div className="sub">Gestiona el catálogo, precios e inventario de tu tienda.</div>
          </div>
          <div className="top-actions">
            <button className="btn btn-ghost btn-sm" onClick={load}>
              <IconUpload style={{ width: 16, height: 16 }} />
              Recargar
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => setEditing(null)}>
              <IconPlus style={{ width: 16, height: 16 }} />
              Nuevo producto
            </button>
          </div>
        </div>

        <div className="stats">
          <StatCard k="Productos activos" v={stats.activos} d="con stock" cls="up" />
          <StatCard k="Valor de inventario" v={formatPrice(stats.valor)} d="precio × stock" cls="up" />
          <StatCard k="Stock bajo" v={stats.bajo} d="≤ 5 unidades" cls="down" />
          <StatCard k="Agotados" v={stats.agotados} d="sin stock" />
        </div>

        {error && (
          <div className="admin-error">
            No se pudo conectar con el backend: {error}
          </div>
        )}

        <div className="panel">
          {loading ? (
            <div className="table-card" style={{ padding: 40, color: 'var(--muted)' }}>
              Cargando productos…
            </div>
          ) : (
            <ProductTable
              products={products}
              selectedId={editing?.id}
              onSelect={setEditing}
              onDelete={handleDelete}
            />
          )}

          <ProductFormPanel editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        body { background: var(--surface-2); }
        .app { display: grid; grid-template-columns: 232px 1fr; min-height: 100vh; }
        main { padding: 26px 30px 40px; }
        .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
        .top h1 { font-size: 26px; font-weight: 600; letter-spacing: -0.02em; }
        .top .sub { font-size: 13.5px; color: var(--muted); margin-top: 3px; }
        .top-actions { display: flex; gap: 10px; }
        .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
        .admin-error { background: oklch(0.96 0.04 25); color: oklch(0.5 0.16 25); border: 1px solid oklch(0.85 0.07 25); border-radius: var(--r-md); padding: 14px 18px; font-size: 14px; margin-bottom: 20px; }
        .panel { display: grid; grid-template-columns: 1fr 420px; gap: 22px; align-items: start; }

        @media (max-width: 1000px) {
          .app { grid-template-columns: 1fr; }
          aside { display: none; }
          .panel { grid-template-columns: 1fr; }
          .stats { grid-template-columns: repeat(2, 1fr); }
        }
      ` }} />
    </div>
  );
}

function StatCard({ k, v, d, cls = '' }) {
  return (
    <div className="stat-c">
      <div className="k">{k}</div>
      <div className="v">{v}</div>
      <div className={`d ${cls}`}>{d}</div>
      <style dangerouslySetInnerHTML={{ __html: `
        .stat-c { background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-md); padding: 18px 20px; }
        .stat-c .k { font-size: 12.5px; color: var(--muted); font-weight: 500; }
        .stat-c .v { font-size: 27px; font-weight: 600; letter-spacing: -0.02em; margin-top: 6px; }
        .stat-c .d { font-size: 12px; font-weight: 600; margin-top: 4px; display: inline-flex; gap: 4px; align-items: center; }
        .stat-c .d.up { color: var(--green-deep); }
        .stat-c .d.down { color: oklch(0.55 0.13 25); }
      ` }} />
    </div>
  );
}
