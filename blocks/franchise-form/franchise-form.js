import { createOptimizedPicture } from '../../scripts/aem.js';

const CONFIG_KEYS = ['action', 'embed', 'submit', 'redirect'];
const FIELD_TYPES = ['text', 'email', 'tel', 'phone', 'number', 'zip', 'textarea', 'select',
  'radio', 'checkbox', 'file', 'name', 'date', 'url', 'hidden'];

let fieldCounter = 0;

const toName = (label) => label
  .toLowerCase()
  .replace(/\(required\)|\*/g, '')
  .trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '') || `field-${fieldCounter}`;

const splitOptions = (text) => text.split(/\n|,|;/).map((o) => o.trim()).filter(Boolean);

function buildLabel(text, id, required) {
  const label = document.createElement(id ? 'label' : 'legend');
  if (id) label.htmlFor = id;
  label.className = 'franchise-form-label';
  label.textContent = text;
  if (required) {
    const req = document.createElement('span');
    req.className = 'franchise-form-required';
    req.textContent = '(Required)';
    label.append(' ', req);
  }
  return label;
}

function buildChoiceGroup(type, labelText, name, options, required) {
  const fieldset = document.createElement('fieldset');
  fieldset.className = `franchise-form-field franchise-form-${type}`;
  fieldset.append(buildLabel(labelText, null, required));
  options.forEach((opt, i) => {
    fieldCounter += 1;
    const id = `franchise-form-${name}-${fieldCounter}`;
    const wrap = document.createElement('div');
    wrap.className = 'franchise-form-choice';
    const input = document.createElement('input');
    input.type = type;
    input.id = id;
    input.name = type === 'checkbox' ? `${name}[]` : name;
    input.value = opt;
    if (required && type === 'radio' && i === 0) input.required = true;
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = opt;
    wrap.append(input, label);
    fieldset.append(wrap);
  });
  return fieldset;
}

function buildNameField(labelText, name, required) {
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'franchise-form-field franchise-form-name';
  fieldset.append(buildLabel(labelText, null, required));
  const row = document.createElement('div');
  row.className = 'franchise-form-name-parts';
  ['First', 'Last'].forEach((part) => {
    fieldCounter += 1;
    const id = `franchise-form-${name}-${part.toLowerCase()}-${fieldCounter}`;
    const wrap = document.createElement('div');
    const input = document.createElement('input');
    input.type = 'text';
    input.id = id;
    input.name = `${name}-${part.toLowerCase()}`;
    input.autocomplete = part === 'First' ? 'given-name' : 'family-name';
    input.required = required;
    const sub = document.createElement('label');
    sub.htmlFor = id;
    sub.className = 'franchise-form-sublabel';
    sub.textContent = part;
    wrap.append(input, sub);
    row.append(wrap);
  });
  fieldset.append(row);
  return fieldset;
}

/**
 * Builds one form control from an authored field row:
 * Label | type | options or placeholder | required
 */
function buildField(cells) {
  fieldCounter += 1;
  const rawLabel = cells[0].textContent.trim();
  let type = (cells[1]?.textContent.trim().toLowerCase() || 'text');
  if (!FIELD_TYPES.includes(type)) type = 'text';
  // options authored as paragraphs or list items: one per element (innerText is
  // unreliable while the block is still hidden during decoration)
  const optionEls = cells[2] ? [...cells[2].querySelectorAll('p, li')] : [];
  const extra = optionEls.length
    ? optionEls.map((el) => el.textContent.trim()).join('\n')
    : (cells[2]?.textContent ?? '');
  const requiredFlag = cells[3]?.textContent.trim().toLowerCase() || '';
  const required = /required|\*/i.test(rawLabel) || ['yes', 'true', 'required', 'x'].includes(requiredFlag);
  const labelText = rawLabel.replace(/\(required\)|\*/gi, '').trim();
  const name = toName(labelText);

  if (type === 'name') return buildNameField(labelText, name, required);
  if (type === 'radio' || type === 'checkbox') {
    return buildChoiceGroup(type, labelText, name, splitOptions(extra), required);
  }

  const wrap = document.createElement('div');
  wrap.className = `franchise-form-field franchise-form-${type}`;
  const id = `franchise-form-${name}-${fieldCounter}`;
  let control;
  if (type === 'textarea') {
    control = document.createElement('textarea');
    control.rows = 6;
    if (extra.trim()) control.placeholder = extra.trim();
  } else if (type === 'select') {
    control = document.createElement('select');
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = 'Select';
    control.append(blank);
    splitOptions(extra).forEach((opt) => {
      const o = document.createElement('option');
      o.value = opt;
      o.textContent = opt;
      control.append(o);
    });
  } else {
    control = document.createElement('input');
    const map = {
      phone: 'tel', zip: 'text', hidden: 'hidden',
    };
    control.type = map[type] || type;
    if (type === 'zip') control.inputMode = 'numeric';
    if (type === 'email') control.autocomplete = 'email';
    if (type === 'phone' || type === 'tel') control.autocomplete = 'tel';
    if (type === 'hidden') control.value = extra.trim();
    else if (extra.trim()) control.placeholder = extra.trim();
  }
  control.id = id;
  control.name = name;
  control.required = required;
  if (type !== 'hidden') wrap.append(buildLabel(labelText, id, required));
  wrap.append(control);
  return wrap;
}

