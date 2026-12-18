import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from './AuthShell';
import { useAuth } from './AuthProvider';

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0 - 4
}

const STRENGTH_LABELS = ['Too short', 'Weak', 'Okay', 'Good', 'Strong'];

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
    <AuthShell title="Create your account 🐾" subtitle="Start keeping your pets healthy and happy">
      <form className="auth-form" onSubmit={submit}>
        {error && <div className="auth-error">⚠️ {error}</div>}

        <label>
          Full name
          <span className="input-wrap">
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
          <span className="input-wrap">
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
          <span className="input-wrap password-field">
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
              className="password-toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>

          <span className="strength" aria-live="polite">
            <span className="strength-bars">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={n <= strength ? `bar on s${strength}` : 'bar'} />
              ))}
            </span>
            <small className="password-hint">
              {password ? STRENGTH_LABELS[strength] : 'Use at least 8 characters'}
            </small>
          </span>
        </label>

        <button className="primary-btn auth-submit" type="submit" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Sign up 🐾'}
        </button>

        <p className="auth-terms">By signing up you agree to take excellent care of your pets.</p>
      </form>

      <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
    </AuthShell>
  );
}