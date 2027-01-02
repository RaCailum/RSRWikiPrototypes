(() => {
  const LENSES = {
    pairing: {
      hud: 'LENS: SHARD ↔ BLOODTIGER',
      pillText: 'Core Pairing · Book 1 Backbone',
      pillClass: 'pill-crimson',
      title: 'The Core Distinction: Shard of Jethro ⇄ Bloodtiger',
      body: 'Think of the pair like <strong>Infection vs. Altered State</strong>. The <strong>Shard</strong> is the invisible psychic splinter of Jethro living inside a mind. The <strong>Bloodtiger</strong> is the person living under that weight—still a Bloodtiger on calm days like Forza, and terrifyingly dangerous when restraint snaps into override.',
      rule: 'Critical Book 1 Rule: Losing control is a flare-up, not a separate entity—you do not stop being a Bloodtiger when calm.',
      links: [
        { label: 'Shard of Jethro ↗', url: 'https://redsunrising.notion.site/Shard-of-Jethro-36ca33137432809b8126c3019ba858dc' },
        { label: 'Bloodtiger ↗', url: 'https://redsunrising.notion.site/p/Bloodtiger-886c793708eb47babf7f483beb9c4ee6?pvs=24' }
      ]
    },
    jethro: {
      hud: 'LENS: I. JETHRO (CHARACTER)',
      pillText: 'Character · True Source',
      pillClass: 'pill-violet',
      title: 'Jethro — Lord of Sleep & Shadow',
      body: 'A noncorporeal, parasitic intelligence with no stable body of its own. Persists through <strong>True Hosts</strong> (historically <em>Tanuki</em>; currently <em>Flarion</em>), from whom new Shards are spun. Depicted in Templar legend as a black dragon with antler-like horns.',
      rule: 'True Host Sovereignty: Only the main vessel containing central Jethro can bud off new Shards into other minds.',
      links: [
        { label: 'Open Jethro on Notion ↗', url: 'https://redsunrising.notion.site/Jethro-40439d9e2a2e4b068bf1626c09814caa' }
      ]
    },
    shard: {
      hud: 'LENS: II. SHARD OF JETHRO (THING)',
      pillText: 'Thing · Metaphysical Vector',
      pillClass: 'pill-plum',
      title: 'Shard of Jethro — The Psychic Splinter',
      body: 'Never a physical stone or artifact. A Shard is a distributed fragment of Jethro’s mind lodged inside a victim’s psyche. It transmits what the host knows back to Jethro while applying relentless emotional amplification, nightmares, and identity drift.',
      rule: 'Transmission Firewall: Shard-bearers cannot spread Shards to third parties—even by blood or combat.',
      links: [
        { label: 'Open Shard of Jethro on Notion ↗', url: 'https://redsunrising.notion.site/Shard-of-Jethro-36ca33137432809b8126c3019ba858dc' }
      ]
    },
    bloodtiger: {
      hud: 'LENS: III. BLOODTIGER (THING)',
      pillText: 'Thing · Lived Condition & State',
      pillClass: 'pill-crimson',
      title: 'Bloodtiger — Living With (or Lost To) the Beast',
      body: 'Named in waking nightmares by Jethro himself. Describes anyone infected by a Shard across the full spectrum—from Forza’s high-willpower containment (crimson fur anomaly) to Kiara’s hunger-state occupation and Tanuki’s ancient mutated war-hordes.',
      rule: 'Spectrum State: Agency determines how a Bloodtiger acts, not whether the word Bloodtiger applies.',
      links: [
        { label: 'Open Bloodtiger on Notion ↗', url: 'https://redsunrising.notion.site/p/Bloodtiger-886c793708eb47babf7f483beb9c4ee6?pvs=24' }
      ]
    },
    resonance: {
      hud: 'LENS: RESONANCE & TELEMETRY',
      pillText: 'Feedback Loop · Jethro ↔ Bearers',
      pillClass: 'pill-violet',
      title: 'Resonance, Sleep Whisper & Shared Sightline',
      body: 'Because every Shard remains linked to central Jethro, what a Bloodtiger knows can bleed upward—while True Host proximity spikes psychic pressure ("excitation"). Infected hosts also feel drawn toward each other, fueling Kiara’s obsession with Forza.',
      rule: 'Stabilizer Counter-Force: Deep attachment and grounding (Shiinx, Majora) change internal terrain without curing the Shard.',
      links: [
        { label: 'Jethro ↗', url: 'https://redsunrising.notion.site/Jethro-40439d9e2a2e4b068bf1626c09814caa' },
        { label: 'Shard of Jethro ↗', url: 'https://redsunrising.notion.site/Shard-of-Jethro-36ca33137432809b8126c3019ba858dc' }
      ]
    }
  };

  const STAGES = [
    {
      title: '01 · Anchored Bearer (Contained Bloodtiger)',
      kicker: 'BASELINE // HIGH AGENCY · LOW SURRENDER',
      summary: 'The Shard rests inside the mind like an unwelcome tenant. Through willpower, routine, and human anchors (such as Shiinx’s steady “Just be yourself”), the host keeps ordinary empathy, mission focus, and moral restraint intact—even if biological scars like Forza’s crimson fur remain visible.',
      forzaVsKiara: '<strong>Forza Ninetails:</strong> Lives here 95% of the time—making coffee, protecting teammates, and carrying Hölle under disciplined self-control.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 92, cls: 'fill-emerald' },
        { label: 'Shard Override Pressure', val: 24, cls: 'fill-crimson' },
        { label: 'Jethro Whisper Intrusion', val: 30, cls: 'fill-violet' }
      ]
    },
    {
      title: '02 · Dream Intrusion & Proximity Excitation',
      kicker: 'ESCALATION // NIGHTMARES BLEED INTO WAKING THOUGHT',
      summary: 'Sleep blurs into combat readiness. Unfamiliar violent impulses surface as phantom thoughts ("go back to sleep"), and grief or exhaustion widen the cracks. Proximity to Jethro’s True Host (Flarion) triggers sudden dread, panic hallucinations, and involuntary Shard flare-ups.',
      forzaVsKiara: '<strong>Eveny Hall:</strong> Simply sensing Flarion nearby spikes Forza’s Shard pressure uncontrollably—accidentally tipping off Rainru’s hiding place.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 64, cls: 'fill-emerald' },
        { label: 'Shard Override Pressure', val: 58, cls: 'fill-crimson' },
        { label: 'Jethro Whisper Intrusion', val: 72, cls: 'fill-violet' }
      ]
    },
    {
      title: '03 · Perception Distortion & Moral Inversion',
      kicker: 'CRISIS // CRUCIAL BOUNDARIES INVERT',
      summary: 'Neutral warnings start sounding like betrayals; allies feel like jailers. Under Jethro’s logic distortion, aggression disguises itself as virtue: <em>revenge becomes justice, cruelty becomes mercy, domination becomes protection, and surrender becomes relief.</em>',
      forzaVsKiara: '<strong>Majora’s Collapse:</strong> After eons holding back buildup around Flarion, Majora grows convinced the Neverborn mean to murder her child Kiara—sparking SAC 0017 war.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 35, cls: 'fill-emerald' },
        { label: 'Shard Override Pressure', val: 82, cls: 'fill-crimson' },
        { label: 'Jethro Whisper Intrusion', val: 89, cls: 'fill-violet' }
      ]
    },
    {
      title: '04 · Identity Eclipse (Full Predatory Expression)',
      kicker: 'THRESHOLD BREACHED // OVERRIDE OR ANCIENT MUTATION',
      summary: 'The bearer’s ordinary self yields the controls. In modern single-Shard bearers like Kiara Quall (or Forza’s rare blackout lapses), behavior narrows into chilling predatory hunt and Shard convergence. In Tanuki’s uncurbed ancient war, total surrender warped legions of Bloodtigers into twisted monstrous beasts.',
      forzaVsKiara: '<strong>Station vs. Antiquity:</strong> Kiara hunts with cold clarity; dark-Forza snaps in BT Ch. 6 & Sun Jin Station; Tanuki’s ancient army loses humanity altogether.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 8, cls: 'fill-emerald' },
        { label: 'Shard Override Pressure', val: 98, cls: 'fill-crimson' },
        { label: 'Jethro Whisper Intrusion', val: 100, cls: 'fill-violet' }
      ]
    }
  ];

  const CASES = [
    {
      name: 'Forza Ninetails',
      type: 'shard',
      badge: 'SHARD-BEARER · ANOMALY',
      img: '../../characters/forza-ninetails/assets/forza-bloodtiger.webp',
      desc: 'The sole known Bloodtiger able to resist total Shard domination naturally—even when separated from his anchor Shiinx. Also uniquely suffers a permanent pigment mutation from muted yellow to crimson & white fur.',
      foot: 'Status: Contained · "Go back to sleep"'
    },
    {
      name: 'Kiara Quall',
      type: 'shard',
      badge: 'SHARD-BEARER · OCCUPIED',
      img: 'assets/bloodtiger-kiara.webp',
      desc: 'Infected mid-fall by Flarion during the Esther Assault on Quall and overwhelmed immediately. Embodies surgical predatory calm and obsessive hunger to converge on Forza as her fellow Shard-bearer.',
      foot: 'Status: Immediate Fall · "Don’t wake up"'
    },
    {
      name: 'Akima Ciberling',
      type: 'shard',
      badge: 'SHARD-BEARER · COMPATIBLE',
      img: 'assets/bloodtiger-akima.webp',
      desc: 'Briefly carries a Shard during <em>Sunset</em>. Though it takes hold instantly, scarcely anything about her personality shifts—her existing malice aligns so seamlessly with Jethro that Jethro takes special notice.',
      foot: 'Status: Brief / Unchanged Nature'
    },
    {
      name: 'Majora',
      type: 'shard',
      badge: 'SHARD-BEARER · SLOW BUILD',
      img: '../../assets/images/chars/aa3b5c4d2d134d7fb524324427a578a1.webp',
      desc: 'Served as Flarion’s stabilizing anchor across vast epochs, absorbing minuscule suppressed pressure over lifetimes until accumulated stress broke containment at the First Battle of Eveny (SAC 0017).',
      foot: 'Status: Sealed via Rainru (SAC 0017)'
    },
    {
      name: 'Flarion',
      type: 'host',
      badge: 'TRUE HOST · MODERN VESSEL',
      img: '../../assets/images/chars/a092ca707dba420db77b983d830c3426.webp',
      desc: 'Templar demigod "born of Red Matter" who absorbed Jethro’s central presence during the war against Tanuki. The only living vector capable of generating new Shards across the modern galaxy.',
      foot: 'Status: Active True Host · Jethro Source'
    },
    {
      name: 'Tanuki & Ancient Legion',
      type: 'host',
      badge: '1ST TRUE HOST · MYTH ERA',
      img: '../../assets/images/chars/e4020b85825b46bca338e05971e1e4d8.webp',
      desc: 'Living mountain who sheltered the Red-born spirit before millennia of erosion broke him into Jethro’s first rampage—sweeping across stars behind mutated, mindless Bloodtigers before forgiving guilt led him to forge Rainru.',
      foot: 'Status: Purged / Later Sacrificed (0031)'
    }
  ];

  const state = {
    focus: 'pairing',
    stage: 0,
    caseFilter: 'all',
    loreUnlocked: false
  };

  const triadLensCard = document.getElementById('triadLensCard');
  const diagramFocusTag = document.getElementById('diagramFocusTag');
  const simulatorViewport = document.getElementById('simulatorViewport');
  const caseGrid = document.getElementById('caseGrid');

  const clearanceToggleBtn = document.getElementById('clearanceToggleBtn');
  const heroSpoilerBadge = document.getElementById('heroSpoilerBadge');
  const spoilerModalBackdrop = document.getElementById('spoilerModalBackdrop');
  const spoilerConfirmBtn = document.getElementById('spoilerConfirmBtn');
  const spoilerCancelBtn = document.getElementById('spoilerCancelBtn');
  const spoilerCancelX = document.getElementById('spoilerCancelX');

  function setTriadFocus(focusKey) {
    const data = LENSES[focusKey];
    if (!data) return;
    state.focus = focusKey;
    document.body.dataset.triadFocus = focusKey;
    diagramFocusTag.textContent = data.hud;

    document.querySelectorAll('.focus-pill').forEach((btn) => {
      const active = btn.dataset.focus === focusKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.triad-node').forEach((node) => {
      node.classList.toggle('is-selected', node.dataset.focus === focusKey);
    });
    document.querySelectorAll('.triad-edge').forEach((edge) => {
      edge.classList.toggle('is-highlighted', edge.dataset.focus === focusKey);
    });

    triadLensCard.innerHTML = `
      <div class="lens-top">
        <span class="pill ${data.pillClass}">${data.pillText}</span>
      </div>
      <h3>${data.title}</h3>
      <p>${data.body}</p>
      <div class="lens-meta-row">
        <span style="color:var(--amber);">${data.rule}</span>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${data.links.map((l) => `<a class="notion-chip-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join('')}
        </div>
      </div>
    `;
  }

  function renderSimulator(stageIdx) {
    state.stage = stageIdx;
    const s = STAGES[stageIdx];
    if (!s) return;

    document.querySelectorAll('.stage-btn').forEach((btn) => {
      const active = Number(btn.dataset.stage) === stageIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const barsHtml = s.metrics.map((m) => `
      <div class="sim-bar-box">
        <div class="sim-bar-head">
          <span>${m.label}</span>
          <strong>${m.val}%</strong>
        </div>
        <div class="sim-track">
          <div class="sim-fill ${m.cls}" style="width:${m.val}%"></div>
        </div>
      </div>
    `).join('');

    simulatorViewport.innerHTML = `
      <div>
        <span class="mono-label accent-crimson">${s.kicker}</span>
        <h3 style="margin:6px 0 8px;">${s.title}</h3>
        <p>${s.summary}</p>
        <div style="padding:10px 12px; border-radius:8px; border:1px solid var(--border-subtle); background:rgba(255,255,255,0.03); font-size:13px; color:var(--text-secondary);">
          ${s.forzaVsKiara}
        </div>
      </div>
      <div class="sim-telemetry">${barsHtml}</div>
    `;
  }

  function renderCases() {
    const items = state.caseFilter === 'all'
      ? CASES
      : CASES.filter((c) => c.type === state.caseFilter);

    caseGrid.innerHTML = items.map((c) => `
      <article class="case-card">
        <div class="case-media">
          <img src="${c.img}" alt="${c.name}" />
          <span class="case-badge">${c.badge}</span>
        </div>
        <div class="case-body">
          <h4>${c.name}</h4>
          <p>${c.desc}</p>
          <div class="case-foot">${c.foot}</div>
        </div>
      </article>
    `).join('');
  }

  function syncClearance() {
    document.body.classList.toggle('lore-unlocked', state.loreUnlocked);
    clearanceToggleBtn.classList.toggle('is-unlocked', state.loreUnlocked);
    clearanceToggleBtn.setAttribute('aria-pressed', String(state.loreUnlocked));
    clearanceToggleBtn.querySelector('.clearance-icon').textContent = state.loreUnlocked ? '🔓' : '🛡️';
    clearanceToggleBtn.querySelector('.clearance-label').textContent = state.loreUnlocked ? 'Full Lore' : 'Book 1 Primer';

    heroSpoilerBadge.className = state.loreUnlocked ? 'pill pill-spoiler' : 'pill pill-safe';
    heroSpoilerBadge.textContent = state.loreUnlocked ? '🔓 Full Lore Unlocked' : '🛡️ Book 1 Primer';
  }

  function openModal() {
    spoilerModalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
  }
  function closeModal() {
    spoilerModalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
  }

  // Event Wiring
  document.querySelectorAll('.focus-pill, .triad-node, .triad-edge').forEach((el) => {
    const trigger = () => setTriadFocus(el.dataset.focus);
    el.addEventListener('click', trigger);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll('.stage-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderSimulator(Number(btn.dataset.stage)));
  });

  document.querySelectorAll('[data-case-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.caseFilter = pill.dataset.caseFilter;
      document.querySelectorAll('[data-case-filter]').forEach((p) => p.classList.toggle('is-active', p === pill));
      renderCases();
    });
  });

  clearanceToggleBtn.addEventListener('click', () => {
    if (state.loreUnlocked) {
      state.loreUnlocked = false;
      syncClearance();
    } else {
      openModal();
    }
  });
  document.querySelectorAll('.btn-unlock-inline').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });
  spoilerConfirmBtn.addEventListener('click', () => {
    state.loreUnlocked = true;
    closeModal();
    syncClearance();
  });
  spoilerCancelBtn.addEventListener('click', closeModal);
  spoilerCancelX.addEventListener('click', closeModal);
  spoilerModalBackdrop.addEventListener('click', (e) => {
    if (e.target === spoilerModalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !spoilerModalBackdrop.hidden) closeModal();
  });

  // Init
  setTriadFocus('pairing');
  renderSimulator(0);
  renderCases();
})();
