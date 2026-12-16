import { createOptimizedPicture } from '../../scripts/aem.js';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
let tooltipCount = 0;

const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dayDiff = (a, b) => Math.round((dayStart(b) - dayStart(a)) / 86400000);
const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const monthKey = (d) => isoDay(d).slice(0, 7);
const monthLabel = (d) => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const dayLabel = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
const sameDay = (a, b) => a.getFullYear() === b.getFullYear()
  && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function parseDay(text, fallbackYear) {
  const clean = text.trim();
  if (!clean) return null;
  const withYear = /\d{4}/.test(clean) || fallbackYear === undefined
    ? clean : `${clean}, ${fallbackYear}`;
  const parsed = new Date(withYear);
  if (Number.isNaN(parsed.getTime())) return null;
  return dayStart(parsed);
}

/**
 * Parses an authored date cell such as
 * "December 16, 2026 @ 6:00 PM - 8:30 PM",
 * "December 2, 2026 @ 10:00 AM - December 5 @ 3:00 PM" or "2026-12-16".
 * @param {string} text
 * @returns {{ start: Date|null, end: Date|null, time: string }}
 */
function parseDateText(text) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return { start: null, end: null, time: '' };
  const iso = clean.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    const start = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    return { start, end: start, time: '' };
  }
  const [startPart, endPart = ''] = clean.split(/\s[-–]\s/);
  const [startDate, startTime = ''] = startPart.split('@').map((s) => s.trim());
  const start = parseDay(startDate);
  if (!start) return { start: null, end: null, time: '' };
  let end = start;
  let endTime = '';
  if (endPart.includes('@')) {
    const [endDate, time = ''] = endPart.split('@').map((s) => s.trim());
    endTime = time;
    end = parseDay(endDate, start.getFullYear()) || start;
  } else if (/^\d{1,2}:\d{2}/.test(endPart)) {
    endTime = endPart.trim();
  } else if (endPart) {
    end = parseDay(endPart, start.getFullYear()) || start;
  }
  if (end < start) end = new Date(end.getFullYear() + 1, end.getMonth(), end.getDate());
  const time = startTime && endTime ? `${startTime} - ${endTime}` : startTime;
  return { start, end, time };
}

/** "December 16, 2026 @ 6:00 PM - 8:30 PM" -> "December 16 @ 6:00 pm - 8:30 pm" */
const shortDateText = (text) => text.replace(/,\s*\d{4}/g, '')
  .replace(/\b(AM|PM)\b/g, (m) => m.toLowerCase());

/**
 * Reads authored rows into event records.
 * Row with 2+ cells = event: date | title (+link) | venue | [image] | [description].
 * A picture-only cell anywhere in the row is treated as the event image.
 * A single-cell row before the first event is intro content (heading/text);
 * a single-cell row after the events overrides the empty-state message.
 * @param {Element} block
 */
function readContent(block) {
  const intro = el('div', 'events-calendar-intro');
  let emptyMessage = 'There are no upcoming events.';
  const events = [];

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length < 2) {
      if (!cells[0]) return;
      if (events.length) emptyMessage = cells[0].textContent.trim() || emptyMessage;
      else intro.append(...cells[0].childNodes);
      return;
    }
    const imageCell = cells.find((c) => c.querySelector('picture') && !c.textContent.trim());
    const textCells = cells.filter((c) => c !== imageCell);
    const [dateCell, titleCell, venueCell, ...rest] = textCells;
    const link = titleCell?.querySelector('a[href]');
    const dateText = dateCell?.textContent.replace(/\s+/g, ' ').trim() || '';
    const { start, end, time } = parseDateText(dateText);
    events.push({
      dateText,
      date: start,
      end: end || start,
      multi: !!(start && end && end > start),
      time,
      title: titleCell?.textContent.trim() || '',
      href: link?.href || '',
      venue: venueCell?.textContent.trim() || '',
      picture: imageCell?.querySelector('picture') || null,
      description: rest.filter((c) => c.textContent.trim() || c.children.length),
    });
  });

  events.sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return a.date - b.date;
  });
  return { intro, events, emptyMessage };
}

function clonePicture(picture) {
  const copy = picture.cloneNode(true);
  copy.querySelectorAll('img').forEach((img) => { img.loading = 'lazy'; });
  return copy;
}

function appendDescription(target, event) {
  event.description.forEach((cell) => {
    target.append(...[...cell.childNodes].map((n) => n.cloneNode(true)));
  });
}

function buildTitle(event, tag = 'h3') {
  const title = el(tag, 'events-calendar-event-title');
  if (event.href) {
    const a = el('a', '', event.title);
    a.href = event.href;
    title.append(a);
  } else {
    title.textContent = event.title;
  }
  return title;
}

