'use client';

import { useEffect, useState } from 'react';
import ProductForm from '@/components/ProductForm';
import ProductCard from '@/components/ProductCard';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '@/lib/api';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (payload) => {
    if (editing) {
      await updateProduct(editing.id, payload);
      setEditing(null);
    } else {
      await createProduct(payload);
    }
    await load();
  };

  const handleDelete = async (product) => {
    if (!confirm(`¿Eliminar "${product.name}"?`)) return;
    try {
      await deleteProduct(product.id);
      await load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">🛍️ Mi Ecommerce</h1>
        <p className="text-slate-500 mt-1">
          CRUD de productos · Express + PostgreSQL + Next.js · imágenes desde Lorem Picsum
        </p>
      </header>

      <div className="mb-8">
        <ProductForm
          onSubmit={handleSubmit}
          editing={editing}
          onCancel={() => setEditing(null)}
        />
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-800">
            Productos ({products.length})
          </h2>
          <button
            onClick={load}
            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ↻ Recargar
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 rounded-md p-4 border border-red-200 mb-4">
            <strong>Error:</strong> {error}
            <p className="text-sm mt-1">
              Verifica que el backend esté corriendo y que <code>NEXT_PUBLIC_API_URL</code> sea correcto.
            </p>
          </div>
        )}

        {loading ? (
          <p className="text-slate-500">Cargando productos...</p>
        ) : products.length === 0 ? (
          <p className="text-slate-500">No hay productos todavía. ¡Crea el primero! 👆</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>

      <footer className="mt-12 text-center text-xs text-slate-400">
        Práctica Calificada N°03 · Diseño de Aplicaciones Web Avanzado
      </footer>
    </main>
  );
}
