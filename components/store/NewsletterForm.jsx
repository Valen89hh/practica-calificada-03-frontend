'use client';

export default function NewsletterForm() {
  return (
    <form className="news-form" onSubmit={(e) => e.preventDefault()}>
      <input type="email" placeholder="tu@correo.com" />
      <button className="btn btn-primary">Suscribirme</button>
    </form>
  );
}
