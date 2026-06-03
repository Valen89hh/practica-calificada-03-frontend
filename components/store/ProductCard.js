import { IconHeart, IconPlus } from '@/components/icons';
import { formatPrice } from '@/lib/format';

export default function ProductCard({ product }) {
  const outOfStock = Number(product.stock) <= 0;

  return (
    <article className="card group flex flex-col">
      <div className="thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image_url || 'https://picsum.photos/400'}
          alt={product.name}
          className="w-full h-full object-cover"
          style={{ borderRadius: 'var(--r-md)' }}
        />
        {outOfStock && <span className="tag-corner sale">Agotado</span>}
        <div className="fav">
          <IconHeart style={{ width: 17, height: 17 }} />
        </div>
      </div>

      <div className="cat">{outOfStock ? 'Sin stock' : 'Disponible'}</div>
      <div className="name">{product.name}</div>
      <div className="card-row">
        <div className="price">{formatPrice(product.price)}</div>
        <button className="add" aria-label="Añadir">
          <IconPlus style={{ width: 17, height: 17 }} />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .card .thumb { aspect-ratio: 1; border-radius: var(--r-md); margin-bottom: 14px; position: relative; transition: transform .25s ease; background: var(--surface-2); }
        .card:hover .thumb { transform: translateY(-4px); }
        .card .fav { position: absolute; top: 12px; right: 12px; width: 34px; height: 34px; background: oklch(1 0 0 / 0.85); border-radius: 50%; display: grid; place-items: center; color: var(--muted); opacity: 0; transition: opacity .2s; backdrop-filter: blur(4px); }
        .card:hover .fav { opacity: 1; }
        .card .cat { font-size: 12px; color: var(--muted); letter-spacing: 0.04em; text-transform: uppercase; font-weight: 600; }
        .card .name { font-size: 16px; font-weight: 500; margin: 3px 0 0; }
        .card .card-row { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
        .card .price { font-size: 16px; font-weight: 600; }
        .card .add { width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); display: grid; place-items: center; color: var(--ink); transition: background .15s, color .15s, border-color .15s; }
        .card .add:hover { background: var(--green); color: #fff; border-color: var(--green); }
        .tag-corner { position: absolute; top: 12px; left: 12px; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; background: var(--surface); padding: 5px 9px; border-radius: 999px; color: var(--green-deep); }
        .tag-corner.sale { color: oklch(0.55 0.14 25); }
      ` }} />
    </article>
  );
}
