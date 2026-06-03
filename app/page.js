'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/store/Header';
import Footer from '@/components/store/Footer';
import ProductCard from '@/components/store/ProductCard';
import { getProducts } from '@/lib/api';
import { IconArrow, IconBox, IconCheck, IconLeaf } from '@/components/icons';

const FILTERS = ['Todo', 'Novedades', 'Más vendidos', 'Oferta'];
const CATEGORIES = ['Cocina', 'Iluminación', 'Mobiliario', 'Textil', 'Papelería', 'Cerámica'];

// Imágenes reales (Unsplash) para las secciones editoriales del escaparate.
const IMG = {
  heroMain: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=900&q=80',
  heroDetail: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=500&q=80',
  editorial: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&w=900&q=80',
};

// Si una imagen externa falla, degradamos a una imagen siempre disponible (Picsum).
function imgFallback(seed) {
  return (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = `https://picsum.photos/seed/${seed}/800/1000`;
  };
}

const fill = { width: '100%', height: '100%', objectFit: 'cover' };

export default function Tienda() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todo');

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />

      {/* HERO */}
      <section style={{ padding: '70px 0 84px' }}>
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Nueva temporada · 2026</span>
            <h1 className="serif hero-title">
              Objetos honestos
              <br />
              para la vida <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>diaria</em>
            </h1>
            <p className="text-ink-soft" style={{ fontSize: '17.5px', maxWidth: 430, marginTop: 24, lineHeight: 1.6 }}>
              Una selección cuidada de piezas útiles y duraderas. Diseño sereno, materiales nobles y precios justos.
            </p>
            <div className="flex items-center" style={{ gap: 12, marginTop: 34 }}>
              <a href="#destacados" className="btn btn-primary">
                Explorar catálogo
                <IconArrow style={{ width: 17, height: 17 }} />
              </a>
              <a href="#" className="btn btn-ghost">
                Ver colecciones
              </a>
            </div>
            <div className="flex" style={{ gap: 34, marginTop: 46 }}>
              <Stat n="240+" l="Productos curados" />
              <Stat n="15k" l="Clientes felices" />
              <Stat n="4.9★" l="Valoración media" />
            </div>
          </div>

          <div className="hero-art">
            <div className="ph main">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.heroMain} alt="Composición editorial de objetos para el hogar" style={fill} onError={imgFallback('palma-hero')} />
            </div>
            <div className="ph float">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.heroDetail} alt="Detalle de producto" style={fill} onError={imgFallback('palma-detalle')} />
            </div>
            <span className="hero-tag">
              <span className="dot" />
              Hecho para durar
            </span>
          </div>
        </div>
      </section>

      {/* STRIP de categorías */}
      <div style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--surface)' }}>
        <div className="wrap strip-row">
          {CATEGORIES.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>

      {/* DESTACADOS — productos reales del backend */}
      <section style={{ padding: '80px 0' }} id="destacados">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Selección de la semana</span>
              <h2 className="serif" style={{ fontSize: 40, fontWeight: 300, letterSpacing: '-0.02em', marginTop: 6 }}>
                Productos destacados
              </h2>
            </div>
            <div className="flex" style={{ gap: 8 }}>
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`chip ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {loading && <p className="text-muted">Cargando productos…</p>}
          {error && (
            <div
              style={{ background: 'var(--amber-soft)', color: 'oklch(0.5 0.1 70)', borderRadius: 'var(--r-md)', padding: 16, border: '1px solid oklch(0.88 0.05 80)' }}
            >
              No se pudieron cargar los productos: {error}
              <br />
              <span style={{ fontSize: 13 }}>Verifica que el backend esté activo y NEXT_PUBLIC_API_URL sea correcto.</span>
            </div>
          )}
          {!loading && !error && products.length === 0 && (
            <p className="text-muted">Aún no hay productos. Agrégalos desde el panel de administración.</p>
          )}

          <div className="prod-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL */}
      <section style={{ background: 'var(--green-soft)' }}>
        <div className="wrap editorial-grid">
          <div className="ph" style={{ aspectRatio: '5/4', borderRadius: 'var(--r-lg)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.editorial} alt="Ambiente del taller Palma" style={fill} onError={imgFallback('palma-editorial')} />
          </div>
          <div style={{ padding: '78px 0' }}>
            <span className="eyebrow">Nuestra filosofía</span>
            <h2 className="serif" style={{ fontSize: 42, fontWeight: 300, lineHeight: 1.08, letterSpacing: '-0.02em', marginTop: 18 }}>
              Menos cosas,
              <br />
              pero mejores
            </h2>
            <p className="text-ink-soft" style={{ marginTop: 18, fontSize: '16.5px', maxWidth: 440 }}>
              Trabajamos con talleres pequeños que comparten nuestra obsesión por el detalle. Cada pieza se elige por su
              utilidad real y por cómo envejece con el tiempo.
            </p>
            <a href="#" className="btn btn-ghost" style={{ marginTop: 28 }}>
              Conoce la historia
            </a>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section style={{ padding: '80px 0' }}>
        <div className="wrap values-grid">
          <Value icon={<IconBox />} title="Envío cuidado" text="Embalaje reciclable y seguimiento en cada pedido, con entrega en 24–72 h." />
          <Value icon={<IconCheck />} title="Calidad garantizada" text="Dos años de garantía y soporte humano si algo no sale como esperabas." />
          <Value icon={<IconLeaf />} title="Origen responsable" text="Materiales trazables y producción ética en talleres de cercanía." />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="wrap">
          <div className="news">
            <div>
              <h2 className="serif" style={{ fontSize: 38, fontWeight: 300, letterSpacing: '-0.02em' }}>
                Únete a la lista
              </h2>
              <p style={{ color: 'oklch(0.78 0.01 150)', marginTop: 10, maxWidth: 380 }}>
                Recibe novedades, ediciones limitadas y un 10% en tu primera compra.
              </p>
            </div>
            <form className="news-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="tu@correo.com" />
              <button className="btn btn-primary">Suscribirme</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />

      <style dangerouslySetInnerHTML={{ __html: `
        .hero-grid { display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 56px; align-items: center; }
        .hero-title { font-weight: 300; font-size: clamp(46px, 5.2vw, 74px); line-height: 1.02; letter-spacing: -0.025em; margin-top: 20px; }
        .hero-art { position: relative; }
        .hero-art .ph.main { aspect-ratio: 4/5; border-radius: var(--r-lg); }
        .hero-art .ph.float { position: absolute; width: 168px; aspect-ratio: 1; border-radius: var(--r-md); bottom: -26px; left: -34px; box-shadow: var(--shadow-lg); border: 5px solid var(--surface); }
        .hero-tag { position: absolute; top: 22px; right: 22px; background: var(--surface); border-radius: 999px; padding: 8px 15px; font-size: 12.5px; font-weight: 600; box-shadow: var(--shadow-md); display: inline-flex; gap: 8px; align-items: center; }
        .hero-tag .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); }

        .strip-row { display: flex; justify-content: space-between; gap: 24px; padding: 22px 0; flex-wrap: wrap; }
        .strip-row span { font-family: var(--font-serif), serif; font-size: 22px; color: var(--ink-soft); display: inline-flex; align-items: center; gap: 14px; }
        .strip-row span::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--green); opacity: .6; }

        .sec-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; }
        .chip { font-size: 13px; font-weight: 600; padding: 8px 15px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink-soft); }
        .chip.active { background: var(--ink); color: #fff; border-color: var(--ink); }

        .prod-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 26px 24px; }

        .editorial-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }

        .values-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }

        .news { background: var(--ink); color: #fff; border-radius: var(--r-lg); padding: 62px 64px; display: grid; grid-template-columns: 1fr auto; gap: 40px; align-items: center; }
        .news-form { display: flex; gap: 10px; }
        .news-form input { background: oklch(0.3 0.012 155); border: 1px solid oklch(0.4 0.012 155); color: #fff; border-radius: 999px; padding: 14px 20px; font-size: 14px; width: 270px; font-family: inherit; }
        .news-form input::placeholder { color: oklch(0.7 0.01 150); }

        @media (max-width: 900px) {
          .hero-grid, .editorial-grid { grid-template-columns: 1fr; }
          .prod-grid { grid-template-columns: repeat(2, 1fr); }
          .values-grid { grid-template-columns: 1fr; }
          .news { grid-template-columns: 1fr; }
          .news-form input { width: 100%; }
        }
        @media (max-width: 520px) { .prod-grid { grid-template-columns: 1fr; } }
      ` }} />
    </>
  );
}

function Stat({ n, l }) {
  return (
    <div>
      <div className="serif" style={{ fontSize: 30, color: 'var(--ink)' }}>
        {n}
      </div>
      <div style={{ fontSize: '12.5px', color: 'var(--muted)', letterSpacing: '0.02em' }}>{l}</div>
    </div>
  );
}

function Value({ icon, title, text }) {
  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: 28, background: 'var(--surface)' }}>
      <div
        style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--green-soft)', display: 'grid', placeItems: 'center', color: 'var(--green-deep)', marginBottom: 16 }}
      >
        {icon}
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 600 }}>{title}</h3>
      <p className="text-muted" style={{ fontSize: '14.5px', marginTop: 7 }}>
        {text}
      </p>
    </div>
  );
}
