(() => {
  const ALL = (window.RSR_CHAPTERS || [])
    .filter(ch => !ch.story.startsWith('Who Templar Hunt'))
    .map(ch => ({
      ...ch,
      imgSrc: ch.img ? `../${ch.img}` : null,
      pov: (ch.pov || []).map(p => ({ ...p, imgSrc: p.img ? `../${p.img}` : null })),
      featured: (ch.featured || []).map(f => ({ ...f, imgSrc: f.img ? `../${f.img}` : null }))
    }));

  const CODEX_INFO = {
    'Codex Somniantium': {
      icon: '🌙',
      banner: '<strong>Codex Somniantium</strong> contains 20 dream-rhythmed fragments, Memory Recalls, and flash-forwards (including future-era moments) that <strong>may contain spoilers</strong> for <em>RSR - Bloodtiger</em>.'
    },
    'Codex Lucentium': {
      icon: '☀️',
      banner: '<strong>Codex Lucentium</strong> contains 9 side Illuminations—including undeciphered entries and later-arc regions like <em>The Indigo</em>—that <strong>may contain spoilers</strong> for <em>RSR - Bloodtiger</em>.'
    }
  };

  const ERA_META = [
    { id: 'all', label: 'All Eras' },
    { id: '0012', label: '0012 · Caisteal' },
    { id: '0030', label: '0030 · The Bore' },
    { id: '0031', label: '0031 · The Tower' },
    { id: '0032', label: '0032 · Bethany' },
    { id: '0040', label: '0040 · Danje & Silver Slayer' },
    { id: '0041', label: '0041 · Tier & Crash Site' },
    { id: 'undated', label: 'Undated · Codices & Side' }
  ];

  const ERA_TITLES = {
    '0012': 'Year 0012 · Caisteal & Birch',
    '0030': 'Year 0030 · The Bore',
    '0031': 'Year 0031 · Madora Bay & Tisiphone Tower',
    '0032': 'Year 0032 · Bethany',
    '0040': 'Year 0040 · Quall, Danje & Silver Slayer',
    '0041': 'Year 0041 · Tier & Crash Site',
    'undated': 'Undated · Codices & Side Stories'
  };

  const STORY_TABS = [
    { id: 'all', label: 'All Canon' },
    { id: 'RSR - Bloodtiger', label: 'RSR - Bloodtiger' },
    { id: 'Codex Somniantium', label: 'Codex Somniantium', gated: true },
    { id: 'Codex Lucentium', label: 'Codex Lucentium', gated: true },
    { id: 'Short Side Stories', label: 'Side Stories' }
  ];

  const state = {
    order: 'story',       // 'story' | 'chrono'
    view: 'grid',         // 'grid' | 'timeline'
    story: 'all',
    era: 'all',
    character: 'all',
    focusScope: 'all',    // 'all' (POV + Featured) | 'pov' (POV Lead Only)
    location: 'all',
    search: '',
    unlockedCodices: {
      'Codex Somniantium': false,
      'Codex Lucentium': false
    },
    codexClicks: {
      'Codex Somniantium': 0,
      'Codex Lucentium': 0
    },
    pendingCodex: null,
    modalId: null
  };

  const els = {
    orderStoryBtn: document.getElementById('orderStoryBtn'),
    orderChronoBtn: document.getElementById('orderChronoBtn'),
    viewGridBtn: document.getElementById('viewGridBtn'),
    viewTimelineBtn: document.getElementById('viewTimelineBtn'),
    eraStrip: document.getElementById('eraStrip'),
    storyTabs: document.getElementById('storyTabs'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    locationSelect: document.getElementById('locationSelect'),
    scopeAllBtn: document.getElementById('scopeAllBtn'),
    scopePovBtn: document.getElementById('scopePovBtn'),
    characterPills: document.getElementById('characterPills'),
    resultsSummary: document.getElementById('resultsSummary'),
    resetBtn: document.getElementById('resetBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    chaptersRoot: document.getElementById('chaptersRoot'),
    emptyState: document.getElementById('emptyState'),
    statCanonCount: document.getElementById('statCanonCount'),
    statShowingCount: document.getElementById('statShowingCount'),
    guideToggleBtn: document.getElementById('guideToggleBtn'),
    guideDrawer: document.getElementById('guideDrawer'),
    randomBtn: document.getElementById('randomBtn'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalCrumb: document.getElementById('modalCrumb'),
    modalBody: document.getElementById('modalBody'),
    modalPrevBtn: document.getElementById('modalPrevBtn'),
    modalNextBtn: document.getElementById('modalNextBtn'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    spoilerBackdrop: document.getElementById('spoilerBackdrop'),
    spoilerTitle: document.getElementById('spoilerTitle'),
    spoilerBanner: document.getElementById('spoilerBanner'),
    spoilerCloseBtn: document.getElementById('spoilerCloseBtn'),
    spoilerCancelBtn: document.getElementById('spoilerCancelBtn'),
    spoilerConfirmBtn: document.getElementById('spoilerConfirmBtn')
  };

  function isCodexLocked(storyName) {
    return Object.prototype.hasOwnProperty.call(state.unlockedCodices, storyName) && !state.unlockedCodices[storyName];
  }

  function formatDate(d) {
    if (!d) return 'Undated';
    const [y, m, day] = d.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const mon = months[Math.max(0, parseInt(m, 10) - 1)] || m;
    return `${mon} ${parseInt(day, 10)}, ${y}`;
  }

  function canonTagHtml(canon) {
    if (canon === 'Canon') return `<span class="tag-canon">Canon</span>`;
    if (canon === 'Canon Adjacent') return `<span class="tag-adj">Canon Adjacent</span>`;
    if (canon === 'PENDING REVIEW') return `<span class="tag-chrono">Undeciphered</span>`;
    return `<span class="tag-non">${canon}</span>`;
  }

  function basePool() {
    return ALL.filter(ch => !isCodexLocked(ch.story));
  }

  function getFilteredSorted() {
    const q = state.search.trim().toLowerCase();
    let list = basePool().filter(ch => {
      if (state.story !== 'all' && ch.story !== state.story) return false;
      if (state.era !== 'all') {
        if (state.era === 'undated' && ch.year) return false;
        if (state.era !== 'undated' && ch.year !== state.era) return false;
      }
      if (state.location !== 'all') {
        if (!ch.locations.some(l => l.name === state.location)) return false;
      }
      if (state.character !== 'all') {
        const hasPov = ch.pov.some(p => p.name === state.character);
        const hasFeat = ch.featured.some(f => f.name === state.character);
        if (state.focusScope === 'pov' ? !hasPov : !(hasPov || hasFeat)) return false;
      }
      if (q) {
        const hay = [
          ch.title, ch.story, ch.date || '', ch.csType || '', ch.canon,
          ...ch.pov.map(p => p.name),
          ...ch.featured.map(f => f.name),
          ...ch.locations.map(l => l.name)
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.order === 'chrono') {
      list.sort((a, b) => {
        if (a.date && b.date) {
          return a.date.localeCompare(b.date) || a.storyGroup - b.storyGroup || a.storySeq - b.storySeq;
        }
        if (a.date && !b.date) return -1;
        if (!a.date && b.date) return 1;
        return a.storyGroup - b.storyGroup || a.storySeq - b.storySeq;
      });
    } else {
      list.sort((a, b) => a.storyGroup - b.storyGroup || a.storySeq - b.storySeq || a.title.localeCompare(b.title));
    }
    return list;
  }

  function populateLocations() {
    const names = [...new Set(ALL.flatMap(ch => ch.locations.map(l => l.name)))].sort();
    els.locationSelect.innerHTML = `<option value="all">All Locations (${names.length})</option>` +
      names.map(n => `<option value="${n}">${n}</option>`).join('');
    els.locationSelect.value = state.location;
  }

  function renderEraStrip() {
    els.eraStrip.innerHTML = ERA_META.map(e => `
      <button class="era-chip ${state.era === e.id ? 'is-active' : ''}" data-era="${e.id}" type="button">
        ${e.label}
      </button>
    `).join('');
    els.eraStrip.querySelectorAll('[data-era]').forEach(btn => {
      btn.onclick = () => {
        state.era = btn.dataset.era;
        render();
      };
    });
  }

  function renderStoryTabs() {
    const activePool = basePool();
    els.storyTabs.innerHTML = STORY_TABS.map(t => {
      if (t.gated && isCodexLocked(t.id)) {
        const total = ALL.filter(c => c.story === t.id).length;
        return `
          <button class="story-tab is-locked" data-locked-codex="${t.id}" type="button" title="${t.label} — locked (contains potential spoilers)">
            🔒 ${t.label}<span class="tab-count">${total}</span>
          </button>
        `;
      }
      const count = t.id === 'all' ? activePool.length : ALL.filter(c => c.story === t.id).length;
      const prefix = t.gated ? `${CODEX_INFO[t.id].icon} ` : '';
      return `
        <button class="story-tab ${state.story === t.id ? 'is-active' : ''}" data-story="${t.id}" type="button">
          ${prefix}${t.label}<span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');

    els.storyTabs.querySelectorAll('[data-story]').forEach(btn => {
      btn.onclick = () => {
        state.story = btn.dataset.story;
        render();
      };
    });

    els.storyTabs.querySelectorAll('[data-locked-codex]').forEach(btn => {
      btn.onclick = () => {
        const codex = btn.dataset.lockedCodex;
        state.codexClicks[codex] = (state.codexClicks[codex] || 0) + 1;
        if (state.codexClicks[codex] === 1) {
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
          return;
        }
        openSpoilerModal(codex);
      };
    });
  }

  function renderCharacterPills() {
    const pool = basePool().filter(ch => state.story === 'all' || ch.story === state.story);
    const map = new Map();
    for (const ch of pool) {
      const list = state.focusScope === 'pov' ? ch.pov : [...ch.pov, ...ch.featured];
      const seen = new Set();
      for (const person of list) {
        if (seen.has(person.name)) continue;
        seen.add(person.name);
        const cur = map.get(person.name) || { ...person, count: 0 };
        cur.count += 1;
        map.set(person.name, cur);
      }
    }
    const sorted = [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    els.characterPills.innerHTML = `
      <button class="char-pill ${state.character === 'all' ? 'is-active' : ''}" data-char="all" type="button" style="padding-left:10px;">
        <span>Everyone</span>
        <span class="tab-count">${pool.length}</span>
      </button>
    ` + sorted.map(c => {
      const av = c.imgSrc
        ? `<img src="${c.imgSrc}" alt="${c.name}" />`
        : `<span class="char-fallback">${c.name.slice(0, 2).toUpperCase()}</span>`;
      return `
        <button class="char-pill ${state.character === c.name ? 'is-active' : ''}" data-char="${c.name}" type="button">
          ${av}
          <span>${c.name}</span>
          <span class="tab-count">${c.count}</span>
        </button>
      `;
    }).join('');

    els.characterPills.querySelectorAll('[data-char]').forEach(btn => {
      btn.onclick = () => {
        state.character = btn.dataset.char;
        render();
      };
    });
  }

  function renderCardHtml(ch) {
    const topLeft = state.order === 'chrono'
      ? (ch.chronoOrder ? `CHRONO #${String(ch.chronoOrder).padStart(2, '0')}` : 'UNDATED')
      : `${ch.storyOrderLabel}`;
    const topRight = ch.date ? formatDate(ch.date) : (ch.csType || ch.canon);
    const povChips = ch.pov.map(p => `
      <span class="mini-chip pov">
        ${p.imgSrc ? `<img class="avatar-xs" src="${p.imgSrc}" alt="${p.name}" style="width:14px;height:14px;" />` : ''}
        POV: ${p.name}
      </span>
    `).join('');
    const featNames = ch.featured.filter(f => !ch.pov.some(p => p.id === f.id)).slice(0, 2);
    const featChips = featNames.map(f => `<span class="mini-chip">${f.name}</span>`).join('');
    const locChips = ch.locations.slice(0, 2).map(l => `<span class="mini-chip loc">📍 ${l.name}</span>`).join('');

    return `
      <button class="chapter-card" data-open="${ch.id}" type="button">
        <div class="card-media">
          ${ch.imgSrc
            ? `<img src="${ch.imgSrc}" alt="${ch.title}" loading="lazy" />`
            : `<div class="media-placeholder"><span>${ch.story}</span></div>`
          }
          <span class="badge-tl">${topLeft}</span>
          <span class="badge-tr">${topRight}</span>
          ${state.order === 'chrono' && ch.story === 'RSR - Bloodtiger'
            ? `<span class="badge-bl">Story: ${ch.storyOrderLabel}</span>`
            : ''}
        </div>
        <div class="card-content">
          <div class="card-story">${ch.story}</div>
          <h3 class="card-title">${ch.title}</h3>
          <div class="card-chips">
            ${povChips}
            ${featChips}
            ${locChips}
          </div>
        </div>
      </button>
    `;
  }

  function renderSpineItemHtml(ch) {
    const povChips = ch.pov.map(p => `
      <span class="mini-chip pov">
        ${p.imgSrc ? `<img class="avatar-xs" src="${p.imgSrc}" alt="${p.name}" style="width:14px;height:14px;" />` : ''}
        POV: ${p.name}
      </span>
    `).join('');
    const featChips = ch.featured.filter(f => !ch.pov.some(p => p.id === f.id)).map(f => `<span class="mini-chip">${f.name}</span>`).join('');
    const locChips = ch.locations.map(l => `<span class="mini-chip loc">📍 ${l.name}</span>`).join('');

    return `
      <button class="spine-item" data-open="${ch.id}" type="button">
        <span class="spine-dot" aria-hidden="true"></span>
        <div class="spine-thumb">
          ${ch.imgSrc
            ? `<img src="${ch.imgSrc}" alt="${ch.title}" loading="lazy" />`
            : `<div class="media-placeholder"><span>${ch.story}</span></div>`
          }
        </div>
        <div>
          <div class="spine-meta-top">
            <span class="tag-chrono">${ch.date ? formatDate(ch.date) : 'Undated'}</span>
            <span class="mono-dim">${ch.story} · Story ${ch.storyOrderLabel}</span>
            ${ch.chronoOrder ? `<span class="mono-dim">· Chrono #${ch.chronoOrder}</span>` : ''}
            ${canonTagHtml(ch.canon)}
          </div>
          <h3 class="card-title" style="font-size:16px; margin-bottom:8px;">${ch.title}</h3>
          <div class="card-chips">
            ${povChips}
            ${featChips}
            ${locChips}
          </div>
        </div>
      </button>
    `;
  }

  function groupItems(items) {
    const groups = new Map();
    for (const ch of items) {
      const key = state.order === 'chrono'
        ? (ch.year || 'undated')
        : ch.story;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(ch);
    }
    return [...groups.entries()].map(([key, list]) => ({
      title: state.order === 'chrono' ? (ERA_TITLES[key] || `Year ${key}`) : key,
      items: list
    }));
  }

  function openModal(id) {
    const items = getFilteredSorted();
    const idx = items.findIndex(c => c.id === id);
    const ch = (idx >= 0 ? items[idx] : ALL.find(c => c.id === id));
    if (!ch) return;
    state.modalId = ch.id;

    els.modalPrevBtn.disabled = idx <= 0;
    els.modalNextBtn.disabled = idx < 0 || idx >= items.length - 1;
    els.modalPrevBtn.onclick = () => idx > 0 && openModal(items[idx - 1].id);
    els.modalNextBtn.onclick = () => idx < items.length - 1 && openModal(items[idx + 1].id);

    els.modalCrumb.textContent = `${ch.story.toUpperCase()} · STORY ${ch.storyOrderLabel}${ch.chronoOrder ? ` · CHRONO #${ch.chronoOrder}` : ''}`;

    const povHtml = ch.pov.length
      ? ch.pov.map(p => `
          <button class="char-pill" data-modal-char="${p.name}" type="button">
            ${p.imgSrc ? `<img src="${p.imgSrc}" alt="${p.name}" />` : ''}
            <span>${p.name}</span>
          </button>
        `).join('')
      : `<span class="mono-dim">No single POV assigned</span>`;

    const featHtml = ch.featured.length
      ? ch.featured.map(f => `
          <button class="char-pill" data-modal-char="${f.name}" type="button">
            ${f.imgSrc ? `<img src="${f.imgSrc}" alt="${f.name}" />` : `<span class="char-fallback">${f.name.slice(0,2).toUpperCase()}</span>`}
            <span>${f.name}</span>
          </button>
        `).join('')
      : `<span class="mono-dim">None tagged</span>`;

    const locHtml = ch.locations.length
      ? ch.locations.map(l => `<button class="era-chip" data-modal-loc="${l.name}" type="button">📍 ${l.name}</button>`).join('')
      : `<span class="mono-dim">Unspecified</span>`;

    els.modalBody.innerHTML = `
      ${ch.imgSrc ? `<img class="modal-hero-img" src="${ch.imgSrc}" alt="${ch.title}" />` : ''}
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:6px;">
        <span class="tag-chrono">${ch.date ? formatDate(ch.date) : 'Undated'}</span>
        ${canonTagHtml(ch.canon)}
        ${ch.csType ? `<span class="mini-chip">${ch.csType}</span>` : ''}
      </div>
      <h2 id="modalTitle" class="modal-title">${ch.title}</h2>

      <div class="modal-dual-grid">
        <div class="modal-box">
          <div class="modal-box-label">Story Version Position</div>
          <strong>${ch.story} · ${ch.storyOrderLabel}</strong>
        </div>
        <div class="modal-box">
          <div class="modal-box-label">Chronological Version Position</div>
          <strong>${ch.chronoOrder ? `Chrono #${ch.chronoOrder} (${formatDate(ch.date)})` : 'Outside Dated Timeline'}</strong>
        </div>
      </div>

      <div class="modal-box" style="margin-bottom:12px;">
        <div class="modal-box-label">POV Lead (Click to filter)</div>
        <div class="character-pills">${povHtml}</div>
      </div>

      <div class="modal-box" style="margin-bottom:12px;">
        <div class="modal-box-label">Featured Characters (Click to filter)</div>
        <div class="character-pills">${featHtml}</div>
      </div>

      <div class="modal-box" style="margin-bottom:18px;">
        <div class="modal-box-label">Locations (Click to filter)</div>
        <div class="pill-row" style="display:flex;flex-wrap:wrap;gap:6px;">${locHtml}</div>
      </div>

      <div style="display:flex; justify-content:flex-end;">
        <a class="btn-primary" href="${ch.url}" target="_blank" rel="noreferrer">Read Chapter in Notion ↗</a>
      </div>
    `;

    els.modalBody.querySelectorAll('[data-modal-char]').forEach(b => {
      b.onclick = () => {
        state.character = b.dataset.modalChar;
        state.focusScope = 'all';
        closeModal();
        render();
      };
    });
    els.modalBody.querySelectorAll('[data-modal-loc]').forEach(b => {
      b.onclick = () => {
        state.location = b.dataset.modalLoc;
        els.locationSelect.value = state.location;
        closeModal();
        render();
      };
    });

    els.modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    state.modalId = null;
  }

  function openSpoilerModal(codexName) {
    state.pendingCodex = codexName;
    const info = CODEX_INFO[codexName];
    els.spoilerTitle.textContent = `Unlock ${codexName}?`;
    els.spoilerBanner.innerHTML = info ? info.banner : 'This section may contain spoilers.';
    els.spoilerConfirmBtn.textContent = `I Understand — Enable ${codexName}`;
    els.spoilerBackdrop.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeSpoilerModal() {
    els.spoilerBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    state.pendingCodex = null;
  }

  function render() {
    els.orderStoryBtn.classList.toggle('is-active', state.order === 'story');
    els.orderChronoBtn.classList.toggle('is-active', state.order === 'chrono');
    els.viewGridBtn.classList.toggle('is-active', state.view === 'grid');
    els.viewTimelineBtn.classList.toggle('is-active', state.view === 'timeline');
    els.scopeAllBtn.classList.toggle('is-active', state.focusScope === 'all');
    els.scopePovBtn.classList.toggle('is-active', state.focusScope === 'pov');
    els.clearSearchBtn.hidden = !state.search;

    renderEraStrip();
    renderStoryTabs();
    renderCharacterPills();

    const items = getFilteredSorted();
    const pool = basePool();
    els.statCanonCount.textContent = pool.length;
    els.statShowingCount.textContent = items.length;

    const hasActiveFilter = state.story !== 'all' || state.era !== 'all' || state.character !== 'all' || state.location !== 'all' || state.search.trim() !== '';
    els.resetBtn.hidden = !hasActiveFilter;
    els.resultsSummary.textContent = `Showing ${items.length} of ${pool.length} unlocked entries · Ordered by ${state.order === 'story' ? 'Story Version' : 'Chronological Version'}`;

    if (!items.length) {
      els.chaptersRoot.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    const groups = groupItems(items);
    els.chaptersRoot.innerHTML = groups.map(g => `
      <section class="group-section">
        <div class="group-header">
          <h2 class="group-title">${g.title}</h2>
          <span class="mono-dim">${g.items.length} ${g.items.length === 1 ? 'entry' : 'entries'}</span>
        </div>
        ${state.view === 'grid'
          ? `<div class="archive-grid">${g.items.map(renderCardHtml).join('')}</div>`
          : `<div class="timeline-spine">${g.items.map(renderSpineItemHtml).join('')}</div>`
        }
      </section>
    `).join('');

    els.chaptersRoot.querySelectorAll('[data-open]').forEach(el => {
      el.onclick = () => openModal(el.dataset.open);
    });
  }

  function resetFilters() {
    state.story = 'all';
    state.era = 'all';
    state.character = 'all';
    state.focusScope = 'all';
    state.location = 'all';
    state.search = '';
    els.searchInput.value = '';
    els.locationSelect.value = 'all';
    render();
  }

  els.orderStoryBtn.onclick = () => { state.order = 'story'; render(); };
  els.orderChronoBtn.onclick = () => { state.order = 'chrono'; render(); };
  els.viewGridBtn.onclick = () => { state.view = 'grid'; render(); };
  els.viewTimelineBtn.onclick = () => { state.view = 'timeline'; render(); };
  els.scopeAllBtn.onclick = () => { state.focusScope = 'all'; render(); };
  els.scopePovBtn.onclick = () => { state.focusScope = 'pov'; render(); };
  els.locationSelect.onchange = e => { state.location = e.target.value; render(); };
  els.searchInput.oninput = e => { state.search = e.target.value; render(); };
  els.clearSearchBtn.onclick = () => { state.search = ''; els.searchInput.value = ''; render(); };
  els.resetBtn.onclick = resetFilters;
  els.emptyResetBtn.onclick = resetFilters;

  els.spoilerCloseBtn.onclick = closeSpoilerModal;
  els.spoilerCancelBtn.onclick = closeSpoilerModal;
  els.spoilerBackdrop.onclick = e => { if (e.target === els.spoilerBackdrop) closeSpoilerModal(); };
  els.spoilerConfirmBtn.onclick = () => {
    if (state.pendingCodex) {
      state.unlockedCodices[state.pendingCodex] = true;
      state.story = state.pendingCodex;
    }
    closeSpoilerModal();
    render();
  };

  els.guideToggleBtn.onclick = () => {
    const open = els.guideDrawer.hidden;
    els.guideDrawer.hidden = !open;
    els.guideToggleBtn.setAttribute('aria-expanded', String(open));
  };

  els.randomBtn.onclick = () => {
    const list = getFilteredSorted();
    if (list.length) openModal(list[Math.floor(Math.random() * list.length)].id);
  };

  els.modalCloseBtn.onclick = closeModal;
  els.modalBackdrop.onclick = e => { if (e.target === els.modalBackdrop) closeModal(); };
  document.addEventListener('keydown', e => {
    if (!els.spoilerBackdrop.hidden && e.key === 'Escape') {
      closeSpoilerModal();
      return;
    }
    if (els.modalBackdrop.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && !els.modalPrevBtn.disabled) els.modalPrevBtn.click();
    if (e.key === 'ArrowRight' && !els.modalNextBtn.disabled) els.modalNextBtn.click();
  });

  populateLocations();
  render();
})();
