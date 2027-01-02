(() => {
  const LENSES = {
    pairing: {
      hud: 'LENS: SHARD ↔ BLOODTIGER',
      pillText: 'Core Pairing · Book 1 Backbone',
      pillClass: 'pill-crimson',
      title: 'The Core Distinction: Shard of Jethro ⇄ Bloodtiger',
      body: 'Think of the pair like <strong>Infection vs. Altered State</strong>. Historically, <strong>almost everyone</strong> given a Shard snaps instantly into a rabid, obedient fighting machine. Only <strong>Majora</strong> absorbed it slowly (from suppressed Flarion), and only <strong>Forza</strong> came back from Tier’s speechless black-stained frenzy to hold restraint.',
      rule: 'Critical Book 1 Rule: Forza remains a Bloodtiger even when grounded away from Shiinx—and why he can resist is never revealed in Book 1.',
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
      title: 'Shard of Jethro — Instant Rabid Hijack',
      body: 'Never a physical stone or artifact. A Shard is a psychic splinter of Jethro’s will that almost always turns victims into rabid, obedient killers the moment it lands—only leaking slowly in Majora’s rare case while Jethro inside Flarion stayed suppressed.',
      rule: 'Transmission Firewall: Shard-bearers cannot spread Shards to third parties—even by blood or combat.',
      links: [
        { label: 'Open Shard of Jethro on Notion ↗', url: 'https://redsunrising.notion.site/Shard-of-Jethro-36ca33137432809b8126c3019ba858dc' }
      ]
    },
    bloodtiger: {
      hud: 'LENS: III. BLOODTIGER (THING)',
      pillText: 'Thing · Lived Condition & State',
      pillClass: 'pill-crimson',
      title: 'Bloodtiger — From Feral Beast to Forza’s Anomaly',
      body: 'Named in nightmares by Jethro. Historically means a rabid war-beast obeying Jethro’s will. Forza initially arrived on Tier matching that exact rule—a naked, speechless, black-stained wild killer—before meeting Shiinx shed the black ooze and uncovered his white-and-red coat.',
      rule: 'Book 1 Mystery: Forza still keeps control even when away from Shiinx; the true reason is saved for later stories.',
      links: [
        { label: 'Open Bloodtiger on Notion ↗', url: 'https://redsunrising.notion.site/p/Bloodtiger-886c793708eb47babf7f483beb9c4ee6?pvs=24' }
      ]
    },
    resonance: {
      hud: 'LENS: RESONANCE & TELEMETRY',
      pillText: 'Feedback Loop · Jethro ↔ Bearers',
      pillClass: 'pill-violet',
      title: 'Resonance, Sleep Whisper & Shared Sightline',
      body: 'Because every Shard remains linked to central Jethro, what a Bloodtiger knows bleeds upward—while proximity to True Host Flarion spikes psychic panic ("excitation"). Unchecked Bloodtigers like Kiara also lock onto fellow Shard-bearers as prey.',
      rule: 'Stabilizer Effect: Shiinx tames Forza’s Tier arrival enough for the black stain to shed—though Forza’s solo resistance later goes far beyond her presence.',
      links: [
        { label: 'Jethro ↗', url: 'https://redsunrising.notion.site/Jethro-40439d9e2a2e4b068bf1626c09814caa' },
        { label: 'Shard of Jethro ↗', url: 'https://redsunrising.notion.site/Shard-of-Jethro-36ca33137432809b8126c3019ba858dc' }
      ]
    }
  };

  const STAGES = [
    {
      title: '01 · Instant Feral Conversion (The Historical Rule)',
      kicker: 'DEFAULT OUTCOME // ALMOST ALL VICTIMS SNAP IMMEDIATELY',
      summary: 'When Jethro seeds a Shard into an ordinary victim, there is no slow corruption arc: almost every known host loses speech and humanity at once, becoming a rabid, obedient fighting and hunting machine bent to Jethro’s will.',
      forzaVsKiara: '<strong>Kiara &amp; Tanuki’s Warband:</strong> Instantly dominated upon contact—driven by hunger, Shard convergence, and unhesitating lethality.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 6, cls: 'fill-emerald' },
        { label: 'Shard Feral Override', val: 98, cls: 'fill-crimson' },
        { label: 'Obedience to Jethro’s Will', val: 96, cls: 'fill-violet' }
      ]
    },
    {
      title: '02 · Forza on Tier: Black-Stained Beast → Shedding',
      kicker: 'TIER ARRIVAL // FROM WILD SPEAR-MONSTER TO CRIMSON &amp; WHITE',
      summary: 'Infected at the Battle at Birch (where his red-and-white shift began), Forza initially landed on Tier acting just like everyone else: naked, speechless, stained head-to-toe in living black tar, slaughtering a mountain outpost. Only upon encountering <strong>Shiinx</strong> did he tame down—the black oozing off his body to reveal his permanent red-and-white fur.',
      forzaVsKiara: '<strong>Turning Point:</strong> Shiinx expects a lethal anomaly, only to watch the shadow layer physically drip away into an exhausted, human-voiced Forza.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 48, cls: 'fill-emerald' },
        { label: 'Black Stain &amp; Feral Surface', val: 52, cls: 'fill-crimson' },
        { label: 'Jethro Whisper Intrusion', val: 78, cls: 'fill-violet' }
      ]
    },
    {
      title: '03 · Unexplained Restraint (Even Away From Shiinx)',
      kicker: 'BOOK 1 ANOMALY // ANSWER DEFERRED TO LATER STORIES',
      summary: 'Even after leaving Shiinx’s side—and even when Flarion’s proximity at Eveny excites his Shard into panic—Forza keeps holding the line against total takeover, suffering only rare acute lapses (BT Ch. 6 &amp; Station climax). Why he can resist where every predecessor snapped immediately is <strong>never revealed in Book 1</strong>.',
      forzaVsKiara: '<strong>Neverborn Mystery:</strong> Even Neverborn elders cannot explain how Forza stays awake inside <em>“Go back to sleep.”</em>',
      metrics: [
        { label: 'Host Willpower / Agency', val: 89, cls: 'fill-emerald' },
        { label: 'Shard Override Pressure', val: 28, cls: 'fill-crimson' },
        { label: 'Jethro Control Achieved', val: 14, cls: 'fill-violet' }
      ]
    },
    {
      title: '04 · Majora: The Sole Slow-Seepage Exception',
      kicker: 'SUPPRESSED TRUE HOST // GRADUAL BUILDUP TO SAC 0017',
      summary: 'Across all recorded history, <strong>Majora</strong> is the single exception to instant conversion—not through innate immunity, but because her companionship actively kept Jethro suppressed inside True Host <strong>Flarion</strong>. Over immense epochs, tiny traces seeped in anyway until paranoia and panic finally broke her in SAC 0017.',
      forzaVsKiara: '<strong>First Battle of Eveny:</strong> Convinced the Neverborn would harm infant Kiara, Majora snaps catastrophically until sealed via Rainru.',
      metrics: [
        { label: 'Host Willpower / Agency', val: 18, cls: 'fill-emerald' },
        { label: 'Accumulated Shard Load', val: 92, cls: 'fill-crimson' },
        { label: 'Obedience / Paranoia Spike', val: 90, cls: 'fill-violet' }
      ]
    }
  ];

  const CASES = [
    {
      name: 'Forza Ninetails',
      type: 'shard',
      badge: 'SHARD-BEARER · UNIQUE ANOMALY',
      img: '../../characters/forza-ninetails/assets/forza-bloodtiger.webp',
      desc: 'Infected at Battle at Birch; first arrived on Tier as a speechless, black-stained feral monster until meeting Shiinx caused the black tar to ooze off, revealing permanent red &amp; white fur. Holds control even away from Shiinx—for reasons unrevealed until after Book 1.',
      foot: 'Status: Contained · Mystery Untold in Bk. 1'
    },
    {
      name: 'Kiara Quall',
      type: 'shard',
      badge: 'SHARD-BEARER · INSTANT FERAL RULE',
      img: 'assets/bloodtiger-kiara.webp',
      desc: 'Follows the universal Shard pattern: snapped immediately into a rabid, obedient fighting machine under Jethro’s will during the Esther Assault on Quall, merging tactical poise with relentless pursuit of Forza.',
      foot: 'Status: Instant Fall · "Don’t wake up"'
    },
    {
      name: 'Akima Ciberling',
      type: 'shard',
      badge: 'SHARD-BEARER · INSTANT ALIGNMENT',
      img: 'assets/bloodtiger-akima.webp',
      desc: 'Briefly catches a Shard during <em>Sunset</em>. Like all standard victims it seizes hold at once—yet her existing cruelty already matches Jethro’s frequency so cleanly that her outward demeanor scarcely shifts.',
      foot: 'Status: Instant Hold · Unchanged Cruelty'
    },
    {
      name: 'Majora',
      type: 'shard',
      badge: 'SHARD-BEARER · SOLE SLOW EXCEPTION',
      img: '../../assets/images/chars/aa3b5c4d2d134d7fb524324427a578a1.webp',
      desc: 'The only infected victim who did not go rabid instantly: because she kept Jethro suppressed inside Flarion, the Shard could only seep in trace by trace across epochs before finally snapping her at the First Battle of Eveny (SAC 0017).',
      foot: 'Status: Slow Seepage → Sealed (SAC 0017)'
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
      desc: 'Living mountain who sheltered the Red-born spirit before breaking into Jethro’s first rampage—marching behind hordes of victims who all went instantly rabid and feral under Jethro’s command before guilt led Tanuki to forge Rainru.',
      foot: 'Status: Purged / Later Sacrificed (0031)'
    }
  ];

  const CODEX_SIGNALS = [
    {
      id: 'REVERIE II · MEMORY RECALL',
      motif: 'sleep',
      motifLabel: '🕯️ Sleep & Rhythm',
      title: 'The Quiet Infection',
      quote: '“I came as a thought first. A pressure behind the eyes of something living… A quiet infection that learns how to sleep, to steer from the margins down in the deep! Go back to sleep.”',
      note: 'Drops straight into the cadence of something slipping behind a host’s eyes—echoing the exact <em>“Go back to sleep”</em> motif that dogs Forza without ever naming who speaks.',
      href: '../../codex-somniantium/#reverie-2',
      linkLabel: 'Read Reverie II →'
    },
    {
      id: 'REVERIE IX · TAXIS',
      motif: 'sleep',
      motifLabel: '🕯️ Sleep & Rhythm',
      title: 'The Shear & The Bloodtiger',
      quote: '“I came into being like ash deciding it was a star. Not a birth. A shear. I won. He became the animal. He became the Bloodtiger.”',
      note: 'Sketches an event and a victory through the shadow’s own eyes—framing a Bloodtiger’s snap not from the victim’s side, but from the force that takes hold.',
      href: '../../codex-somniantium/#reverie-9',
      linkLabel: 'Read Reverie IX →'
    },
    {
      id: 'REVERIE XIII · TAXIS',
      motif: 'sleep',
      motifLabel: '🕯️ Sleep & Rhythm',
      title: 'Appetite & Weapon',
      quote: '“The Bloodtiger is not a mask. It is your weapon. The Bloodtiger only taught the body how to stop pretending it wasn’t.”',
      note: 'Speaks in the persuasive logic of the predator—blurring where an outside whisper ends and the host’s own aggression begins.',
      href: '../../codex-somniantium/#reverie-13',
      linkLabel: 'Read Reverie XIII →'
    },
    {
      id: 'REVERIE XI · STANDARD',
      motif: 'watcher',
      motifLabel: '👁️ Watcher’s Lens',
      title: 'Another Heartbeat Behind the No',
      quote: '“A no that has another heartbeat behind it. A wall made of being seen. He will remember that I always win.”',
      note: 'Reads like an unseen presence testing an unexpected refusal—hinting at someone resisting from within because of another bond.',
      href: '../../codex-somniantium/#reverie-11',
      linkLabel: 'Read Reverie XI →'
    },
    {
      id: 'REVERIE XVII · STANDARD',
      motif: 'watcher',
      motifLabel: '👁️ Watcher’s Lens',
      title: 'Before the Eyes Do',
      quote: '“He recognizes her before the eyes do. Love is a door that swings the wrong way for me.”',
      note: 'Observes quiet human attachment from the wrong side of the glass—dropping subtle clues about who is being watched without spelling out the narrator.',
      href: '../../codex-somniantium/#reverie-17',
      linkLabel: 'Read Reverie XVII →'
    },
    {
      id: 'REVERIE XVIII · STANDARD',
      motif: 'watcher',
      motifLabel: '👁️ Watcher’s Lens',
      title: 'A Face the Void Approves Of',
      quote: '“He wears a face the void approves of. Ukatan. Ukatan has spent an eternity learning to wait. Good. So have I.”',
      note: 'Pulls outward across epochs to measure ancient players—leaving the reader to weigh whether this voice matches the ones haunting smaller vessels.',
      href: '../../codex-somniantium/#reverie-18',
      linkLabel: 'Read Reverie XVIII →'
    },
    {
      id: 'REVERIE VI · ENTAXIS',
      motif: 'origin',
      motifLabel: '🔥 Ash & Flame',
      title: 'Entaxis — Where the Name Surfaces',
      primerTitle: 'Entaxis Signal (Full Lore Guarded)',
      quote: '“You are Tanuki, the guardian of Varuna’s Red Matter… and I’ll call myself Jethro.”',
      primerQuote: '“Light came first. Not dawn. Not flame…”',
      note: 'One of the rare moments where the veil lifts and the speaker names himself <strong>Jethro</strong> outright—confirming whose shadow looms over much of the archive, though not all of it.',
      primerNote: 'An early fragment guarded from Book 1 spoilers. Unlock <strong>Full Lore</strong> to see the rare entry where a voice in the Codex actually drops a name.',
      href: '../../codex-somniantium/#reverie-6',
      linkLabel: 'Read Reverie VI →',
      requiresUnlock: true
    },
    {
      id: 'REVERIE VII · STANDARD',
      motif: 'origin',
      motifLabel: '🔥 Ash & Flame',
      title: 'Abandoned Flame & Distant Bells',
      quote: '“I found the red flame. Abandoned. Waiting. I took it. Bells ring. Deep. Long. Far. Calling.”',
      note: 'Another sparse first-person memory amid falling ash and bells—left deliberately unattributed so readers must decide whether every “I” in the Codex is the same speaker.',
      href: '../../codex-somniantium/#reverie-7',
      linkLabel: 'Read Reverie VII →'
    }
  ];

  const state = {
    focus: 'pairing',
    stage: 0,
    caseFilter: 'all',
    codexFilter: 'all',
    loreUnlocked: false
  };

  const triadLensCard = document.getElementById('triadLensCard');
  const diagramFocusTag = document.getElementById('diagramFocusTag');
  const simulatorViewport = document.getElementById('simulatorViewport');
  const caseGrid = document.getElementById('caseGrid');
  const codexSignalGrid = document.getElementById('codexSignalGrid');
  const codexCalloutCopy = document.getElementById('codexCalloutCopy');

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

  function renderCodexSignals() {
    if (!codexSignalGrid) return;
    const items = state.codexFilter === 'all'
      ? CODEX_SIGNALS
      : CODEX_SIGNALS.filter((sig) => sig.motif === state.codexFilter);

    codexSignalGrid.innerHTML = items.map((sig) => {
      const guarded = sig.requiresUnlock && !state.loreUnlocked;
      const title = guarded ? sig.primerTitle : sig.title;
      const quote = guarded ? sig.primerQuote : sig.quote;
      const note = guarded ? sig.primerNote : sig.note;
      const actionHtml = guarded
        ? `<button class="btn-unlock-inline" type="button">Unlock Full Lore</button>`
        : `<a class="signal-link" href="${sig.href}">${sig.linkLabel}</a>`;

      return `
        <article class="signal-card is-${sig.motif}">
          <div class="signal-card-top">
            <span class="signal-id">${sig.id}</span>
            <span class="signal-voice-badge voice-${sig.motif}">${sig.motifLabel}</span>
          </div>
          <h4>${title}</h4>
          <blockquote class="signal-quote">${quote}</blockquote>
          <p class="signal-note">${note}</p>
          <div class="signal-foot">
            <span style="color:var(--text-muted);">${guarded ? 'Book 1 Primer Safe' : 'Codex Archive Echo'}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  function syncClearance() {
    document.body.classList.toggle('lore-unlocked', state.loreUnlocked);
    clearanceToggleBtn.classList.toggle('is-unlocked', state.loreUnlocked);
    clearanceToggleBtn.setAttribute('aria-pressed', String(state.loreUnlocked));
    clearanceToggleBtn.querySelector('.clearance-icon').textContent = state.loreUnlocked ? '🔓' : '🛡️';
    clearanceToggleBtn.querySelector('.clearance-label').textContent = state.loreUnlocked ? 'Full Lore' : 'Book 1 Primer';

    heroSpoilerBadge.className = state.loreUnlocked ? 'pill pill-spoiler' : 'pill pill-safe';
    heroSpoilerBadge.textContent = state.loreUnlocked ? '🔓 Full Lore Unlocked' : '🛡️ Book 1 Primer';

    if (codexCalloutCopy) {
      codexCalloutCopy.innerHTML = state.loreUnlocked
        ? '<em>Codex Somniantium</em> hints at key events and inner thoughts through the antagonist’s eyes rather than giving tidy narrator tags. While Jethro drops his own name directly in <strong>Reverie VI</strong> and many fragments carry his or a Shard’s cadence, <strong>not every entry belongs to him</strong>—one or two belong to someone else entirely. Despite their dreamlike, fragmented form, <strong>the events depicted in the Codex Somniantium are canon</strong>.'
        : '<em>Codex Somniantium</em> never hands out clean character labels—its <strong>20 fragments</strong> drift through unnamed thoughts, impulses, and quiet observations from the darker edges of the story. Look closely and familiar Triad motifs surface on their own: sleep commands, borrowed steadiness, and the feeling of being steered—while leaving open whether every voice belongs to the same watcher. Despite their dreamlike, fragmented form, <strong>the events depicted in the Codex Somniantium are canon</strong>.';
    }

    renderCodexSignals();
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

  document.querySelectorAll('[data-codex-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.codexFilter = pill.dataset.codexFilter;
      document.querySelectorAll('[data-codex-filter]').forEach((p) => p.classList.toggle('is-active', p === pill));
      renderCodexSignals();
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
  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-unlock-inline')) {
      openModal();
    }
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
  renderCodexSignals();
})();
