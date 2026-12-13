'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { buildUtm } = require('../utm.js');

const source = { source: 'telegram' };
test('preserves query and fragment', () => {
  assert.equal(buildUtm('https://example.com/coffee?lang=fa#menu', source),
    'https://example.com/coffee?lang=fa&utm_source=telegram#menu');
});
test('replaces existing duplicate UTM values', () => {
  const u = new URL(buildUtm('https://example.com/?utm_source=old&utm_source=older', source));
  assert.deepEqual(u.searchParams.getAll('utm_source'), ['telegram']);
});
test('preserves blank optional fields and repeated unrelated keys', () => {
  const u = new URL(buildUtm('https://example.com/?utm_medium=email&x=1&x=2', {...source, medium: ' '}));
  assert.equal(u.searchParams.get('utm_medium'), 'email');
  assert.deepEqual(u.searchParams.getAll('x'), ['1', '2']);
});
test('encodes Persian and reserved characters as one value', () => {
  const u = new URL(buildUtm('https://example.com', {...source, campaign: 'نوروز & #1'}));
  assert.equal(u.searchParams.get('utm_campaign'), 'نوروز & #1');
  assert.equal(u.hash, '');
});
test('rejects missing and invalid source', () => {
  for (const value of ['', '  ', 'x'.repeat(151), 'a\tb']) {
    assert.throws(() => buildUtm('https://example.com', { source: value }), /source/);
  }
});
test('rejects non-web, broken, and relative destinations', () => {
  for (const input of ['file:///tmp/a', 'mailto:test@example.com', '//example.com', '/local',
    'https:example.com', 'https:///example.com', 'https://', 'https://a b.example', 'http://[x]']) {
    assert.throws(() => buildUtm(input, source), /destination/);
  }
});
test('rejects embedded credentials and ambiguous host delimiters', () => {
  for (const input of ['https://user:pass@example.com', 'https://@example.com',
    'https://example.com\\x', 'https://exa\tmple.com', 'https://exam\u202eple.com']) {
    assert.throws(() => buildUtm(input, source), /destination/);
  }
});
test('allows HTTP and trims outer whitespace', () => {
  assert.equal(buildUtm('  http://example.com  ', source), 'http://example.com/?utm_source=telegram');
});
test('ignores arbitrary keys', () => {
  const u = new URL(buildUtm('https://example.com', {...source, custom: 'x'}));
  assert.equal(u.searchParams.has('utm_custom'), false);
});