function buildListItem(event) {
  const li = el('li', 'events-calendar-event');
  if (event.date) li.dataset.date = isoDay(event.date);

  const dateBadge = el('div', 'events-calendar-event-day');
  if (event.date) {
    dateBadge.append(
      el('span', 'events-calendar-event-dow', event.date.toLocaleDateString('en-US', { weekday: 'short' })),
      el('span', 'events-calendar-event-daynum', String(event.date.getDate())),
    );
  }

  const body = el('div', 'events-calendar-event-body');
  body.append(el('p', 'events-calendar-event-date', shortDateText(event.dateText)), buildTitle(event));
  if (event.venue) body.append(el('p', 'events-calendar-event-venue', event.venue));
  if (event.description.length) {
    const desc = el('div', 'events-calendar-event-description');
    appendDescription(desc, event);
    body.append(desc);
  }

  li.append(dateBadge, body);
  if (event.picture) {
    const media = el('div', 'events-calendar-event-image');
    media.append(clonePicture(event.picture));
    li.append(media);
  }
  return li;
}

function buildListView(events) {
  const view = el('div', 'events-calendar-list');
  let currentKey = '';
  let ul;
  events.forEach((event) => {
    const key = event.date ? monthKey(event.date) : 'undated';
    if (key !== currentKey) {
      currentKey = key;
      const h = el('h2', 'events-calendar-month-heading', event.date ? monthLabel(event.date) : 'More events');
      ul = el('ul', 'events-calendar-events');
      view.append(h, ul);
    }
    ul.append(buildListItem(event));
  });
  return view;
}

/** Hover/focus preview card (duplicates the event's details; never the only copy). */
function buildTooltip(event) {
  tooltipCount += 1;
  const tip = el('div', 'events-calendar-tooltip');
  tip.id = `events-calendar-tip-${tooltipCount}`;
  tip.setAttribute('role', 'tooltip');
  if (event.picture) {
    const media = el('div', 'events-calendar-tooltip-image');
    media.append(clonePicture(event.picture));
    tip.append(media);
  }
  tip.append(
    el('p', 'events-calendar-tooltip-datetime', shortDateText(event.dateText)),
    el('p', 'events-calendar-tooltip-title', event.title),
  );
  if (event.description.length) {
    const desc = el('div', 'events-calendar-tooltip-description');
    appendDescription(desc, event);
    desc.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    tip.append(desc);
  }
  return tip;
}

function eventLink(event, className) {
  const a = el(event.href ? 'a' : 'div', className);
  if (event.href) a.href = event.href;
  return a;
}

function buildGridItem(event) {
  const item = el('div', 'events-calendar-item');
  const link = eventLink(event, 'events-calendar-item-link');
  if (event.picture) {
    const media = el('div', 'events-calendar-item-image');
    media.append(clonePicture(event.picture));
    link.append(media);
  }
  const content = el('div', 'events-calendar-item-content');
  if (event.time) content.append(el('p', 'events-calendar-item-time', event.time), ' ');
  content.append(el('p', 'events-calendar-item-title', event.title));
  link.append(content);
  const tip = buildTooltip(event);
  link.setAttribute('aria-describedby', tip.id);
  item.append(link, tip);
  return item;
}

function buildMultidayBar(event, span) {
  const wrapper = el('div', 'events-calendar-multiday');
  wrapper.style.setProperty('--span', span);
  const bar = eventLink(event, 'events-calendar-multiday-bar');
  if (event.picture) {
    const media = el('div', 'events-calendar-multiday-image');
    media.append(clonePicture(event.picture));
    bar.append(media);
  }
  const content = el('div', 'events-calendar-multiday-content');
  if (event.time) content.append(el('p', 'events-calendar-multiday-time', event.time), ' ');
  content.append(el('p', 'events-calendar-multiday-title', event.title));
  bar.append(content);
  const tip = buildTooltip(event);
  bar.setAttribute('aria-describedby', tip.id);
  wrapper.append(bar, tip);
  return wrapper;
}

/**
 * Lays out multi-day events of one week into stacked slots so each bar keeps
 * its row while it spans several day columns.
 */
function weekSlots(days, events) {
  const segments = events
    .filter((e) => e.multi && e.date <= days[6] && e.end >= days[0])
    .map((e) => ({
      event: e,
      from: Math.max(0, dayDiff(days[0], e.date)),
      to: Math.min(6, dayDiff(days[0], e.end)),
    }));
  const taken = [];
  segments.forEach((seg) => {
    let slot = 0;
    while (taken[slot]?.some((used, col) => used && col >= seg.from && col <= seg.to)) slot += 1;
    taken[slot] = taken[slot] || Array(7).fill(false);
    for (let col = seg.from; col <= seg.to; col += 1) taken[slot][col] = true;
    seg.slot = slot;
  });
  return segments;
}

