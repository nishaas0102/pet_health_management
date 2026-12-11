import { badRequest } from './httpError.js';

export const isBlank = (v) => v === undefined || v === null || v === '';

export function requireFields(body, fields) {
  for (const field of fields) {
    if (isBlank(body?.[field])) throw badRequest(`${field} is required`);
  }
}

/** Copy only the whitelisted fields that are present on the body. */
export function pick(body, fields) {
  return Object.fromEntries(
    fields.filter((f) => body?.[f] !== undefined).map((f) => [f, body[f]]),
  );
}

export function nonNegativeNumber(value, label) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) throw badRequest(`${label} must be zero or greater`);
  return n;
}
