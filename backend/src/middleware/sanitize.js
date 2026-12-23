const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function cleanValue(value) {
  if (typeof value === 'string') {
    return value.replace(/\0/g, '').trim();
  }
  if (Array.isArray(value)) {
    return value.map(cleanValue);
  }
  if (value && typeof value === 'object') {
    const cleaned = {};
    for (const [key, val] of Object.entries(value)) {
      if (BLOCKED_KEYS.has(key) || key.startsWith('$') || key.includes('.')) {
        continue;
      }
      cleaned[key] = cleanValue(val);
    }
    return cleaned;
  }
  return value;
}

export function sanitizeRequest(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = cleanValue(req.body);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = cleanValue(req.params);
  }
  if (req.query && typeof req.query === 'object') {
    for (const key of Object.keys(req.query)) {
      if (BLOCKED_KEYS.has(key) || key.startsWith('$') || key.includes('.')) {
        delete req.query[key];
      } else {
        req.query[key] = cleanValue(req.query[key]);
      }
    }
  }
  next();
}
