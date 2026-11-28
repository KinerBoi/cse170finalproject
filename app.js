'use strict';
const app = document.querySelector('#app'), toast = document.querySelector('#toast');
const icons = { monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>', pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>', check: '<path d="m5 12 4 4L19 6"/>', arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>', back: '<path d="M19 12H5m7 7-7-7 7-7"/>', calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>', refresh: '<path d="M20 8a8 8 0 1 0 1 7M20 3v5h-5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>', search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>' };
const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
// Example game libraries and daily schedule blocks, not verified café inventory.
const computers = [
    ['TEC-11', 'North wall, seat 1', 'Single monitor', ['Valorant', 'League of Legends', 'Overwatch 2'], [[480, 600, true], [780, 870, false]]],
    ['TEC-12', 'North wall, seat 2', 'Dual monitors', ['Valorant', 'Counter-Strike 2', 'Minecraft', 'Rocket League'], [[660, 720, false], [960, 1080, false]]],
    ['TEC-13', 'North wall, seat 3', 'Single monitor', ['League of Legends', 'Valorant', 'Teamfight Tactics'], [[480, 570, false], [840, 960, false]]],
    ['TEC-14', 'South row, seat 1', 'Single monitor', ['Minecraft', 'Rocket League', 'Fortnite'], [[720, 780, false]]],
    ['TEC-15', 'South row, seat 2', 'Dual monitors', ['Overwatch 2', 'Counter-Strike 2', 'Fortnite', 'Valorant'], [[480, 630, true], [900, 1020, false]]],
    ['TEC-16', 'South row, seat 3', 'Dual monitors', ['Minecraft', 'League of Legends', 'Rocket League', 'Fortnite'], [[840, 900, false]]]
].map(([id, location, displays, games, blocks]) => ({ id, location, displays, games, blocks, type: 'Windows desktop' }));
const key = 'tec-cafe-v1';
let saved = {};
try {
    saved = JSON.parse(localStorage.getItem(key)) || {};
}
catch { }
let walkins = Array.isArray(saved.walkins) ? saved.walkins : [];
let reservations = Array.isArray(saved.reservations) ? saved.reservations : [], reminder = saved.reminder !== false, signed = !!saved.signed;
function persist() { try {
    localStorage.setItem(key, JSON.stringify({ reservations, walkins, reminder, signed }));
}
catch { } }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const OPEN = 480, CLOSE = 1200, ZONE = 'America/Los_Angeles';
const clockFormat = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});
function pacificParts(timestamp = Date.now()) {
    return Object.fromEntries(clockFormat.formatToParts(new Date(timestamp)).filter(p => p.type !== 'literal').map(p => [p.type, Number(p.value)]));
}
const dateISO = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function today() {
    const p = pacificParts();
    return p.year + '-' + String(p.month).padStart(2, '0') + '-' + String(p.day).padStart(2, '0');
}
function shiftDate(d, n) {
    const v = new Date(d + 'T12:00:00Z');
    v.setUTCDate(v.getUTCDate() + n);
    return v.toISOString().slice(0, 10);
}
const dateLabel = s => new Date(s + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const timeLabel = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m >= 720 ? 'PM' : 'AM'}`;
// Convert café-local time to an absolute timestamp, including daylight saving.
function dateTime(d, t) {
    const [y, m, day] = d.split('-').map(Number);
    const target = Date.UTC(y, m - 1, day, 0, t);
    let guess = target;
    for (let i = 0; i < 3; i++) {
        const p = pacificParts(guess);
        guess += target - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    }
    return guess;
}
function currentMinute() { const p = pacificParts(); return p.hour * 60 + p.minute + p.second / 60; }
function clockText() {
    return new Date().toLocaleString('en-US', {timeZone: ZONE, weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short'});
}
function defaultDate() { return currentMinute() >= CLOSE - 30 ? shiftDate(today(), 1) : today(); }
function defaultTime(d) { return d === today() ? Math.max(OPEN, Math.ceil((currentMinute() + 1 / 60) / 30) * 30) : OPEN; }
let page = signed ? 'find' : 'login', selected = 'TEC-12', query = '', availability = 'all', features = 'all', date = defaultDate(), start = defaultTime(date), duration = 60, editing = null, receipt = null, tab = 'upcoming', month = new Date(date + 'T12:00:00'), error = '', detailDate = today();
const selectedPC = () => computers.find(c => c.id === selected) || computers[1];
const active = r => r.status === 'confirmed';
const upcoming = r => active(r) && dateTime(r.date, r.start + r.duration) > Date.now();
function blocksFor(c, d, exclude = null) {
    return [
        ...c.blocks.filter(([start, end]) => !reservations.some(r => active(r) && r.pc === c.id && r.date === d && start < r.start + r.duration && end > r.start)).map(([start, end, checkedIn]) => ({start, end, checkedIn, sample: true})),
        ...reservations.filter(r => active(r) && r.id !== exclude && r.pc === c.id && r.date === d).map(r => ({start: r.start, end: r.start + r.duration, checkedIn: false})),
        ...walkins.filter(w => w.pc === c.id && w.date === d).map(w => ({start: w.start, end: w.end, checkedIn: true, walkin: true}))
    ];
}
function currentStatus(c) {
    const n = currentMinute();
    const blocks = blocksFor(c, today()).filter(b => b.start <= n && n < b.end);
    if (blocks.some(b => b.checkedIn)) return 'occupied';
    if (blocks.length) return 'reserved';
    return 'available';
}
const matches = c => (!query || c.id.toLowerCase().includes(query.toLowerCase()) || c.games.some(g => g.toLowerCase().includes(query.toLowerCase()))) && (availability === 'all' || currentStatus(c) === availability) && (features === 'all' || c.displays === features);
function slotOK(c, d, s, len, exclude = null) {
    return Number.isFinite(s) && [30, 60, 90, 120].includes(len) && s >= OPEN && s + len <= CLOSE && dateTime(d, s) > Date.now() && !blocksFor(c, d, exclude).some(b => s < b.end && s + len > b.start);
}
const allTimes = () => Array.from({length: 24}, (_, i) => OPEN + i * 30);
function freeTimes(c, d, len, exclude = null) { return allTimes().filter(t => slotOK(c, d, t, len, exclude)); }
function chooseValidStart() {
    const times = freeTimes(selectedPC(), date, duration, editing);
    if (!times.includes(start)) start = times[0] ?? null;
}
function walkIn(c) {
    const n = currentMinute();
    if (n < OPEN || n >= CLOSE || currentStatus(c) === 'occupied') return;
    const d = today(), blocks = blocksFor(c, d);
    const current = blocks.filter(b => b.start <= n && n < b.end);
    const end = Math.min(n + 30, CLOSE, ...current.map(b => b.end), ...blocks.filter(b => b.start > n).map(b => b.start));
    walkins.push({pc: c.id, date: d, start: n, end});
    persist(); render(); showToast('Demo walk-in checked in');
}
const pill = s => `<span class="pill ${s}">${cap(s)}</span>`, btn = (text, action, cls = 'primary') => `<button type="button" class="btn ${cls}" data-action="${action}">${text}</button>`, logo = () => `<div class="brand"><div class="brandmark">${icon('monitor', 24)}</div><div><strong>TEC Café</strong><small>Computer Hub</small></div></div>`;
function showToast(msg) { toast.textContent = msg; toast.className = 'toast'; toast.hidden = false; clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.hidden = true, 2500); }
function go(next) { page = next; error = ''; render(); window.scrollTo(0, 0); }
function openPC(id) { selected = id; detailDate = today(); go('details'); }
function bookAt(id, t, d, len = 60) {
    const explicitDate = d !== undefined;
    selected = id; date = d ?? defaultDate(); start = t ?? defaultTime(date); duration = len; editing = null;
    chooseValidStart();
    if (!explicitDate && start === null && date === today()) { date = shiftDate(date, 1); chooseValidStart(); }
    month = new Date(date + 'T12:00:00'); go('book');
}
function title(a, b) { return `<div class="pagehead"><div><div class="eyebrow">UC San Diego · TEC Café</div><h1>${a}</h1><p>${b}</p></div><div class="live-meta"><span class="tag">Demo mode</span><span class="live-clock" data-clock>${clockText()}</span>${currentMinute() < OPEN || currentMinute() >= CLOSE ? '<small>Outside demo hours</small>' : ''}</div></div>`; }
function header() { return `<header class="header"><div class="header-inner">${logo()}<nav class="nav" aria-label="Main navigation">${[['find', 'Find', 'search'], ['book', 'Book', 'calendar'], ['reservations', 'Reservations', 'list']].map(([p, t, i]) => `<button data-action="nav:${p}" class="${page === p || (p === 'find' && page === 'details') || (p === 'book' && page === 'success') ? 'active' : ''}">${icon(i, 16)}${t}</button>`).join('')}</nav><div class="account"><div class="avatar">UC</div>${btn('Sign out', 'signout', 'quiet')}</div></div></header>`; }
function login() { return `<main class="login"><section class="login-hero">${logo()}<div class="hero-copy"><div class="eyebrow" style="color:var(--gold)">UC San Diego · Student spaces</div><h1>Your computer.<br><span>Your time.</span></h1><p>Find a workstation, reserve a session, and get back to what matters.</p></div><small>CSE 170 · Interactive design prototype</small></section><section class="login-form"><div><div class="eyebrow">Student access</div><h1>Welcome back.</h1><p>Sign in to the TEC Café demo.</p><label class="field">UCSD email<input value="student@ucsd.edu" readonly></label><label class="field">Demo password<input value="demo-access" type="password" readonly></label>${btn('Sign in to demo ' + icon('arrow', 18), 'signin', 'primary wide')}<p class="fine">Sample account only. No real credentials are collected.</p></div></section></main>`; }
function floorMap() { return `<div class="floor"><div class="floor-label">North wall / windows</div><div class="windows"></div><div class="stations">${computers.map((c, i) => `${i === 3 ? '<div class="aisle"></div>' : ''}<button class="station ${currentStatus(c)} ${selected === c.id ? 'selected' : ''}" data-action="pc:${c.id}" ${!matches(c) ? 'disabled' : ''} aria-label="${c.id}, ${currentStatus(c)}">${icon('monitor', 25)}<strong>${c.id}</strong><small>${cap(currentStatus(c))}</small></button>`).join('')}</div><div class="floor-bottom"><span>↑ Entrance</span><span>Café counter</span></div></div><div class="legend">${['available', 'occupied', 'reserved'].map(s => `<span class="${s}"><i></i>${cap(s)}</span>`).join('')}</div>`; }
function workstationList() { const list = computers.filter(matches); return list.length ? list.map(c => `<button class="workitem ${selected === c.id ? 'selected' : ''}" data-action="pc:${c.id}"><span class="iconbox">${icon('monitor', 19)}</span><span class="grow"><strong>${c.id}</strong><small>${c.displays} · ${c.location}</small></span>${pill(currentStatus(c))}</button>`).join('') : '<div class="empty">No computers match your filters.</div>'; }
function options(items, current) { return items.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(current) ? 'selected' : ''}>${esc(t)}</option>`).join(''); }
function find() { return title('Find a computer', 'See current workstation status and book ahead.') + `<div class="stats">${['available', 'occupied', 'reserved'].map(s => `<div class="stat ${s}"><strong style="color:var(--status)">${computers.filter(c => currentStatus(c) === s).length}</strong><span>${cap(s)}</span></div>`).join('')}</div><div class="grid"><section class="card"><div class="row section-head"><div><h2>Computer map</h2><p>Select a workstation.</p></div>${btn(icon('refresh', 16) + ' Refresh', 'refresh', 'quiet')}</div><div id="map">${floorMap()}</div></section><section class="card"><div class="row section-head"><h2>Workstations</h2>${btn('Clear filters', 'clear', 'quiet')}</div><div class="fields"><label class="field">Search by ID or game<input id="search" placeholder="e.g. TEC-12 or Valorant" value="${esc(query)}"></label><div class="formgrid"><label class="field">Availability<select id="availability">${options([['all', 'All statuses'], ['available', 'Available'], ['occupied', 'Occupied'], ['reserved', 'Reserved']], availability)}</select></label><label class="field">Features<select id="features">${options([['all', 'All features'], ['Dual monitors', 'Dual monitors'], ['Single monitor', 'Single monitor']], features)}</select></label></div></div><div class="list" id="worklist">${workstationList()}</div></section></div>`; }
function dailyTimeline(c, d, len = 30, inBooking = false) {
    const blocks = blocksFor(c, d, inBooking ? editing : null);
    const now = currentMinute();
    const slots = allTimes().map(t => {
        const overlapping = blocks.filter(b => t < b.end && t + 30 > b.start);
        const past = dateTime(d, t + 30) <= Date.now();
        const occupied = d === today() && overlapping.some(b => b.checkedIn && b.start <= now && now < b.end && t <= now && now < t + 30);
        const status = occupied ? 'occupied' : overlapping.length ? 'reserved' : past ? 'elapsed' : 'available';
        const enabled = slotOK(c, d, t, len, inBooking ? editing : null);
        const label = status === 'occupied' ? 'In use' : status === 'reserved' ? 'Booked' : !enabled && status === 'available' ? 'Free' : status === 'elapsed' ? 'Past' : 'Free';
        const nowSlot = d === today() && t <= now && now < t + 30;
        return `<button class="timeline-slot ${status} ${nowSlot ? 'now-slot' : ''} ${inBooking && t === start ? 'chosen-slot' : ''}" data-action="${inBooking ? 'timeline-start' : 'timeline-book'}:${t}" ${enabled ? '' : 'disabled'} aria-label="${timeLabel(t)}, ${label}${nowSlot ? ', current time' : ''}"><strong>${timeLabel(t)}</strong><small>${label}${nowSlot ? ' · Now' : ''}</small></button>`;
    }).join('');
    return `<div class="timeline-legend"><span class="available"><i></i>Free</span><span class="reserved"><i></i>Booked</span><span class="occupied"><i></i>In use now</span><span class="elapsed"><i></i>Past</span></div><div class="daily-timeline">${slots}</div><p class="fine timeline-hint">${inBooking ? 'Select a free start time for your chosen duration.' : 'Select a free slot to book a 30-minute session.'} All times Pacific.</p>`;
}
function details() {
    const c = selectedPC(), status = currentStatus(c), d = detailDate;
    const times = freeTimes(c, d, 60).slice(0, 3);
    const open = currentMinute() >= OPEN && currentMinute() < CLOSE;
    const message = status === 'occupied' ? 'Someone is using this computer now. Book a free time later.' : status === 'reserved' ? 'Booked but not in use. In-person students have priority until the current booking ends.' : 'No one is currently using this workstation.';
    return btn(icon('back', 16) + ' All computers', 'nav:find', 'quiet back') + title(c.id, c.location + ' · TEC Café') + `<div class="grid"><div class="stack"><section class="card"><div class="row"><span class="iconbox" style="width:54px;height:54px">${icon('monitor', 30)}</span>${pill(status)}</div><h2 style="margin-top:15px">${c.type}</h2><p class="status-copy">${message}</p><div class="features">${[['Displays', c.displays === 'Dual monitors' ? 'Two 24-inch monitors' : c.displays], ['Connections', 'USB-A · Headphone jack'], ['Input', 'Keyboard & mouse'], ['Location', c.location]].map(([a,b]) => `<div class="feature"><small>${a}</small><strong>${b}</strong></div>`).join('')}</div><div class="note">${icon('pin')}<div><strong>Where to find it</strong><br>${c.location}. Use the computer map to locate it.</div></div>${open && status !== 'occupied' ? `<div class="walkin-action">${btn('Simulate in-person check-in', 'walkin', 'secondary wide')}<p class="fine">Demo only · Ends by the next booked time or current booking end.</p></div>` : ''}</section><section class="card"><div class="section-head"><h2>Available games</h2><p>${c.games.length} titles · Sample game library</p></div><div class="games-list">${c.games.map(g => `<span class="game-chip"><span class="game-dot"></span>${esc(g)}</span>`).join('')}</div></section></div><section class="card"><div class="section-head"><h2>Daily availability</h2><p>8 AM – 8 PM · Pacific time</p></div><div class="row timeline-date"><button class="btn quiet" data-action="detail-day:-1" aria-label="Previous day" ${d <= today() ? 'disabled' : ''}>‹</button><strong>${dateLabel(d)}</strong><button class="btn quiet" data-action="detail-day:1" aria-label="Next day">›</button></div>${dailyTimeline(c,d)}<div class="section-head next-slots"><h2>Next available sessions</h2><p>60-minute sessions</p></div>${times.length ? `<div class="slots">${times.map(t => `<button class="slot" data-action="slot:${t}">${timeLabel(t)}<small>Available</small></button>`).join('')}</div>` : '<p class="muted fine">No 60-minute sessions remaining on this date.</p>'}${btn('Choose a date & time ' + icon('arrow',17), 'bookpc', 'primary wide')}</section></div>`;
}
function calendar() { const y = month.getFullYear(), m = month.getMonth(), days = new Date(y, m + 1, 0).getDate(), offset = (new Date(y, m, 1).getDay() + 6) % 7; return `<div class="row"><button class="btn quiet" data-action="month:-1" aria-label="Previous month">‹</button><strong>${month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong><button class="btn quiet" data-action="month:1" aria-label="Next month">›</button></div><div class="calendar">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span>${d}</span>`).join('')}${'<span></span>'.repeat(offset)}${Array.from({ length: days }, (_, i) => { const v = dateISO(new Date(y, m, i + 1)); return `<button data-action="date:${v}" ${v < today() ? 'disabled' : ''} class="${v === date ? 'chosen' : ''}" aria-label="${dateLabel(v)}" aria-pressed="${v === date}">${i + 1}</button>`; }).join('')}</div>`; }
function summary(c, d, s, l) { return `<div class="summary">${[['Workstation', c.id + ' · ' + c.type], ['Location', c.location], ['Date', dateLabel(d)], ['Time', timeLabel(s) + ' – ' + timeLabel(s + l)], ['Duration', l + ' minutes']].map(([a, b]) => `<div><span>${a}</span><strong>${esc(b)}</strong></div>`).join('')}</div>`; }
function booking() {
    const c = selectedPC(), times = freeTimes(c, date, duration, editing), valid = times.includes(start);
    return btn(icon('back',16) + ' ' + (editing ? 'My reservations' : 'Computer details'), editing ? 'nav:reservations' : 'pc:' + c.id, 'quiet back') + title(editing ? 'Modify booking' : 'Book a computer', 'Choose a future date and time.') + `<div class="grid"><section class="card"><label class="field" style="margin-bottom:20px">Workstation<select id="computer">${options(computers.map(x => [x.id, x.id + ' · ' + x.displays]), selected)}</select></label><h2>Reservation date</h2>${calendar()}<div class="formgrid"><label class="field">Start time (Pacific)<select id="start" ${times.length ? '' : 'disabled'}>${times.length ? options(times.map(t => [t,timeLabel(t)]), start) : '<option>No available times</option>'}</select></label><label class="field">Duration<select id="duration">${options([30,60,90,120].map(t => [t,t+' minutes']),duration)}</select></label></div><div class="section-head next-slots"><h2>Daily availability</h2><p>${dateLabel(date)}</p></div>${dailyTimeline(c,date,duration,true)}${valid ? `<div class="note" style="margin-top:16px">${icon('clock')}<span>Session ends at <strong>${timeLabel(start+duration)}</strong></span></div>` : '<p class="error">No valid session selected. Choose another date or duration.</p>'}</section><section class="card"><div class="section-head"><h2>Review your session</h2></div>${valid ? summary(c,date,start,duration) : '<p class="muted">Select a free session to continue.</p>'}${error ? `<p class="error" role="alert">${esc(error)}</p>` : ''}<button type="button" class="btn primary wide" data-action="confirm" ${valid ? '' : 'disabled'}>${editing ? 'Save changes' : 'Confirm reservation'}</button><details style="margin-top:15px;font-size:12px;color:var(--muted)"><summary>Reservation guidelines</summary><p style="margin-top:8px">Demo hours: 8 AM–8 PM Pacific. In-person users have priority when a booked workstation is not being used. Online bookings cannot overlap scheduled sessions. Availability and hours are simulated.</p></details></section></div>`;
}
function success() { const r = receipt; if (!r)
    return find(); const c = computers.find(x => x.id === r.pc); return `<section class="card success"><div class="check">${icon('check', 38)}</div><div class="eyebrow">You’re all set</div><h1>Reservation confirmed.</h1><p class="muted">Reference: ${esc(r.id)}</p>${summary(c, r.date, r.start, r.duration)}<div class="stack">${btn('View my reservations ' + icon('arrow', 17), 'nav:reservations', 'primary wide')}${btn('Find another computer', 'nav:find', 'secondary wide')}</div></section>`; }
function reservationCard(r) { const c = computers.find(x => x.id === r.pc); if (!c)
    return ''; const state = upcoming(r) ? 'confirmed' : r.status === 'cancelled' ? 'cancelled' : 'completed'; return `<section class="card"><div class="row"><div><div class="eyebrow">${esc(r.id)}</div><h2 style="margin-top:4px">${c.id}</h2></div>${pill(state)}</div>${summary(c, r.date, r.start, r.duration)}${state === 'confirmed' ? `<div class="row">${btn('Modify booking', 'edit:' + r.id, 'secondary')}${btn('Cancel', 'cancel:' + r.id, 'quiet danger')}</div>` : ''}</section>`; }
function reservationPage() { const up = reservations.filter(upcoming), items = (tab === 'upcoming' ? up : reservations.filter(r => !upcoming(r))).slice().sort((a, b) => dateTime(a.date, a.start) - dateTime(b.date, b.start)); return title('My reservations', 'Manage your sessions and reminders.') + `<div class="grid"><div><div class="tabs"><button data-action="tab:upcoming" class="${tab === 'upcoming' ? 'active' : ''}">Upcoming (${up.length})</button><button data-action="tab:history" class="${tab === 'history' ? 'active' : ''}">History (${reservations.length - up.length})</button></div><div class="stack">${items.length ? items.map(reservationCard).join('') : `<div class="card empty">${icon('calendar', 35)}<h3>${tab === 'upcoming' ? 'No upcoming reservations' : 'No reservation history'}</h3><p>${tab === 'upcoming' ? 'Find a workstation to get started.' : 'Completed and cancelled sessions appear here.'}</p>${tab === 'upcoming' ? `<div style="margin-top:14px">${btn('Find a computer', 'nav:find')}</div>` : ''}</div>`}</div></div><section class="card"><div class="row section-head"><div><h2>Reminders</h2><p>15 minutes before your session</p></div><span class="iconbox">${icon('bell')}</span></div><label class="switch"><input id="reminder" type="checkbox" ${reminder ? 'checked' : ''}> Email reminder preference</label><p class="muted" style="font-size:12px;margin-top:12px">Saved locally for the demo. No email is sent.</p><hr style="border:0;border-top:1px solid var(--line);margin:18px 0">${btn('Reset demo data', 'reset', 'quiet danger')}</section></div>`; }
function render() { if (page === 'login') {
    app.innerHTML = login();
    return;
} const views = { find, details, book: booking, success, reservations: reservationPage }; app.innerHTML = header() + `<main class="shell"><div class="screen">${(views[page] || find)()}</div><footer class="footer"><span>TEC Café · CSE 170</span><span>Interactive prototype · Not a live UCSD service</span></footer></main>`; }
function refreshFilters() { document.querySelector('#map').innerHTML = floorMap(); document.querySelector('#worklist').innerHTML = workstationList(); }
app.addEventListener('input', e => { if (e.target.id === 'search') {
    query = e.target.value;
    refreshFilters();
} });
app.addEventListener('change', e => { const t = e.target; switch (t.id) {
    case 'availability':
        availability = t.value;
        refreshFilters();
        break;
    case 'features':
        features = t.value;
        refreshFilters();
        break;
    case 'computer':
        selected = t.value;
        chooseValidStart();
        error = '';
        render();
        break;
    case 'start':
        start = Number(t.value);
        error = '';
        render();
        break;
    case 'duration':
        duration = Number(t.value);
        chooseValidStart();
        error = '';
        render();
        break;
    case 'reminder':
        reminder = t.checked;
        persist();
        showToast('Reminder preference saved');
        break;
} });
app.addEventListener('click', e => {
    const b = e.target.closest('[data-action]');
    if (!b || b.disabled)
        return;
    const [a, v] = b.dataset.action.split(':');
    switch (a) {
        case 'signin':
            signed = true;
            persist();
            go('find');
            break;
        case 'signout':
            signed = false;
            persist();
            go('login');
            break;
        case 'nav':
            if (v === 'book') {
                bookAt(selected);
            }
            else {
                if (v === 'reservations')
                    tab = 'upcoming';
                go(v);
            }
            break;
        case 'clear':
            query = '';
            availability = 'all';
            features = 'all';
            render();
            break;
        case 'refresh':
            render();
            showToast('Demo availability refreshed');
            break;
        case 'pc':
            openPC(v);
            break;
        case 'slot':
            bookAt(selected, Number(v), detailDate, 60);
            break;
        case 'bookpc':
            bookAt(selected, undefined, detailDate);
            break;
        case 'detail-day':
            detailDate = shiftDate(detailDate, Number(v));
            render();
            break;
        case 'timeline-book':
            bookAt(selected, Number(v), detailDate, 30);
            break;
        case 'timeline-start':
            start = Number(v); error = ''; render();
            break;
        case 'walkin':
            walkIn(selectedPC());
            break;
        case 'month':
            month = new Date(month.getFullYear(), month.getMonth() + Number(v), 1);
            render();
            break;
        case 'date':
            date = v;
            chooseValidStart();
            error = '';
            render();
            break;
        case 'confirm': {
            const c = selectedPC();
            if (!slotOK(c, date, start, duration, editing)) {
                error = 'That slot is no longer available. Choose a future, non-overlapping session (8 AM–8 PM Pacific).';
                render();
                break;
            }
            const r = { id: editing || 'TEC-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(), pc: selected, date, start, duration, status: 'confirmed' };
            reservations = reservations.filter(x => x.id !== r.id);
            reservations.push(r);
            persist();
            receipt = r;
            editing = null;
            go('success');
            break;
        }
        case 'tab':
            tab = v;
            render();
            break;
        case 'edit': {
            const r = reservations.find(x => x.id === v);
            if (!r || !upcoming(r))
                break;
            selected = r.pc;
            date = r.date;
            start = r.start;
            duration = r.duration;
            editing = r.id;
            chooseValidStart();
            month = new Date(date + 'T12:00:00');
            go('book');
            break;
        }
        case 'cancel': {
            const r = reservations.find(x => x.id === v);
            if (r && upcoming(r) && window.confirm('Cancel this reservation?')) {
                r.status = 'cancelled';
                persist();
                render();
                showToast('Reservation cancelled');
            }
            break;
        }
        case 'reset':
            if (window.confirm('Clear all reservations and restore demo preferences?')) {
                reservations = [];
                walkins = [];
                reminder = true;
                persist();
                tab = 'upcoming';
                go('reservations');
                showToast('Demo reset');
            }
            break;
    }
});
render();

// Refresh the clock continuously and availability once a minute without interrupting inputs.
let lastMinute = Math.floor(Date.now() / 60000);
setInterval(() => {
    document.querySelectorAll('[data-clock]').forEach(el => { el.textContent = clockText(); });
    const minute = Math.floor(Date.now() / 60000);
    if (minute === lastMinute || page === 'login' || !['find', 'details', 'book', 'reservations'].includes(page)) return;
    if (document.activeElement?.matches('input, select, summary')) return;
    lastMinute = minute;
    if (page === 'book' && !slotOK(selectedPC(), date, start, duration, editing)) {
        if (start !== null) error = 'Your selected time has passed. Please review the updated selection.';
        chooseValidStart();
    }
    if (page === 'details' && detailDate < today()) detailDate = today();
    render();
}, 1000);
