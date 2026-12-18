import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const TOKEN_KEY = 'pethealth-auth-token';
const USER_KEY = 'pethealth-auth-user';
const LOCAL_ACCOUNTS_KEY = 'pethealth-local-accounts';
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function api(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The server is taking too long to respond');
    throw new Error('Cannot reach the PetHealth server');
  } finally {
    window.clearTimeout(timeout);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Account service is not configured');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}

const loadLocalAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_ACCOUNTS_KEY)) || [];
  } catch {
    return [];
  }
};

const hashPassword = async (password) => {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
};

async function localAuthenticate(mode, values) {
  const accounts = loadLocalAccounts();
  const email = values.email.trim().toLowerCase();

  if (mode === 'register') {
    if (accounts.some((account) => account.email === email)) {
      throw new Error('An account with this email already exists');
    }
    if (!values.name.trim()) throw new Error('Name is required');
    if (values.password.length < 8) throw new Error('Password must be at least 8 characters');

    const user = { id: `local-${Date.now()}`, name: values.name.trim(), email, role: 'Pet Owner' };
    accounts.push({ ...user, passwordHash: await hashPassword(values.password) });
    localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
    return { token: `local-${Date.now()}`, user };
  }

  const account = accounts.find((item) => item.email === email);
  const passwordHash = await hashPassword(values.password);
  if (!account || account.passwordHash !== passwordHash) {
    throw new Error('Invalid email or password');
  }
  return {
    token: `local-${Date.now()}`,
    user: { id: account.id, name: account.name, email: account.email, role: account.role },
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    if (token.startsWith('local-')) {
      setLoading(false);
      return;
    }

    api('/api/auth/me')
      .then(({ user: currentUser }) => {
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        setUser(currentUser);
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (path, body) => {
    const data = API_URL
      ? await api(path, { method: 'POST', body: JSON.stringify(body) })
      : await localAuthenticate(path.endsWith('/register') ? 'register' : 'login', body);
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const login = (email, password) =>
    authenticate('/api/auth/login', { email, password });

  const register = (name, email, password) =>
    authenticate('/api/auth/register', { name, email, password });

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
};
