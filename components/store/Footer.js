import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-line" style={{ padding: '60px 0 40px', marginTop: 30 }}>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="brand" style={{ fontSize: 22 }}>
              <span className="mark" />
              Palma
            </span>
            <p className="text-muted" style={{ fontSize: '14.5px', marginTop: 16, maxWidth: 260 }}>
              Objetos honestos para la vida diaria. Diseñados para durar, pensados para usarse.
            </p>
          </div>

          <FootCol title="Tienda" links={['Novedades', 'Catálogo', 'Colecciones', 'Ofertas']} />
          <FootCol title="Ayuda" links={['Envíos', 'Devoluciones', 'Contacto', 'FAQ']} />
          <div className="foot-col">
            <h4>Empresa</h4>
            <a href="#">Sobre Palma</a>
            <a href="#">Sostenibilidad</a>
            <Link href="/admin">Panel admin</Link>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 Palma. Todos los derechos reservados.</span>
          <span>Privacidad · Términos · Cookies</span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .foot-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; }
        .foot-col h4 { font-size: 12.5px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
        .foot-col a { display: block; font-size: 14.5px; color: var(--ink-soft); padding: 5px 0; }
        .foot-col a:hover { color: var(--green-deep); }
        .foot-bottom { display: flex; justify-content: space-between; margin-top: 50px; padding-top: 24px; border-top: 1px solid var(--line-soft); font-size: 13px; color: var(--muted); }
        @media (max-width: 760px) { .foot-grid { grid-template-columns: 1fr 1fr; } }
      ` }} />
    </footer>
  );
}

function FootCol({ title, links }) {
  return (
    <div className="foot-col">
      <h4>{title}</h4>
      {links.map((l) => (
        <a key={l} href="#">
          {l}
        </a>
      ))}
    </div>
  );
}
