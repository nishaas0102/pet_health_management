import crypto from 'node:crypto';

/** String ids (UUIDs) keep the API identical to before: ids stay plain strings. */
export const idField = { type: String, default: () => crypto.randomUUID() };

/** Shape documents the way the frontend expects: `id` instead of `_id`, no internals. */
export const toJSON = {
  versionKey: false,
  transform(_doc, ret) {
    ret.id = ret._id;
    delete ret._id;
    delete ret.userId;
    delete ret.createdAt;
    delete ret.passwordHash;
    return ret;
  },
};

export const schemaOptions = {
  timestamps: { createdAt: true, updatedAt: false },
  toJSON,
};
