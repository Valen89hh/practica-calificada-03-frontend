const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const BASE = `${API_URL}/api/products`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function handle(res) {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = json.error || 'Error en la petición';
    const details = json.details ? ` (${json.details.join(', ')})` : '';
    throw new Error(message + details);
  }
  return json;
}

async function getWithRetry(url, retries = 3, backoff = 1200) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
      if (res.ok) return res;
      if (res.status >= 500 && attempt < retries) {
        await sleep(backoff * (attempt + 1));
        continue;
      }
      return res;
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await sleep(backoff * (attempt + 1));
        continue;
      }
    }
  }
  throw lastError || new Error('No se pudo contactar al servidor');
}

export async function getProducts() {
  const res = await getWithRetry(BASE);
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
