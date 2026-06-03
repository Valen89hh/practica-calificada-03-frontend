'use client';

import { useEffect, useState } from 'react';

const EMPTY = { name: '', description: '', price: '', stock: '', image_url: '' };

export default function ProductForm({ onSubmit, editing, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name ?? '',
        description: editing.description ?? '',
        price: editing.price ?? '',
        stock: editing.stock ?? '',
        image_url: editing.image_url ?? '',
      });
    } else {
      setForm(EMPTY);
    }
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      // Solo enviamos image_url si el usuario escribió una (si no, el backend la genera).
      if (form.image_url) payload.image_url = form.image_url;

      await onSubmit(payload);
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4"
    >
      <h2 className="text-lg font-semibold text-slate-800">
        {editing ? `✏️ Editar producto #${editing.id}` : '➕ Nuevo producto'}
      </h2>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm rounded-md p-3 border border-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Nombre *</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Camiseta básica"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Imagen (URL, opcional)</span>
          <input
            name="image_url"
            value={form.image_url}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Se genera automáticamente si lo dejas vacío"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Precio *</span>
          <input
            name="price"
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="49.90"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Stock *</span>
          <input
            name="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="100"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-slate-600">Descripción</span>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={2}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Descripción del producto..."
        />
      </label>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium px-5 py-2 rounded-md transition"
        >
          {saving ? 'Guardando...' : editing ? 'Actualizar' : 'Crear producto'}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-5 py-2 rounded-md transition"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