function loadEmbed(block, url, title) {
  const iframe = document.createElement('iframe');
  iframe.src = url;
  iframe.title = title || 'Form';
  iframe.loading = 'lazy';
  iframe.className = 'franchise-form-embed';
  const form = block.querySelector('form');
  if (form) form.replaceWith(iframe);
  else block.append(iframe);
}

/**
 * Franchise Form
 * Renders an authored lead form natively; no third-party form scripts load.
 * Rows:
 * - single cell (before fields): intro content (heading, text, image)
 * - Label | type | options/placeholder | required: a form field
 *   (types: text, email, tel, zip, number, textarea, select, radio, checkbox,
 *   file, name, date, url, hidden)
 * - action | URL: POST endpoint for native submission
 * - embed | URL: hosted form (Gravity Forms / HubSpot share link) that
 *   replaces the native form, loaded only when the visitor asks for it
 * - submit | label: submit button text (rendered on its own when no action
 *   or embed is authored; submission is then held back)
 * - redirect | URL: thank-you page appended as a hidden field
 * - single cell with a link (after fields): fallback submit link
 * Option `panel`: compact single-column field set on a tinted panel.
 * @param {Element} block
 */
export default function decorate(block) {
  const intro = document.createElement('div');
  intro.className = 'franchise-form-intro';
  const form = document.createElement('form');
  form.className = 'franchise-form-form';
  form.noValidate = false;
  const config = {};
  let fallbackLink = null;
  let fieldCount = 0;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const key = cells[0]?.textContent.trim().toLowerCase();
    if (cells.length >= 2 && CONFIG_KEYS.includes(key)) {
      const link = cells[1].querySelector('a[href]');
      config[key] = link ? link.href : cells[1].textContent.trim();
      return;
    }
    if (cells.length >= 2) {
      form.append(buildField(cells));
      fieldCount += 1;
      return;
    }
    if (cells.length === 1) {
      const link = cells[0].querySelector('a[href]');
      if (fieldCount && link) fallbackLink = link;
      else if (fieldCount) form.append(...cells[0].childNodes);
      else intro.append(...cells[0].childNodes);
    }
  });

  intro.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  if (form.querySelector('input[type="file"]')) form.enctype = 'multipart/form-data';
  if (config.redirect) {
    const hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.name = 'redirect';
    hidden.value = config.redirect;
    form.append(hidden);
  }

  const actions = document.createElement('div');
  actions.className = 'franchise-form-actions';
  if (config.action) {
    form.action = config.action;
    form.method = 'post';
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'button';
    submit.textContent = config.submit || 'Submit';
    actions.append(submit);
  } else if (config.embed) {
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'button';
    open.textContent = config.submit || 'Submit';
    open.addEventListener('click', () => loadEmbed(block, config.embed, intro.querySelector('h1, h2, h3')?.textContent));
    actions.append(open);
  } else if (fallbackLink) {
    fallbackLink.classList.add('button');
    if (config.submit) fallbackLink.textContent = config.submit;
    actions.append(fallbackLink);
  } else if (config.submit) {
    // no endpoint authored yet: keep the visible submit and native validation,
    // but never send field values to the page URL
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'button';
    submit.textContent = config.submit;
    actions.append(submit);
    form.addEventListener('submit', (e) => e.preventDefault());
  }
  if (actions.children.length) form.append(actions);

  block.replaceChildren();
  if (intro.childNodes.length) block.append(intro);
  if (fieldCount || actions.children.length) block.append(form);
}
