import Link from 'next/link';
import { IconSearch, IconUser, IconCart } from '@/components/icons';

export default function Header() {
  return (
    <>
      <div
        className="text-center"
        style={{
          background: 'var(--ink)',
          color: 'oklch(0.92 0.01 150)',
          fontSize: '12.5px',
          letterSpacing: '0.04em',
          padding: '9px 16px',
        }}
      >
        Envío gratis en pedidos sobre <b style={{ color: '#fff', fontWeight: 600 }}>$1.500</b> · Devoluciones sin
        costo durante 30 días
      </div>

      <header
        className="sticky top-0 z-50 border-b border-line-soft"
        style={{ background: 'oklch(0.992 0.004 120 / 0.86)', backdropFilter: 'saturate(1.4) blur(10px)' }}
      >
        <div className="wrap grid items-center" style={{ gridTemplateColumns: '1fr auto 1fr', height: 72 }}>
          <Link className="brand" href="/">
            <span className="mark" />
            Palma
          </Link>

          <nav className="hidden md:flex justify-self-center" style={{ gap: 30 }}>
            {['Inicio', 'Catálogo', 'Colecciones', 'Nosotros'].map((item) => (
              <a key={item} href="#" className="menu-link">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-self-end" style={{ gap: 8 }}>
            <Link
              href="/admin"
              className="text-muted hover:text-green-deep border border-dashed border-line hover:border-green-line whitespace-nowrap"
              style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.04em', padding: '6px 11px', borderRadius: 999 }}
            >
              Admin ↗
            </Link>
            <button className="icon-btn" aria-label="Buscar"><IconSearch style={{ width: 19, height: 19 }} /></button>
            <button className="icon-btn" aria-label="Cuenta"><IconUser style={{ width: 19, height: 19 }} /></button>
            <span className="cart-pill">
              <IconCart style={{ width: 19, height: 19 }} />
              <span className="count">3</span>
            </span>
          </div>
        </div>
      </header>

      <style dangerouslySetInnerHTML={{ __html: `
        .menu-link { font-size: 14.5px; font-weight: 500; color: var(--ink-soft); position: relative; padding: 4px 0; }
        .menu-link::after { content: ""; position: absolute; left: 0; right: 100%; bottom: -2px; height: 1.5px; background: var(--green); transition: right .22s ease; }
        .menu-link:hover { color: var(--ink); }
        .menu-link:hover::after { right: 0; }
        .icon-btn { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: transparent; border: 1px solid transparent; color: var(--ink-soft); transition: background .15s, border-color .15s; }
        .icon-btn:hover { background: var(--surface); border-color: var(--line); }
        .cart-pill { display: inline-flex; align-items: center; gap: 7px; border: 1px solid var(--line); border-radius: 999px; padding: 7px 8px 7px 14px; font-size: 13.5px; font-weight: 600; background: var(--surface); }
        .cart-pill .count { background: var(--green); color: #fff; font-size: 12px; min-width: 20px; height: 20px; border-radius: 999px; display: grid; place-items: center; padding: 0 5px; }
      ` }} />
    </>
  );
}
