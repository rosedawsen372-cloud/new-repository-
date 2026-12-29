/* Liza Health Care — Main Frontend Application */
(() => {
  const CFG = window.LizaConfig;
  const Store = window.LizaStore;
  const T = CFG.T;
  const F = CFG.F;
  const STAT = CFG.STAT;

  const $ = s => document.querySelector(s);
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

  let db;
  let L = 0;
  let staffUser = null;
  let staffProfile = null;
  let tab = 'over';
  let draft = null;
  let arm = '';
  let supaState = 'idle';
  let supaDepts = [];
  let supaDocs = null;
  let supaSite = null;
  let supaBookings = null;
  let supaRevs = null;

  const isAdmin = () => Boolean(staffProfile && staffProfile.is_active && staffProfile.role === 'admin');
  const isReception = () => Boolean(staffProfile && staffProfile.is_active && staffProfile.role === 'reception');
  const isStaff = () => isAdmin() || isReception();

  function load() {
    db = Store.load(db);
    if (supaDocs) db.doctors = supaDocs;
    if (supaSite) db.site = supaSite;
    if (supaBookings) db.bookings = supaBookings;
    if (supaRevs) db.reviews = supaRevs;
  }

  function save() {
    return Store.save(db, () => toast(t('e_store')));
  }

  let dark = false;
  try {
    const v = localStorage.getItem(CFG.THEME_KEY);
    dark = v ? v === 'dark' : !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  } catch (e) {}

  const theme = () => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  };
  theme();

  load();
  try { L = +localStorage.getItem(CFG.LANG_KEY) || 0; } catch (e) {}

  const t = k => (T[k] ? T[k][L] : k);
  const S = k => E(db.site[k][L]);
  const lines = k => db.site[k][L].split('\n').filter(x => x.trim());
  const iso = (d = new Date()) =>
    d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const loc = () => (L ? 'bn-BD' : 'en-GB');
  const dname = n => new Date(2026, 1, 1 + n).toLocaleDateString(loc(), { weekday: 'short' });
  const money = n => '৳' + Number(n).toLocaleString(loc());
  const clock = s => {
    const [h, m] = s.trim().split(':');
    return new Date(2026, 0, 1, h, m).toLocaleTimeString(L ? 'bn-BD' : 'en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  const sess = s => s.split('-').map(clock).join(' – ');
  const sessions = d => d.hours.split(',').map(x => x.trim());
  const digits = s => s.replace(/[০-৯]/g, c => '০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[\s-]/g, '').replace(/^\+?88/, '');
  const ST = '<span class="stars">★★★★★</span>';
  const num = (n, d = 0) => n.toLocaleString(loc(), { minimumFractionDigits: d, maximumFractionDigits: d });
  const stars = id => {
    const a = db.reviews.filter(x => x.ok && (!id || x.doc === id));
    const base = id ? 20 : 160;
    const n = base + a.length;
    return `${ST} <b>${num((4.9 * base + a.reduce((acc, x) => acc + x.r, 0)) / n, 1)}</b> (${num(n)} ${t('nrev')})`;
  };
  const left = (d, date, x) =>
    (d.cap || 20) - db.bookings.filter(b => b.doc === d.id && b.date === date && b.sess === x && b.status !== 'Cancelled').length;
  const btn = (a, k, c = '', v = '') => `<button class="${c}" data-a="${a}" data-v="${E(v)}">${t(k)}</button>`;

  function toast(m) {
    const n = document.createElement('div');
    n.className = 'toast';
    n.setAttribute('role', 'status');
    n.textContent = m;
    document.body.append(n);
    setTimeout(() => n.remove(), 3500);
  }

  const pic = d =>
    `<div class="pic">${
      d.photo
        ? `<img src="${E(d.photo)}" alt="${E(d.name[L])}">`
        : '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="30" r="19"/><path d="M10 100c2-32 18-45 40-45s38 13 40 45z"/><path d="M38 58l12 22 12-22" fill="#fff"/></svg>'
    }</div>`;

  const card = d =>
    `<article class="card">${pic(d)}<h3>${E(d.name[L])}</h3><div>${E(d.deg)}</div><b>${E(d.dept[L])}</b><p>${t('fee')}: <b>${money(d.fee)}</b><br>${d.days.map(dname).join(', ')}<br>${sessions(d).map(sess).join(', ')}<br>${stars(d.id)}</p><div class="row">${btn('profile', 'view', 'soft', d.id)}${btn('book', 'book', '', d.id)}</div></article>`;

  const pairs = k =>
    lines(k)
      .map(x => {
        const [a, ...b] = x.split('|');
        return `<div class="card"><h3>${E(a)}</h3><p>${E(b.join('|'))}</p></div>`;
      })
      .join('');

  const view = () => location.hash.slice(1) || 'home';

  function header() {
    return `<header><nav class="wrap"><div class="logo" data-a="go" data-v="home">${
      db.site.logo ? `<img src="${E(db.site.logo)}" alt="">` : '<span class="mark">+</span>'
    }${S('cname')}</div><div class="links">${[
      ['home', 'home'],
      ['about', 'about'],
      ['docs', 'doctors'],
      ['serv', 'services'],
      ['contact', 'contact']
    ]
      .map(([k, v]) => btn('go', k, 'ghost', v))
      .join('')}${btn('go', 'book', 'mb', 'doctors')}${btn('go', 'recep', 'ghost mb', 'reception')}${btn('go', 'admin', 'ghost mb', 'admin')}${btn('mine', 'mine', 'ghost mb')}</div><button class="soft ic" data-a="theme" aria-label="${t('theme')}">${
      dark ? '☀️' : '🌙'
    }</button><button class="soft" data-a="lang">${L ? 'English' : 'বাংলা'}</button>${btn('emg', 'emg', 'red')}${btn('go', 'book', 'bk', 'doctors')}<button class="menu soft" data-a="menu" aria-label="Menu">☰</button></nav></header>`;
  }

  const docStatusBanner = () =>
    supaState === 'loading'
      ? `<p class="soft demo-note">${t('loading_docs')}</p>`
      : supaState === 'unconfigured'
        ? `<p class="soft demo-note">${t('supa_unconfigured')}</p>`
        : supaState === 'error'
          ? `<p class="soft demo-note err">${t('supa_err')}</p>`
          : '';

  function home() {
    const s = db.site;
    const tel = s.phone ? `<a href="tel:${E(s.phone)}">${E(s.phone)}</a>` : t('unset');
    return `<section class="hero"><div class="wrap"><div><h1>${S('headline')}</h1><p>${S('intro')}</p><p>${stars()}<small class="demo">${t('demo')}</small></p><div class="center">${btn('go', 'book', 'big', 'doctors')}</div></div><div class="photo">${
      s.hero
        ? `<img src="${E(s.hero)}" alt="">`
        : '<svg viewBox="0 0 200 200" width="70%" fill="#A8DED5" aria-hidden="true"><path d="M75 20h50v55h55v50h-55v55H75v-55H20V75h55z" opacity=".35"/><path d="M15 105h50l12-35 22 70 18-48 10 13h58" fill="none" stroke="#fff" stroke-width="6"/></svg>'
    }</div></div></section>
<section id="about" class="wrap"><h2>${t('about')}</h2><p style="max-width:70ch;font-size:1.15rem">${S('abouttext')}</p></section>
<section id="services" class="wrap"><h2>${t('serv')}</h2><div class="grid">${pairs('services')}</div></section>
<section class="wrap"><h2>${t('docs')}</h2>${docStatusBanner()}<div class="grid">${db.doctors.filter(d => d.active).slice(0, 4).map(card).join('')}</div><p class="center" style="margin-top:24px">${btn('go', 'docs', '', 'doctors')}</p></section>
<section class="band"><div class="wrap"><h2>${t('why')}</h2><div class="grid">${pairs('whys')}</div></div></section>
<section class="wrap"><h2>${t('rev')}</h2><div class="grid">${lines('reviews')
      .map(x => {
        const [a, ...b] = x.split('|');
        return `<div class="card">${ST}<p>${E(b.join('|'))}</p><b>${E(a)}</b></div>`;
      })
      .join('')}${db.reviews
      .filter(x => x.ok)
      .map(x => `<div class="card"><span class="stars">${'★'.repeat(x.r)}</span><p>${E(x.text)}</p><b>${E(x.name)}</b></div>`)
      .join('')}</div><p>${t('demo')}</p>${btn('review', 'write')}</section>
<section id="contact" class="wrap"><div class="grid"><div class="card"><h3>${t('hours')}</h3>${lines('open')
      .map(x => `<p>${E(x)}</p>`)
      .join('')}</div><div class="card"><h3>${t('contact')}</h3><p>${t('phone')}: ${tel}</p><p>${E(s.email)}</p></div><div class="card"><h3>${t('loc')}</h3><p>${S('address')}</p><a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      s.address[0]
    )}">${t('map')}</a></div></div></section>`;
  }

  function footer() {
    return `<footer class="band" style="padding:36px 0"><div class="wrap"><h3>${S('cname')}</h3><p>${S('address')}</p><div class="row">${btn('go', 'recep', 'soft', 'reception')}${btn('go', 'admin', 'soft', 'admin')}${btn('mine', 'mine', 'soft')}</div><p style="margin-top:16px">${t('demo')}</p></div></footer>`;
  }

  const opts = (a, l = x => t(x)) =>
    `<option value="">${t('all')}</option>` + a.map(x => `<option value="${E(x)}">${E(l(x))}</option>`).join('');
  const field = (id, k, h) => `<label>${t(k)}${h || `<input id="${id}" data-q>`}</label>`;

  function directory() {
    const depts = supaDepts.length
      ? supaDepts.map(d => d.name_en)
      : [...new Set(db.doctors.filter(d => d.active).map(d => d.dept[0]))];
    const deptLabel = x => {
      const sd = supaDepts.find(d => d.name_en === x);
      if (sd) return L ? sd.name_bn : sd.name_en;
      return db.doctors.find(d => d.dept[0] === x)?.dept[L] || x;
    };
    return `<section class="wrap"><h1>${t('docs')}</h1>${docStatusBanner()}<div class="filters">${field('fname', 'name')}${field(
      'fdept',
      'dept',
      `<select id="fdept" data-q>${opts(depts, deptLabel)}</select>`
    )}${field('fday', 'day', `<select id="fday" data-q>${opts([6, 0, 1, 2, 3, 4, 5], dname)}</select>`)}</div>${btn(
      'clear',
      'clear',
      'soft'
    )}<div class="grid" id="list" style="margin-top:20px"></div></section>`;
  }

  function sheet() {
    const roBadge = !isAdmin() ? `<p class="soft demo-note">${t('view_only')}</p>` : '';
    return `<h2>${t('recep')}</h2>${roBadge}<div class="filters"><input id="bs" data-q placeholder="${t('search')}" aria-label="${t(
      'search'
    )}"><select id="bd" data-q aria-label="${t('doctor')}">${opts(
      db.doctors.map(d => d.id),
      i => db.doctors.find(d => d.id === i).name[L]
    )}</select><input id="bt" type="date" data-q aria-label="${t('date')}"><select id="bse" data-q aria-label="${t('sess')}">${opts(
      [...new Set(db.bookings.map(b => b.sess))],
      sess
    )}</select><select id="bst" data-q aria-label="${t('status')}">${opts(STAT)}</select></div><div class="row" style="margin-bottom:12px">${btn(
      'refresh',
      'refresh'
    )}${btn('csv', 'csv', 'soft')}${btn('print', 'print', 'soft')}${btn('clear', 'clear', 'soft')}</div><div class="scroll" id="list"></div>`;
  }

  const val = id => $('#' + id)?.value || '';

  function rows() {
    const s = val('bs').toLowerCase();
    return db.bookings
      .filter(
        b =>
          (!s || (b.name + b.phone + b.id).toLowerCase().includes(s)) &&
          (!val('bd') || b.doc === val('bd')) &&
          (!val('bt') || b.date === val('bt')) &&
          (!val('bse') || b.sess === val('bse')) &&
          (!val('bst') || b.status === val('bst'))
      )
      .sort((a, b) => a.date.localeCompare(b.date) || a.doc.localeCompare(b.doc) || a.serial - b.serial);
  }

  const HEAD = ['serial', 'bid', 'pname', 'phone', 'age2', 'doctor', 'date', 'sess', 'booked', 'status'];
  const cells = b => [
    String(b.serial).padStart(3, '0'),
    b.id,
    b.name,
    b.phone,
    b.age,
    b.dname[L],
    b.date,
    sess(b.sess),
    new Date(b.at).toLocaleString(L ? 'bn-BD' : 'en-US', { dateStyle: 'medium', timeStyle: 'short', hour12: true })
  ];

  function fill() {
    const el = $('#list');
    if (!el) return;
    if ($('#fname')) {
      const s = val('fname').toLowerCase();
      const a = db.doctors.filter(
        d =>
          d.active &&
          d.name.join(' ').toLowerCase().includes(s) &&
          (!val('fdept') || d.dept[0] === val('fdept')) &&
          (!val('fday') || d.days.includes(+val('fday')))
      );
      el.innerHTML = a.map(card).join('') || `<p class="card">${t('none')}</p>`;
      return;
    }
    const readOnly = !isAdmin();
    const a = rows();
    el.innerHTML = a.length
      ? `<table><tr>${HEAD.map(k => `<th>${t(k)}</th>`).join('')}${readOnly ? '' : '<th></th>'}</tr>${a
          .map(
            b =>
              `<tr>${cells(b)
