import { Link } from 'react-router-dom';

export default function AuthShell({ title, subtitle, children }) {
  return (
    <main className="auth-page">
      <section className="auth-card auth-card-featured">
        <aside className="auth-feature">
          <Link to="/" className="auth-logo">🐾 <span>PetParadise</span></Link>
          <div className="auth-feature-content">
            <span className="auth-feature-icon">🩺</span>
            <h2>Care for every little heartbeat.</h2>
            <p>Keep pets, vaccines, medicines, and appointments organized in one friendly place.</p>
          </div>
          <div className="auth-paws" aria-hidden="true">🐾 &nbsp; 🐾 &nbsp; 🐾</div>
        </aside>
        <div className="auth-form-side">
          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}