import './globals.css';

export const metadata = {
  title: 'Ecommerce | Práctica Calificada N°03',
  description: 'Gestión de productos con Express, PostgreSQL y Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
