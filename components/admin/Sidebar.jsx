import Link from 'next/link';
import { IconList, IconCart, IconUsers, IconChart, IconGear, IconStore } from '@/components/icons';

export default function Sidebar({ productCount = 0 }) {
  return (
    <aside>
      <div className="side-brand">
        <span className="mark" />
        Palma
      </div>

      <div className="side-label">Gestión</div>
      <nav className="side">
        <a className="active" href="#">
          <IconList style={{ width: 18, height: 18 }} />
          Productos<span className="count">{productCount}</span>
        </a>
        <a href="#">
          <IconCart style={{ width: 18, height: 18 }} />
          Pedidos<span className="count">12</span>
        </a>
        <a href="#">
          <IconUsers style={{ width: 18, height: 18 }} />
          Clientes
        </a>
        <a href="#">
          <IconChart style={{ width: 18, height: 18 }} />
          Estadísticas
        </a>
      </nav>

      <div className="side-label">Configuración</div>
      <nav className="side">
        <a href="#">
          <IconGear style={{ width: 18, height: 18 }} />
          Ajustes
        </a>
      </nav>

      <div className="side-foot">
        <Link className="store-link" href="/">
          <IconStore style={{ width: 18, height: 18 }} />
          Ver la tienda
        </Link>
        <div className="side-user">
          <div className="avatar">RV</div>
          <div>
            <div className="nm">Rodrigo Vasquez</div>
            <div className="rl">Administrador</div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        aside { background: var(--surface); border-right: 1px solid var(--line); display: flex; flex-direction: column; padding: 22px 16px; position: sticky; top: 0; height: 100vh; }
        .side-brand { font-family: var(--font-serif), serif; font-size: 22px; letter-spacing: 0.02em; display: flex; align-items: center; gap: 9px; padding: 6px 10px 22px; }
        .side-brand .mark { width: 20px; height: 20px; border-radius: 50%; background: radial-gradient(circle at 32% 30%, var(--green) 0 46%, var(--green-deep) 60% 100%); }
        .side-label { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--faint); font-weight: 600; padding: 14px 12px 8px; }
        nav.side a { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: var(--r-sm); font-size: 14.5px; font-weight: 500; color: var(--ink-soft); margin-bottom: 2px; }
        nav.side a:hover { background: var(--surface-2); }
        nav.side a.active { background: var(--green-soft); color: var(--green-deep); font-weight: 600; }
        nav.side a .count { margin-left: auto; font-size: 12px; color: var(--muted); background: var(--surface-2); padding: 1px 8px; border-radius: 999px; }
        nav.side a.active .count { background: oklch(0.92 0.03 156); color: var(--green-deep); }
        .side-foot { margin-top: auto; border-top: 1px solid var(--line-soft); padding-top: 14px; }
        .side-user { display: flex; align-items: center; gap: 11px; padding: 8px 10px; border-radius: var(--r-sm); }
        .side-user:hover { background: var(--surface-2); }
        .avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--blue-soft); color: var(--blue); display: grid; place-items: center; font-size: 13px; font-weight: 700; }
        .side-user .nm { font-size: 13.5px; font-weight: 600; }
        .side-user .rl { font-size: 12px; color: var(--muted); }
        .store-link { display: flex; align-items: center; gap: 10px; padding: 9px 12px; font-size: 13.5px; color: var(--muted); border: 1px dashed var(--line); border-radius: var(--r-sm); margin-bottom: 10px; }
        .store-link:hover { color: var(--green-deep); border-color: var(--green-line); }
      ` }} />
    </aside>
  );
}