const eventsOnDay = (events, day) => events.filter((e) => e.date && e.date <= day && day <= e.end);

function buildMonthGrid(year, month, events, selected) {
  const table = el('table', 'events-calendar-grid');
  table.setAttribute('role', 'table');
  table.setAttribute('aria-label', monthLabel(new Date(year, month, 1)));
  const thead = document.createElement('thead');
  thead.setAttribute('role', 'rowgroup');
  const headRow = document.createElement('tr');
  headRow.setAttribute('role', 'row');
  WEEKDAYS.forEach((d) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.setAttribute('role', 'columnheader');
    th.setAttribute('aria-label', d);
    th.append(el('span', 'events-calendar-dow-long', d), el('span', 'events-calendar-dow-short', d.slice(0, 3)));
    headRow.append(th);
  });
  thead.append(headRow);

  const tbody = document.createElement('tbody');
  tbody.setAttribute('role', 'rowgroup');
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // Monday-first
  const today = dayStart(new Date());
  let weekStart = addDays(first, -offset);
  while (weekStart.getMonth() === month || weekStart < first) {
    const ws = weekStart;
    const days = [...Array(7)].map((_, i) => addDays(ws, i));
    const segments = weekSlots(days, events);
    const tr = document.createElement('tr');
    tr.setAttribute('role', 'row');
    days.forEach((date, col) => {
      const td = document.createElement('td');
      td.setAttribute('role', 'cell');
      td.dataset.date = isoDay(date);
      if (date.getMonth() !== month) td.classList.add('other-month');
      if (date < today) td.classList.add('past');
      if (sameDay(date, today)) td.classList.add('today');
      const dayEvents = eventsOnDay(events, date);
      if (dayEvents.length) td.classList.add('has-events');

      // mobile: compact day button that shows the day's events below the grid
      const count = `${dayEvents.length} event${dayEvents.length === 1 ? '' : 's'}`;
      const button = el('button', 'events-calendar-day-button');
      button.type = 'button';
      button.dataset.date = isoDay(date);
      button.setAttribute('aria-label', `${dayLabel(date)}, ${count}`);
      button.setAttribute('aria-pressed', String(sameDay(date, selected)));
      button.append(el('span', 'events-calendar-daynum', String(date.getDate())));
      if (dayEvents.length) button.append(el('span', 'events-calendar-dot'));

      // desktop: full day cell
      const cell = el('div', 'events-calendar-day');
      cell.append(el('span', 'events-calendar-daynum', String(date.getDate())));
      const list = el('div', 'events-calendar-day-events');
      const covering = segments.filter((s) => s.from <= col && col <= s.to);
      const slots = covering.length ? Math.max(...covering.map((s) => s.slot)) + 1 : 0;
      for (let slot = 0; slot < slots; slot += 1) {
        const seg = covering.find((s) => s.slot === slot);
        if (seg && seg.from === col) {
          list.append(buildMultidayBar(seg.event, seg.to - seg.from + 1));
        } else {
          const spacer = el('div', 'events-calendar-multiday is-placeholder');
          spacer.setAttribute('aria-hidden', 'true');
          list.append(spacer);
        }
      }
      dayEvents.filter((e) => !e.multi).forEach((e) => list.append(buildGridItem(e)));
      cell.append(list);

      td.append(button, cell);
      tr.append(td);
    });
    tbody.append(tr);
    weekStart = addDays(weekStart, 7);
  }
  table.append(thead, tbody);
  return table;
}

function renderDayPanel(panel, day, events) {
  const marker = el('div', 'events-calendar-day-marker');
  const time = el('time', 'events-calendar-day-marker-date', dayLabel(day));
  time.dateTime = isoDay(day);
  marker.append(time);
  const items = eventsOnDay(events, day).map((e) => {
    const article = el('article', 'events-calendar-day-event');
    article.append(
      el('p', 'events-calendar-day-event-datetime', shortDateText(e.dateText)),
      buildTitle(e, 'h3'),
    );
    return article;
  });
  if (!items.length) items.push(el('p', 'events-calendar-day-empty', 'There are no events on this day.'));
  panel.replaceChildren(marker, ...items);
}

