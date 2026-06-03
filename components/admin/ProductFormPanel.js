'use client';

import { useEffect, useState } from 'react';
import { IconClose, IconCheck } from '@/components/icons';

const EMPTY = { name: '', description: '', price: '', stock: '', image_url: '' };

export default function ProductFormPanel({ editing, onSubmit, onCancel }) {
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
    setError('');
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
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
      if (form.image_url) payload.image_url = form.image_url;
      await onSubmit(payload);
      if (!editing) setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const isEdit = Boolean(editing);

  return (
    <div className="form-card">
      <form onSubmit={submit}>
        <div className="form-head">
          <div>
            <h2>{isEdit ? 'Editar producto' : 'Nuevo producto'}</h2>
            <div className="sub">
              {isEdit
                ? `${editing.name} · #${String(editing.id).padStart(3, '0')}`
                : 'Completa los datos para crear un producto'}
            </div>
          </div>
          {isEdit && (
            <button type="button" className="x" aria-label="Cerrar" onClick={onCancel}>
              <IconClose style={{ width: 18, height: 18 }} />
            </button>
          )}
        </div>

        <div className="form-body">
          {error && <div className="form-error">{error}</div>}

          <div className="field">
            <label>Imagen del producto</label>
            <div className="uploader">
              <div className="ph">
                {form.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.image_url} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>foto</span>
                )}
              </div>
              <div className="drop">
                Pega una URL de imagen abajo, o <b>déjala vacía</b>
                <br />
                <span className="hint">Se genera automáticamente desde Lorem Picsum</span>
              </div>
            </div>
          </div>

          <div className="field">
            <label>URL de imagen (opcional)</label>
            <input
              className="control"
              name="image_url"
              value={form.image_url}
              onChange={change}
              placeholder="https://… (vacío = imagen automática)"
            />
          </div>

          <div className="field">
            <label>Nombre del producto</label>
            <input className="control" name="name" value={form.name} onChange={change} placeholder="Lámpara de mesa Lin" required />
          </div>

          <div className="hr" />
          <div className="sec-t">Precio e inventario</div>

          <div className="two">
            <div className="field">
              <label>Precio de venta</label>
              <div className="input-affix">
                <span className="pre">$</span>
                <input className="control" name="price" type="number" step="0.01" min="0" value={form.price} onChange={change} placeholder="1290" required />
              </div>
            </div>
            <div className="field">
              <label>Stock disponible</label>
              <input className="control" name="stock" type="number" min="0" value={form.stock} onChange={change} placeholder="24" required />
            </div>
          </div>

          <div className="field">
            <label>Descripción</label>
            <textarea className="control" name="description" value={form.description} onChange={change} placeholder="Describe el producto…" />
          </div>
        </div>

        <div className="form-foot">
          {isEdit && (
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <IconCheck style={{ width: 16, height: 16 }} />
            {saving ? 'Guardando…' : isEdit ? 'Guardar cambios' : 'Crear producto'}
          </button>
        </div>
      </form>

      <style dangerouslySetInnerHTML={{ __html: `
        .form-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-md); position: sticky; top: 26px; }
        .form-head { display: flex; justify-content: space-between; align-items: flex-start; padding: 18px 20px; border-bottom: 1px solid var(--line); }
        .form-head h2 { font-size: 17px; font-weight: 600; }
        .form-head .sub { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
        .form-head .x { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); display: grid; place-items: center; color: var(--muted); }
        .form-head .x:hover { border-color: var(--ink); color: var(--ink); }
        .form-body { padding: 20px; max-height: calc(100vh - 240px); overflow: auto; }
        .form-error { background: oklch(0.96 0.04 25); color: oklch(0.5 0.16 25); border: 1px solid oklch(0.85 0.07 25); border-radius: var(--r-sm); padding: 11px 13px; font-size: 13px; margin-bottom: 16px; }
        .field { margin-bottom: 16px; }
        .field > label { display: block; font-size: 12.5px; font-weight: 600; color: var(--ink-soft); margin-bottom: 7px; }
        .field .hint { font-size: 11.5px; color: var(--faint); font-weight: 500; }
        .control { width: 100%; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--surface); padding: 11px 13px; font: inherit; font-size: 14px; color: var(--ink); transition: border-color .15s, box-shadow .15s; }
        .control::placeholder { color: var(--faint); }
        .control:focus { outline: none; border-color: var(--green); box-shadow: 0 0 0 3px var(--green-soft); }
        textarea.control { resize: vertical; min-height: 84px; line-height: 1.5; }
        .two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .input-affix { position: relative; }
        .input-affix .pre { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--muted); font-size: 14px; }
        .input-affix input { padding-left: 26px; }
        .uploader { display: flex; gap: 13px; align-items: center; }
        .uploader .ph { width: 76px; height: 76px; border-radius: var(--r-sm); flex: none; }
        .uploader .ph span { font-size: 9px; padding: 2px 6px; }
        .drop { flex: 1; border: 1.5px dashed var(--line); border-radius: var(--r-sm); padding: 14px; text-align: center; font-size: 12.5px; color: var(--muted); }
        .drop b { color: var(--green-deep); font-weight: 600; }
        .form-foot { display: flex; gap: 10px; padding: 16px 20px; border-top: 1px solid var(--line); background: var(--surface); border-radius: 0 0 var(--r-md) var(--r-md); }
        .form-foot .btn { flex: 1; justify-content: center; }
        .hr { height: 1px; background: var(--line-soft); margin: 4px 0 18px; }
        .sec-t { font-size: 11.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); font-weight: 700; margin: 2px 0 13px; }
      ` }} />
    </div>
  );
}
