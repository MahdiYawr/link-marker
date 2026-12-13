'use strict';

const fields = Object.freeze(['source', 'medium', 'campaign', 'content', 'term']);
const controls = /[\u0000-\u0020\u007f-\u009f\u202a-\u202e\u2066-\u2069]/u;
const hidden = /[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/u;

function buildUtm(destination, values) {
  const raw = String(destination).trim();
  if (!/^https?:\/\/[^/\\?#]/iu.test(raw) || controls.test(raw) ||
      raw.includes('\\') || /^https?:\/\/[^/?#]*@/iu.test(raw) || raw.length > 4000) {
    throw Error('destination');
  }
  let url;
  try { url = new URL(raw); } catch { throw Error('destination'); }
  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname ||
      url.username || url.password) throw Error('destination');

  for (const field of fields) {
    const value = String(values[field] ?? '').trim();
    if ((field === 'source' && !value) || hidden.test(value) || value.length > 150) {
      throw Error(field);
    }
    if (value) url.searchParams.set('utm_' + field, value);
  }
  return url.href;
}

if (typeof module === 'object' && module.exports) module.exports = { buildUtm, fields };