function buildMonthView(events) {
  const view = el('div', 'events-calendar-month');
  const dated = events.filter((e) => e.date);
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const firstUpcoming = dated.find((e) => e.end >= monthStart);
  const anchor = (firstUpcoming || dated[0])?.date || now;
  let year = anchor < monthStart && firstUpcoming ? now.getFullYear() : anchor.getFullYear();
  let month = anchor < monthStart && firstUpcoming ? now.getMonth() : anchor.getMonth();
  let selected;

  const header = el('div', 'events-calendar-month-nav');
  const prev = el('button', 'events-calendar-prev', '←');
  prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous month');
  const label = el('h2', 'events-calendar-month-label');
  label.setAttribute('aria-live', 'polite');
  const next = el('button', 'events-calendar-next', '→');
  next.type = 'button';
  next.setAttribute('aria-label', 'Next month');
  header.append(prev, label, next);

  const gridHolder = el('div', 'events-calendar-grid-wrapper');
  const panel = el('section', 'events-calendar-day-panel');
  panel.setAttribute('aria-live', 'polite');
  panel.setAttribute('aria-label', 'Events on the selected day');

  const defaultSelection = () => {
    const today = dayStart(new Date());
    if (today.getFullYear() === year && today.getMonth() === month) return today;
    const firstInMonth = dated.find((e) => e.date.getFullYear() === year
      && e.date.getMonth() === month);
    return firstInMonth ? firstInMonth.date : new Date(year, month, 1);
  };

  const render = () => {
    selected = defaultSelection();
    label.textContent = monthLabel(new Date(year, month, 1));
    gridHolder.replaceChildren(buildMonthGrid(year, month, dated, selected));
    renderDayPanel(panel, selected, dated);
  };

  gridHolder.addEventListener('click', (e) => {
    const button = e.target.closest('.events-calendar-day-button');
    if (!button) return;
    const [y, m, d] = button.dataset.date.split('-').map(Number);
    selected = new Date(y, m - 1, d);
    gridHolder.querySelectorAll('.events-calendar-day-button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === button));
    });
    renderDayPanel(panel, selected, dated);
  });
  prev.addEventListener('click', () => {
    month -= 1;
    if (month < 0) { month = 11; year -= 1; }
    render();
  });
  next.addEventListener('click', () => {
    month += 1;
    if (month > 11) { month = 0; year += 1; }
    render();
  });
  render();
  view.append(header, gridHolder, panel);
  return view;
}

function buildToolbar(block, onFilter) {
  const toolbar = el('div', 'events-calendar-toolbar');

  const views = el('div', 'events-calendar-views');
  views.setAttribute('role', 'tablist');
  views.setAttribute('aria-label', 'Event views');
  const select = (view) => {
    block.dataset.view = view;
    views.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-selected', String(b.dataset.view === view));
    });
  };
  ['month', 'list'].forEach((view) => {
    const btn = el('button', '', view === 'list' ? 'List' : 'Month');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.dataset.view = view;
    btn.addEventListener('click', () => select(view));
    views.append(btn);
  });

  const form = el('form', 'events-calendar-search');
  form.setAttribute('role', 'search');
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.placeholder = 'Search for events';
  input.setAttribute('aria-label', 'Search for events');
  const submit = el('button', 'button', 'Find Events');
  submit.type = 'submit';
  form.append(input, submit);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onFilter(input.value);
    select('list');
  });
  input.addEventListener('input', () => onFilter(input.value));

  toolbar.append(form, views);
  return toolbar;
}

/**
 * Events Calendar
 * Point-in-time snapshot of The Events Calendar widget. Authored rows only;
 * no live API calls. Renders a month view (default, as on the source) and a
 * searchable list view. Option `list` opens the list view first.
 * @param {Element} block
 */
export default function decorate(block) {
  const { intro, events, emptyMessage } = readContent(block);

  events.forEach((e) => {
    e.picture?.querySelectorAll('img').forEach((img) => {
      const url = new URL(img.src, window.location.href);
      if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
      e.picture = createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]);
    });
  });

  const empty = el('p', 'events-calendar-empty', emptyMessage);
  const listView = buildListView(events);
  const monthView = buildMonthView(events);

  const filter = (query) => {
    const q = query.trim().toLowerCase();
    let visible = 0;
    listView.querySelectorAll('.events-calendar-event').forEach((li) => {
      const match = !q || li.textContent.toLowerCase().includes(q);
      li.hidden = !match;
      if (match) visible += 1;
    });
    listView.querySelectorAll('.events-calendar-events').forEach((ul) => {
      const heading = ul.previousElementSibling;
      const anyVisible = [...ul.children].some((li) => !li.hidden);
      ul.hidden = !anyVisible;
      if (heading) heading.hidden = !anyVisible;
    });
    empty.hidden = visible > 0;
  };

  const toolbar = buildToolbar(block, filter);
  block.replaceChildren();
  if (intro.childNodes.length) block.append(intro);
  block.append(toolbar, monthView, empty, listView);

  const initial = block.classList.contains('list') ? 'list' : 'month';
  toolbar.querySelector(`[data-view="${initial}"]`).click();
  filter('');
}
