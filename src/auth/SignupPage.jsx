import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import './signup.css';

const STRENGTH_LABELS = ['Too short', 'Weak', 'Okay', 'Good', 'Strong'];

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export default function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = password ? getStrength(password) : 0;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="su-page">
      <div className="su-orb su-orb-green" aria-hidden="true" />
      <div className="su-orb su-orb-pink" aria-hidden="true" />
      <div className="su-orb su-orb-purple" aria-hidden="true" />

      <section className="su-card">
        {/* ---------- left: brand side ---------- */}
        <aside className="su-feature">
          <Link to="/" className="su-logo">🐾 <span>PetHealth</span></Link>

          <div className="su-feature-body">
            <span className="su-badge">✨ Smart care for your pets</span>
            <h2>Care for every <em>little heartbeat.</em></h2>
            <p>Keep pets, vaccines, medicines and appointments organized in one friendly place.</p>

            <div className="su-pets" aria-hidden="true">
              <div className="su-pet su-pet-1">
                <span className="su-avatar">🐶</span>
                <div><strong>Buddy</strong><small>Vaccine due in 3 days</small></div>
              </div>
              <div className="su-pet su-pet-2">
                <span className="su-avatar">🐱</span>
                <div><strong>Luna</strong><small>Health score 96%</small></div>
              </div>
              <div className="su-pet su-pet-3">
                <span className="su-avatar">🐰</span>
                <div><strong>Coco</strong><small>Checkup completed ✓</small></div>
              </div>
            </div>
          </div>

          <div className="su-stats">
            <div><b>10k+</b><span>Happy pets</span></div>
            <div><b>50k+</b><span>Reminders sent</span></div>
            <div><b>100%</b><span>Free to start</span></div>
          </div>
        </aside>

        {/* ---------- right: form side ---------- */}
        <div className="su-form-side">
          <h1>Create your account 🐾</h1>
          <p className="su-subtitle">Start keeping your pets healthy and happy</p>

          <form className="su-form" onSubmit={submit}>
            {error && <div className="su-error">⚠️ {error}</div>}

            <label>
              Full name
              <span className="su-input">
                <i aria-hidden="true">👤</i>
                <input
                  placeholder="e.g. Priya Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </span>
            </label>

            <label>
              Email
              <span className="su-input">
                <i aria-hidden="true">✉️</i>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </span>
            </label>

            <label>
              Password
              <span className="su-input su-input-password">
                <i aria-hidden="true">🔒</i>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 8 characters"
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="su-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>

              <span className="su-strength" aria-live="polite">
                <span className="su-bars">
                  {[1, 2, 3, 4].map((n) => (
                    <span key={n} className={n <= strength ? `su-bar su-on su-s${strength}` : 'su-bar'} />
                  ))}
                </span>
                <small>{password ? STRENGTH_LABELS[strength] : 'Use at least 8 characters'}</small>
              </span>
            </label>

            <button className="su-submit" type="submit" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Sign up 🐾'}
            </button>

            <p className="su-terms">By signing up you agree to take excellent care of your pets.</p>
          </form>

          <p className="su-switch">Already have an account? <Link to="/login">Log in</Link></p>
        </div>
      </section>
    </main>
  );
}