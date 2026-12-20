import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PetAuthLayout from './PetAuthLayout';
import { useAuth } from './AuthProvider';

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
  const [mobileNumber, setMobileNumber] = useState('');
  const [notificationChannel, setNotificationChannel] = useState('WhatsApp');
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
      await register(name, email, password, mobileNumber, notificationChannel);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PetAuthLayout title="Create your account 🐾" subtitle="Start keeping your pets healthy and happy">
      <form className="pa-form" onSubmit={submit}>
        {error && <div className="pa-error">⚠️ {error}</div>}

        <label>
          Full name
          <span className="pa-input">
            <i aria-hidden="true">👤</i>
            <input placeholder="e.g. Priya Kumar" value={name}
              onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          </span>
        </label>

        <label>
          Email
          <span className="pa-input">
            <i aria-hidden="true">✉️</i>
            <input type="email" placeholder="you@example.com" value={email}
              onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </span>
        </label>

        <label>
          Mobile number
          <span className="pa-input">
            <i aria-hidden="true">📱</i>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              autoComplete="tel"
              required
            />
          </span>
        </label>

        <fieldset className="pa-notification">
          <legend>Reminder preference</legend>
          <div className="pa-channel-options">
            {['WhatsApp', 'Email', 'SMS'].map((channel) => (
              <label key={channel}>
                <input
                  type="radio"
                  name="notification-channel"
                  value={channel}
                  checked={notificationChannel === channel}
                  onChange={(e) => setNotificationChannel(e.target.value)}
                />
                <span>{channel === 'WhatsApp' ? '💬 WhatsApp' : channel === 'Email' ? '✉️ Email' : '📩 SMS'}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label>
          Password
          <span className="pa-input pa-input-password">
            <i aria-hidden="true">🔒</i>
            <input type={showPassword ? 'text' : 'password'} placeholder="At least 8 characters"
              minLength={8} value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password" required />
            <button type="button" className="pa-toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((v) => !v)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>

          <span className="pa-strength" aria-live="polite">
            <span className="pa-bars">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={n <= strength ? `pa-bar pa-on pa-s${strength}` : 'pa-bar'} />
              ))}
            </span>
            <small>{password ? STRENGTH_LABELS[strength] : 'Use at least 8 characters'}</small>
          </span>
        </label>

        <button className="pa-submit" type="submit" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Sign up 🐾'}
        </button>
        <p className="pa-terms">By signing up you agree to take excellent care of your pets.</p>
      </form>

      <p className="pa-switch">Already have an account? <Link to="/login">Log in</Link></p>
    </PetAuthLayout>
  );
}