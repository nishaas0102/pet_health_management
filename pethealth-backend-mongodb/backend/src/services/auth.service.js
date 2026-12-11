import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/index.js';
import { HttpError, badRequest } from '../utils/httpError.js';
import { requireFields } from '../utils/validate.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

export const publicUser = (u) => ({ id: String(u._id ?? u.id), name: u.name, email: u.email, role: u.role });

const signToken = (user) =>
  jwt.sign({ sub: String(user._id) }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export async function register(body) {
  requireFields(body, ['name', 'email', 'password']);
  const name = String(body.name).trim();
  const email = String(body.email).trim().toLowerCase();
  const password = String(body.password);

  if (!name) throw badRequest('Name is required');
  if (!EMAIL_RE.test(email)) throw badRequest('Enter a valid email address');
  if (password.length < 8) throw badRequest('Password must be at least 8 characters');
  if (password.length > 72) throw badRequest('Password must be at most 72 characters');

  if (await User.exists({ email })) {
    throw new HttpError(409, 'An account with this email already exists');
  }

  let user;
  try {
    user = await User.create({
      name,
      email,
      role: 'Pet Owner',
      passwordHash: await bcrypt.hash(password, 10),
    });
  } catch (error) {
    // Two signups with the same email at the same moment: the unique index catches it
    if (error.code === 11000) throw new HttpError(409, 'An account with this email already exists');
    throw error;
  }

  return { token: signToken(user), user: publicUser(user) };
}

export async function login(body) {
  requireFields(body, ['email', 'password']);
  const email = String(body.email).trim().toLowerCase();
  const user = await User.findOne({ email });

  // Always run bcrypt so response time doesn't reveal whether the email exists
  const ok = await bcrypt.compare(String(body.password), user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) throw new HttpError(401, 'Invalid email or password');

  return { token: signToken(user), user: publicUser(user) };
}
