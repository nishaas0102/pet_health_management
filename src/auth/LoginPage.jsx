import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import PetAuthLayout from './PetAuthLayout';
import { useAuth } from './AuthProvider';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PetAuthLayout title="Welcome back 🐶" subtitle="Log in to check on your pets">
      <form className="pa-form" onSubmit={submit}>
        {error && <div className="pa-error">⚠️ {error}</div>}

        <label>
          Email
          <span className="pa-input">
            <i aria-hidden="true">✉️</i>
            <input type="email" placeholder="you@example.com" value={email}
              onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </span>
        </label>

        <label>
          Password
          <span className="pa-input pa-input-password">
            <i aria-hidden="true">🔒</i>
            <input type={showPassword ? 'text' : 'password'} placeholder="Your password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password" required />
            <button type="button" className="pa-toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((v) => !v)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>
        </label>

        <button className="pa-submit" type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in 🐾'}
        </button>
      </form>

      <p className="pa-switch">New to PetParadise? <Link to="/signup">Create an account</Link></p>
    </PetAuthLayout>
  );
}