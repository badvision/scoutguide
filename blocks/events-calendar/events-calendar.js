import { createOptimizedPicture } from '../../scripts/aem.js';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/**
 * Parses the start date from an authored date cell such as
 * "December 16, 2026 @ 6:00 PM - 8:30 PM" or "2026-12-16".
 * @param {string} text
 * @returns {Date|null}
 */
function parseStartDate(text) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return null;
  const iso = clean.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  const datePart = clean.split('@')[0].split(/\s[-–]\s/)[0].trim();
  const parsed = new Date(datePart);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const monthLabel = (d) => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const sameDay = (a, b) => a.getFullYear() === b.getFullYear()
  && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/**
 * Reads authored rows into event records.
 * Row with 2+ cells = event: date | title (+link) | venue | [image] | [description].
 * A picture-only cell anywhere in the row is treated as the event image.
 * A single-cell row before the first event is intro content (heading/text);
 * a single-cell row after the events overrides the empty-state message.
 * @param {Element} block
 */
function readContent(block) {
  const intro = document.createElement('div');
  intro.className = 'events-calendar-intro';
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
    events.push({
      dateText: dateCell?.textContent.trim() || '',
      date: parseStartDate(dateCell?.textContent || ''),
      title: titleCell?.textContent.trim() || '',
      href: link?.href || '',
      venue: venueCell?.textContent.trim() || '',
      picture: imageCell?.querySelector('picture') || null,
      description: rest.map((c) => c.innerHTML).join(''),
    });
  });

  events.sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return a.date - b.date;
  });
  return { intro, events, emptyMessage };
}

function buildTitle(event, tag = 'h3') {
  const title = document.createElement(tag);
  title.className = 'events-calendar-event-title';
  if (event.href) {
    const a = document.createElement('a');
    a.href = event.href;
    a.textContent = event.title;
    title.append(a);
  } else {
    title.textContent = event.title;
  }
  return title;
}

function buildListItem(event) {
  const li = document.createElement('li');
  li.className = 'events-calendar-event';
  if (event.date) li.dataset.date = event.date.toISOString().slice(0, 10);

  const dateBadge = document.createElement('div');
  dateBadge.className = 'events-calendar-event-day';
  if (event.date) {
    const dow = document.createElement('span');
    dow.textContent = event.date.toLocaleDateString('en-US', { weekday: 'short' });
    const num = document.createElement('span');
    num.className = 'events-calendar-event-daynum';
    num.textContent = event.date.getDate();
    dateBadge.append(dow, num);
  }

  const body = document.createElement('div');
  body.className = 'events-calendar-event-body';
  const when = document.createElement('p');
  when.className = 'events-calendar-event-date';
  when.textContent = event.dateText;
  body.append(when, buildTitle(event));
  if (event.venue) {
    const venue = document.createElement('p');
    venue.className = 'events-calendar-event-venue';
    venue.textContent = event.venue;
    body.append(venue);
  }
  if (event.description) {
    const desc = document.createElement('div');
    desc.className = 'events-calendar-event-description';
    desc.innerHTML = event.description;
    body.append(desc);
  }

  li.append(dateBadge, body);
  if (event.picture) {
    const media = document.createElement('div');
    media.className = 'events-calendar-event-image';
    media.append(event.picture.cloneNode(true));
    li.append(media);
  }
  return li;
}

function buildListView(events) {
  const view = document.createElement('div');
  view.className = 'events-calendar-list';
  let currentKey = '';
  let ul;
  events.forEach((event) => {
    const key = event.date ? monthKey(event.date) : 'undated';
    if (key !== currentKey) {
      currentKey = key;
      const h = document.createElement('h2');
      h.className = 'events-calendar-month-heading';
      h.textContent = event.date ? monthLabel(event.date) : 'More events';
      ul = document.createElement('ul');
      ul.className = 'events-calendar-events';
      view.append(h, ul);
    }
    ul.append(buildListItem(event));
  });
  return view;
}

