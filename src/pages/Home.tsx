import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">Classic Cuts Barber</p>
      <h1>Book appointments and pay deposits online.</h1>
      <p className="lede">
        Built with Vite, Cloudflare Workers, Supabase, and Stripe. Configure secrets in
        <code>.env.local</code> then deploy via GitHub Actions.
      </p>
      <div className="actions">
        <Link className="btn primary" to="/catalog">Book a service</Link>
        <Link className="btn ghost" to="/login">Sign in</Link>
      </div>
    </section>
  );
}
