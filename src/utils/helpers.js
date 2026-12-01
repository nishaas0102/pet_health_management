/* ---------- dates ---------- */

export const toISO = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const todayISO = () => toISO(new Date());

export const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toISO(d);
};

const parse = (iso) => new Date(`${iso}T00:00:00`);

export const daysUntil = (iso) => {
  if (!iso) return Infinity;
  return Math.round((parse(iso) - parse(todayISO())) / 86400000);
};

export const shortDate = (iso) =>
  iso ? parse(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—';

export const longDate = (iso) =>
  iso
    ? parse(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—';

export const dueLabel = (iso) => {
  const d = daysUntil(iso);
  if (d === 0) return 'Today';
  if (d === 1) return 'Tomorrow';
  if (d < 0) return 'Overdue';
  return shortDate(iso);
};

export const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

/* ---------- pets ---------- */

export const SPECIES = ['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'];

export const speciesEmoji = (s) =>
  ({ Dog: '🐶', Cat: '🐱', Rabbit: '🐰', Bird: '🐦' }[s] || '🐾');

export const DEFAULT_IMAGES = {
  Dog: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85',
  Cat: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85',
  Rabbit: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=85',
};

export const getPetStatus = (pet) => (daysUntil(pet.nextCheckup) <= 7 ? 'Checkup Due' : 'Healthy');

export const formatAge = (a) => `${a} ${Number(a) === 1 ? 'year' : 'years'}`;

/* ---------- reminders ---------- */

export const REMINDER_ICONS = {
  vaccination: '💉',
  checkup: '🩺',
  medicine: '💊',
  grooming: '✂️',
  other: '🔔',
};

export const THEMES = ['green', 'purple', 'orange'];