function buildMonthGrid(year, month, events) {
  const table = document.createElement('table');
  table.className = 'events-calendar-grid';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  WEEKDAYS.forEach((d) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.innerHTML = `<span class="events-calendar-dow-long">${d}</span><span class="events-calendar-dow-short">${d.slice(0, 3)}</span>`;
    headRow.append(th);
  });
  thead.append(headRow);

  const tbody = document.createElement('tbody');
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // Monday-first
  const start = new Date(year, month, 1 - offset);
  const today = new Date();
  for (let week = 0; week < 6; week += 1) {
    const tr = document.createElement('tr');
    for (let day = 0; day < 7; day += 1) {
      const offsetDays = start.getDate() + week * 7 + day;
      const date = new Date(start.getFullYear(), start.getMonth(), offsetDays);
      const td = document.createElement('td');
      if (date.getMonth() !== month) td.classList.add('other-month');
      if (sameDay(date, today)) td.classList.add('today');
      const num = document.createElement('span');
      num.className = 'events-calendar-daynum';
      num.textContent = date.getDate();
      td.append(num);
      const dayEvents = events.filter((e) => e.date && sameDay(e.date, date));
      if (dayEvents.length) {
        td.classList.add('has-events');
        const list = document.createElement('ul');
        dayEvents.forEach((e) => {
          const li = document.createElement('li');
          li.append(buildTitle(e, 'p'));
          list.append(li);
        });
        td.append(list);
      }
      tr.append(td);
    }
    tbody.append(tr);
    const nextWeekStart = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + (week + 1) * 7,
    );
    if (nextWeekStart.getMonth() !== month && week >= 3) break;
  }
  table.append(thead, tbody);
  return table;
}

function buildMonthView(events) {
  const view = document.createElement('div');
  view.className = 'events-calendar-month';
  const dated = events.filter((e) => e.date);
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const firstUpcoming = dated.find((e) => e.date >= monthStart);
  const anchor = (firstUpcoming || dated[0])?.date || now;
  let year = anchor.getFullYear();
  let month = anchor.getMonth();

  const header = document.createElement('div');
  header.className = 'events-calendar-month-nav';
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'events-calendar-prev';
  prev.setAttribute('aria-label', 'Previous month');
  const label = document.createElement('h2');
  label.className = 'events-calendar-month-label';
  label.setAttribute('aria-live', 'polite');
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'events-calendar-next';
  next.setAttribute('aria-label', 'Next month');
  header.append(prev, label, next);

  const gridHolder = document.createElement('div');
  gridHolder.className = 'events-calendar-grid-wrapper';
  const render = () => {
    const d = new Date(year, month, 1);
    label.textContent = monthLabel(d);
    gridHolder.replaceChildren(buildMonthGrid(year, month, dated));
  };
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
  view.append(header, gridHolder);
  return view;
}

function buildToolbar(block, onFilter) {
  const toolbar = document.createElement('div');
  toolbar.className = 'events-calendar-toolbar';

  const form = document.createElement('form');
  form.className = 'events-calendar-search';
  form.setAttribute('role', 'search');
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.placeholder = 'Search for events';
  input.setAttribute('aria-label', 'Search for events');
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = 'Find Events';
  form.append(input, submit);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onFilter(input.value);
  });
  input.addEventListener('input', () => onFilter(input.value));

  const views = document.createElement('div');
  views.className = 'events-calendar-views';
  views.setAttribute('role', 'tablist');
  views.setAttribute('aria-label', 'Event views');
  ['list', 'month'].forEach((view) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.dataset.view = view;
    btn.textContent = view === 'list' ? 'List' : 'Month';
    btn.addEventListener('click', () => {
      block.dataset.view = view;
      views.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    });
    views.append(btn);
  });

  toolbar.append(form, views);
  return toolbar;
}

/**
 * Events Calendar
 * Point-in-time snapshot of The Events Calendar listing. Authored rows only;
 * no live API calls. Renders a searchable list view and a month view.
 * Option `month` opens the month view first; default is the list view.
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

  const empty = document.createElement('p');
  empty.className = 'events-calendar-empty';
  empty.textContent = emptyMessage;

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
  block.append(toolbar, empty, listView, monthView);

  const initial = block.classList.contains('month') ? 'month' : 'list';
  toolbar.querySelector(`[data-view="${initial}"]`).click();
  filter('');
}
