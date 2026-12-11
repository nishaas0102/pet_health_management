export function notFoundHandler(_req, res) {
  res.status(404).json({ error: 'Endpoint not found' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  // Malformed JSON body
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }
  // Mongoose: schema validation failed / duplicate unique value
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(error.errors)[0]?.message || 'Invalid data' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'Duplicate value' });
  }
  const status = error.status || 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? 'Internal server error' : error.message });
}
