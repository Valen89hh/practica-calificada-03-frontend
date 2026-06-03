import ProductCard from './ProductCard';
import { getProducts } from '@/lib/api';

// Server Component asíncrono: obtiene los productos EN EL SERVIDOR.
// Al ir envuelto en <Suspense> en la página, su contenido se transmite (streaming)
// cuando la consulta termina, sin bloquear el render del resto de la página.
export default async function ProductsSection() {
  let products = [];
  let error = '';

  try {
    products = await getProducts();
  } catch (err) {
    error = err.message;
  }

  if (error) {
    return (
      <div
        style={{
          background: 'var(--amber-soft)',
          color: 'oklch(0.5 0.1 70)',
          borderRadius: 'var(--r-md)',
          padding: 16,
          border: '1px solid oklch(0.88 0.05 80)',
        }}
      >
        No se pudieron cargar los productos: {error}
        <br />
        <span style={{ fontSize: 13 }}>Verifica que el backend esté activo y NEXT_PUBLIC_API_URL sea correcto.</span>
      </div>
    );
  }

  if (products.length === 0) {
    return <p className="text-muted">Aún no hay productos. Agrégalos desde el panel de administración.</p>;
  }

  return (
    <div className="prod-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
