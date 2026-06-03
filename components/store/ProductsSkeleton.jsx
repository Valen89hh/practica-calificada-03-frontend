// Esqueleto que se muestra mientras el servidor transmite los productos (fallback de <Suspense>).
export default function ProductsSkeleton() {
  return (
    <div className="prod-grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="sk sk-thumb" />
          <div className="sk sk-line" style={{ width: '40%' }} />
          <div className="sk sk-line" style={{ width: '75%' }} />
          <div className="sk sk-line" style={{ width: '30%' }} />
        </div>
      ))}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .skeleton-card { display: flex; flex-direction: column; gap: 9px; }
        .sk { background: var(--surface-2); border-radius: 6px; position: relative; overflow: hidden; }
        .sk-thumb { aspect-ratio: 1; border-radius: var(--r-md); margin-bottom: 5px; }
        .sk-line { height: 13px; }
        .sk::after { content: ""; position: absolute; inset: 0; transform: translateX(-100%); background: linear-gradient(90deg, transparent, oklch(1 0 0 / 0.45), transparent); animation: sk-shimmer 1.3s infinite; }
        @keyframes sk-shimmer { 100% { transform: translateX(100%); } }
      `,
        }}
      />
    </div>
  );
}
