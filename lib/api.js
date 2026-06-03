// Cliente sencillo para consumir la API de productos del backend Express.
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const BASE = `${API_URL}/api/products`;

async function handle(res) {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = json.error || 'Error en la petición';
    const details = json.details ? ` (${json.details.join(', ')})` : '';
    throw new Error(message + details);
  }
  return json;
}

export async function getProducts() {
  const res = await fetch(BASE, { cache: 'no-store' });
  const json = await handle(res);
  return json.data;
}

export async function createProduct(payload) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await handle(res);
  return json.data;
}

export async function updateProduct(id, payload) {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await handle(res);
  return json.data;
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });
  return handle(res);
}
