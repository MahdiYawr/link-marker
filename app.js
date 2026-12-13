'use strict';

const by = (id) => document.getElementById(id);
const form = by('builder');
const destination = by('destination');
const output = by('output');
const copy = by('copy');
const status = by('status');
const error = by('error');

function clear() {
  error.hidden = true;
  error.textContent = '';
  status.textContent = '';
  output.value = '';
  copy.disabled = true;
  for (const element of form.querySelectorAll('[aria-invalid]')) {
    element.removeAttribute('aria-invalid');
    element.removeAttribute('aria-describedby');
  }
}

function build() {
  clear();
  try {
    const values = Object.fromEntries(fields.map((field) => [field, by(field).value]));
    output.value = buildUtm(destination.value, values);
    copy.disabled = false;
    status.textContent = 'لینک ساخته شد.';
  } catch (problem) {
    const key = problem.message;
    const field = by(key);
    error.textContent = key === 'destination'
      ? 'یک آدرس کامل با http:// یا https:// و بدون نام کاربری یا رمز وارد کن.'
      : key === 'source' && !by('source').value.trim()
        ? 'منبع لینک رو وارد کن. مثلاً telegram.'
        : 'این فیلد رو با متن کوتاه و قابل‌نمایش پر کن.';
    error.hidden = false;
    if (field instanceof HTMLInputElement) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', 'error');
      field.focus();
    }
  }
}

form.addEventListener('submit', (event) => { event.preventDefault(); build(); });
form.addEventListener('reset', clear);
form.addEventListener('input', clear);
by('example').addEventListener('click', () => {
  destination.value = 'https://example.com/coffee?lang=fa#menu';
  for (const field of fields) by(field).value = '';
  by('source').value = 'telegram';
  by('medium').value = 'social';
  by('campaign').value = 'معرفی-قهوه';
  build();
});
copy.addEventListener('click', async () => {
  if (!output.value) return;
  const value = output.value;
  try {
    await navigator.clipboard.writeText(value);
    if (output.value === value) status.textContent = 'لینک کپی شد.';
  } catch {
    if (output.value !== value) return;
    output.focus();
    output.select();
    status.textContent = 'لینک انتخاب شد؛ دستی کپیش کن.';
  }
});
by('build').disabled = false;
