import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const TOKEN_KEY = 'pethealth-auth-token';
const USER_KEY = 'pethealth-auth-user';
const LOCAL_ACCOUNTS_KEY = 'pethealth-local-accounts';
const ADMIN_EMAIL = 'nishaa@gmail.com';
const ADMIN_PASSWORD = 'Feb@2008';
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
    if (!values.mobileNumber.trim()) throw new Error('Mobile number is required');
    if (!/^[+]?[\d\s()-]{7,20}$/.test(values.mobileNumber.trim())) {
      throw new Error('Enter a valid mobile number');
    }
    if (values.password.length < 8) throw new Error('Password must be at least 8 characters');

    const user = {
      id: `local-${Date.now()}`,
      name: values.name.trim(),
      email,
      mobileNumber: values.mobileNumber.trim(),
      notificationChannel: values.notificationChannel,
      role: email === ADMIN_EMAIL ? 'Admin' : 'Pet Owner',
    };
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
    user: {
      id: account.id,
      name: account.name,
      email: account.email,
      mobileNumber: account.mobileNumber,
      notificationChannel: account.notificationChannel,
      role: account.email === ADMIN_EMAIL ? 'Admin' : 'Pet Owner',
    },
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

    setLoading(false);
  }, []);

  const authenticate = async (path, body) => {
    if (body.accountType === 'Admin') {
      if (
        body.email.trim().toLowerCase() !== ADMIN_EMAIL ||
        body.password !== ADMIN_PASSWORD
      ) {
        throw new Error('Invalid admin email or password');
      }

      const adminUser = {
        id: 'admin-nishaa',
        name: 'Nishaa',
        email: ADMIN_EMAIL,
        role: 'Admin',
        notificationChannel: 'WhatsApp',
      };
      localStorage.setItem(TOKEN_KEY, `admin-${Date.now()}`);
      localStorage.setItem(USER_KEY, JSON.stringify(adminUser));
      setUser(adminUser);
      return adminUser;
    }

    const data = await localAuthenticate(
      path.endsWith('/register') ? 'register' : 'login',
      body,
    );
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const login = (email, password, accountType = 'User') =>
    authenticate('/api/auth/login', { email, password, accountType });

  const register = (name, email, password, mobileNumber, notificationChannel) =>
    authenticate('/api/auth/register', {
      name,
      email,
      password,
      mobileNumber,
      notificationChannel,
    });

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