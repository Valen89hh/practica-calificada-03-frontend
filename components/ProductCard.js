'use client';

export default function ProductCard({ product, onEdit, onDelete }) {
  const price = Number(product.price).toLocaleString('es-PE', {
    style: 'currency',
    currency: 'PEN',
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image_url || 'https://picsum.photos/400/300'}
        alt={product.name}
        className="w-full h-44 object-cover bg-slate-100"
      />
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-slate-800">{product.name}</h3>
          <span className="text-indigo-600 font-bold whitespace-nowrap">{price}</span>
        </div>
        <p className="text-sm text-slate-500 mt-1 flex-1">
          {product.description || 'Sin descripción'}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${
              product.stock > 0
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {product.stock > 0 ? `Stock: ${product.stock}` : 'Agotado'}
          </span>
          <span className="text-xs text-slate-400">#{product.id}</span>
        </div>
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium py-2 rounded-md transition"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(product)}
            className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium py-2 rounded-md transition"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
