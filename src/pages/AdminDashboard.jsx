import { useAuth } from '../auth/AuthProvider';
import { Navigate } from 'react-router-dom';
import { todayISO } from '../utils/helpers';
import { useState } from 'react';

const BASE_STORAGE_KEY = 'pethealth-data-v1';
const ACCOUNTS_KEY = 'pethealth-local-accounts';

export default function AdminDashboard() {
  const { user } = useAuth();
  if (user?.role !== 'Admin') return <Navigate to="/" replace />;

  const [accounts, setAccounts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
    } catch {
      return [];
    }
  });

  const accountRows = accounts.map((account) => {
    let petData = null;
    try {
      petData = JSON.parse(localStorage.getItem(`${BASE_STORAGE_KEY}:${account.id}`));
    } catch {
      petData = null;
    }

    return {
      ...account,
      pets: petData?.pets || [],
      records: petData?.records || [],
      medicines: petData?.medicines || [],
      reminders: petData?.reminders || [],
    };
  });

  const totals = accountRows.reduce(
    (total, account) => ({
      accounts: total.accounts + 1,
      pets: total.pets + account.pets.length,
      records: total.records + account.records.length,
      medicines: total.medicines + account.medicines.length,
      reminders: total.reminders + account.reminders.length,
    }),
    { accounts: 0, pets: 0, records: 0, medicines: 0, reminders: 0 },
  );

  const removeUser = (account) => {
    if (account.email === 'nishaa@gmail.com') return;
    if (!window.confirm(`Remove ${account.name}'s account and all of their pet data?`)) return;

    const remainingAccounts = accounts.filter((item) => item.id !== account.id);
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(remainingAccounts));
    localStorage.removeItem(`${BASE_STORAGE_KEY}:${account.id}`);
    setAccounts(remainingAccounts);
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">ADMIN CONTROL</span>
          <h1>Admin Dashboard 👑</h1>
        </div>
        <span className="tag tag-purple">Date: {todayISO()}</span>
      </div>

      <div className="panel-grid">
        <section className="panel admin-stat"><b>{totals.accounts}</b><span>Accounts</span></section>
        <section className="panel admin-stat"><b>{totals.pets}</b><span>Pets</span></section>
        <section className="panel admin-stat"><b>{totals.records}</b><span>Health records</span></section>
        <section className="panel admin-stat"><b>{totals.medicines}</b><span>Medicines</span></section>
        <section className="panel admin-stat"><b>{totals.reminders}</b><span>Reminders</span></section>
      </div>

      <section className="panel table-wrap">
        <h2>Registered users</h2>
        {accountRows.length === 0 ? (
          <p className="muted">No accounts have registered yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Channel</th>
                <th>Role</th>
                <th>Pets</th>
                <th>Records</th>
                <th>Medicines</th>
                <th>Reminders</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {accountRows.map((account) => (
                <tr key={account.id}>
                  <td>{account.name}</td>
                  <td>{account.email}</td>
                  <td>{account.mobileNumber || '—'}</td>
                  <td>{account.notificationChannel || '—'}</td>
                  <td>{account.email === 'nishaa@gmail.com' ? 'Admin' : 'User'}</td>
                  <td>{account.pets.length}</td>
                  <td>{account.records.length}</td>
                  <td>{account.medicines.length}</td>
                  <td>{account.reminders.length}</td>
                  <td>
                    {account.email === 'nishaa@gmail.com' ? (
                      <span className="tag tag-purple">Protected</span>
                    ) : (
                      <button
                        type="button"
                        className="danger-btn admin-remove-btn"
                        onClick={() => removeUser(account)}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
