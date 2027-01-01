(() => {
  "use strict";

  const DATA = window.CODEX_DATA;
  if (!DATA || !Array.isArray(DATA.reveries)) {
    throw new Error("CODEX_DATA missing or malformed.");
  }

  const state = {
    category: "all",
    traits: new Set(),
    search: "",
    viewMode: "grid",
    activeSlug: null,
    fontSize: "md",
    decipherRunes: false,
    cleanRead: false,
    recallView: "both", // "both" | "original" | "recall"
  };

  // DOM References
  const els = {
    archiveContainer: document.getElementById("archiveContainer"),
    emptyState: document.getElementById("emptyState"),
    resultsCountText: document.getElementById("resultsCountText"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryTabs: document.querySelectorAll(".filter-tab"),
    traitChips: document.querySelectorAll(".chip-btn"),
    viewGridBtn: document.getElementById("viewGridBtn"),
    viewTimelineBtn: document.getElementById("viewTimelineBtn"),
    randomBtn: document.getElementById("randomBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    taxonomyToggleBtn: document.getElementById("taxonomyToggleBtn"),
    taxonomyDrawer: document.getElementById("taxonomyDrawer"),
    // Reader Modal
    readerBackdrop: document.getElementById("readerBackdrop"),
    readerDialog: document.getElementById("readerDialog"),
    readerScroll: document.getElementById("readerScroll"),
    readerIndexBadge: document.getElementById("readerIndexBadge"),
    readerCategoryBadge: document.getElementById("readerCategoryBadge"),
    readerAnomalyBadge: document.getElementById("readerAnomalyBadge"),
    readerHeroImg: document.getElementById("readerHeroImg"),
    readerEyebrow: document.getElementById("readerEyebrow"),
    readerTitle: document.getElementById("readerTitle"),
    readerSubtitle: document.getElementById("readerSubtitle"),
    readerMetaRow: document.getElementById("readerMetaRow"),
    readerActionBar: document.getElementById("readerActionBar"),
    readerBody: document.getElementById("readerBody"),
    prevReverieBtn: document.getElementById("prevReverieBtn"),
    prevReverieLabel: document.getElementById("prevReverieLabel"),
    nextReverieBtn: document.getElementById("nextReverieBtn"),
    nextReverieLabel: document.getElementById("nextReverieLabel"),
    closeReaderBtn: document.getElementById("closeReaderBtn"),
    notionLinkBtn: document.getElementById("notionLinkBtn"),
    copyLinkBtn: document.getElementById("copyLinkBtn"),
    copyLinkLabel: document.getElementById("copyLinkLabel"),
    sizeButtons: document.querySelectorAll(".size-btn"),
  };

  /**
   * Normalizes Zalgo combining marks, Mathematical Alphanumeric Symbols
   * (Fraktur/Bold/Italic), and Cyrillic/Greek homoglyphs into clean ASCII text
   * for readable display and accurate full-text search.
   */
  function deglitchText(input) {
    if (!input) return "";
    const homoglyphs = {
      "А": "A", "В": "B", "Е": "E", "К": "K", "М": "M", "Н": "H", "О": "O",
      "Р": "P", "С": "C", "Т": "T", "Х": "X", "Д": "D",
      "Α": "A", "Β": "B", "Ε": "E", "Ζ": "Z", "Η": "H", "Ι": "I", "Κ": "K",
      "Μ": "M", "Ν": "N", "Ο": "O", "Ρ": "P", "Τ": "T", "Χ": "X",
    };

    // Strip combining marks first
    const stripped = input.replace(/[\u0300-\u036f\u0483-\u0489\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]/g, "");

    let out = "";
    for (const ch of stripped) {
      if (homoglyphs[ch]) {
        out += homoglyphs[ch];
        continue;
      }
      const cp = ch.codePointAt(0);
      // Map Mathematical Alphanumeric Symbols (U+1D400 - U+1D7FF)
      if (cp >= 0x1d400 && cp <= 0x1d7cb) {
        const mapped = mapMathAlpha(cp);
        out += mapped || ch;
      } else {
        out += ch;
      }
    }
    return out;
  }

  function mapMathAlpha(cp) {
    // Standard blocks of 52 letters (A-Z, a-z) inside Mathematical Alphanumeric Symbols
    const blocks52 = [
      0x1d400, // Bold
      0x1d434, // Italic
      0x1d468, // Bold Italic
      0x1d49c, // Script
      0x1d4d0, // Bold Script
      0x1d504, // Fraktur
      0x1d538, // Double-struck
      0x1d56c, // Bold Fraktur
      0x1d5a0, // Sans-serif
      0x1d5d4, // Sans-serif Bold
      0x1d608, // Sans-serif Italic
      0x1d63c, // Sans-serif Bold Italic
      0x1d670, // Monospace
    ];
    for (const start of blocks52) {
      if (cp >= start && cp < start + 52) {
        const offset = cp - start;
        return String.fromCharCode(offset < 26 ? 65 + offset : 97 + (offset - 26));
      }
    }
    return null;
  }

  function extractSearchableText(rev) {
    const parts = [
      rev.title,
      rev.subtitle,
      rev.category,
      rev.anomaly || "",
      rev.excerpt || "",
      ...(rev.characters || []),
      ...(rev.decipheredLines || []),
    ];

    for (const sec of rev.sections || []) {
      if (sec.text) parts.push(sec.text);
      if (sec.title) parts.push(sec.title);
      if (sec.subtitle) parts.push(sec.subtitle);
      if (sec.detail) parts.push(sec.detail);
      if (sec.caption) parts.push(sec.caption);
      if (sec.lines) parts.push(...sec.lines);
      if (sec.paragraphs) parts.push(...sec.paragraphs);
      if (sec.prose) parts.push(...sec.prose);
      if (sec.blocks) {
        for (const blk of sec.blocks) {
          if (blk.text) parts.push(blk.text);
          if (blk.lines) parts.push(...blk.lines);
        }
      }
    }
    const raw = parts.join(" ");
    return (raw + " " + deglitchText(raw)).toLowerCase();
  }

  // Precompute searchable index & word counts
  const indexedReveries = DATA.reveries.map((rev) => {
    const fullText = extractSearchableText(rev);
    const wordCount = fullText.trim().split(/\s+/).length;
    return {
      ...rev,
      _searchText: fullText,
      _readMins: Math.max(1, Math.round(wordCount / 360)),
    };
  });

  function formatCategoryLabel(cat) {
    if (cat === "MEMORY RECALL") return "Memory Recall";
    if (cat === "Taxis") return "TAXIS";
    return "Standard";
  }

  function formatReceivedDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function getFilteredReveries() {
    const q = state.search.trim().toLowerCase();
    return indexedReveries.filter((rev) => {
      if (state.category !== "all" && rev.category !== state.category) {
        return false;
      }
      if (state.traits.has("audio") && !rev.sunoUrl && !rev.audioNote) {
        return false;
      }
      if (
        state.traits.has("anomaly") &&
        !rev.isRunic &&
        !rev.isDamaged &&
        !rev.isDestroyed &&
        !rev.hasCorruptedText &&
        !rev.anomaly
      ) {
        return false;
      }
      if (state.traits.has("character") && (!rev.characters || rev.characters.length === 0)) {
        return false;
      }
      if (q && !rev._searchText.includes(q)) {
        return false;
      }
      return true;
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderArchive() {
    const items = getFilteredReveries();
    els.resultsCountText.textContent = `Showing ${items.length} of ${indexedReveries.length} fragments`;

    if (items.length === 0) {
      els.archiveContainer.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.archiveContainer.className = state.viewMode === "grid" ? "archive-grid" : "archive-sequence";

    if (state.viewMode === "grid") {
      els.archiveContainer.innerHTML = items.map(renderCardHtml).join("");
    } else {
      els.archiveContainer.innerHTML = items.map(renderSequenceRowHtml).join("");
    }
  }

  function renderCardHtml(rev) {
    const badges = [];
    if (rev.isDestroyed) badges.push('<span class="trait-tag is-danger">DESTROYED</span>');
    else if (rev.isDamaged) badges.push('<span class="trait-tag is-danger">DAMAGED</span>');
    else if (rev.isRunic) badges.push('<span class="trait-tag">RUNIC</span>');
    else if (rev.hasCorruptedText && rev.category === "Standard") badges.push('<span class="trait-tag">DOSSIER</span>');

    if (rev.sunoUrl || rev.audioNote) badges.push('<span class="trait-tag">♪ AUDIO</span>');
    if (rev.characters && rev.characters.length) {
      badges.push(`<span class="trait-tag">${escapeHtml(rev.characters[0])}</span>`);
    }

    return `
      <button class="reverie-card" type="button" data-slug="${escapeHtml(rev.slug)}" data-category="${escapeHtml(rev.category)}">
        <img class="card-art" src="${escapeHtml(rev.coverImage)}" alt="" loading="lazy" />
        <div class="card-scrim" aria-hidden="true"></div>

        <div class="card-top">
          <span class="card-type">${escapeHtml(rev.category)}</span>
          <div class="card-top-right">
            ${badges.slice(0, 2).join("")}
            <span class="card-arrow-diag" aria-hidden="true">↗</span>
          </div>
        </div>

        <div class="card-middle">
          <h3 class="card-title">${escapeHtml(rev.title)}</h3>
          <p class="card-subtitle">${escapeHtml(rev.subtitle)}</p>
          <p class="card-snippet">${escapeHtml(rev.excerpt)}</p>
        </div>

        <div class="card-bottom">
          <span class="card-cta">Open Fragment</span>
          <span class="card-cta-arrow" aria-hidden="true">→</span>
        </div>
      </button>
    `;
  }

  function renderSequenceRowHtml(rev) {
    const num = String(rev.id).padStart(2, "0");
    return `
      <button class="seq-row" type="button" data-slug="${escapeHtml(rev.slug)}">
        <span class="seq-num">#${num}</span>
        <img class="seq-thumb" src="${escapeHtml(rev.coverImage)}" alt="" loading="lazy" />
        <div class="seq-info">
          <div class="seq-title-line">
            <span class="seq-title">${escapeHtml(rev.title)}</span>
            <span class="badge" data-cat="${escapeHtml(rev.category)}">${escapeHtml(formatCategoryLabel(rev.category))}</span>
            ${rev.anomaly ? `<span class="trait-tag ${rev.isDestroyed || rev.isDamaged ? "is-danger" : ""}">${escapeHtml(rev.anomaly)}</span>` : ""}
            ${(rev.characters || []).map((c) => `<span class="trait-tag">${escapeHtml(c)}</span>`).join("")}
          </div>
          <p class="seq-excerpt">${escapeHtml(rev.subtitle)} — ${escapeHtml(rev.excerpt)}</p>
        </div>
        <div class="seq-meta">
          <span>${escapeHtml(formatReceivedDate(rev.createdAt))}</span>
          <span>${rev.isDestroyed ? "SIGNAL LOST" : `${rev._readMins} min read`}</span>
        </div>
      </button>
    `;
  }

  // Reader Modal Logic
  function openReverie(slug, pushHash = true) {
    const idx = indexedReveries.findIndex((r) => r.slug === slug);
    if (idx === -1) return;

    const rev = indexedReveries[idx];
    state.activeSlug = slug;
    state.decipherRunes = false;
    state.cleanRead = false;
    state.recallView = "both";

    if (pushHash && window.location.hash !== `#${slug}`) {
      history.replaceState(null, "", `#${slug}`);
    }

    // Header & Hero
    els.readerIndexBadge.textContent = `SIGNAL ${String(rev.id).padStart(2, "0")} / ${indexedReveries.length}`;
    els.readerCategoryBadge.textContent = formatCategoryLabel(rev.category);
    els.readerCategoryBadge.setAttribute("data-cat", rev.category);

    if (rev.anomaly) {
      els.readerAnomalyBadge.textContent = rev.anomaly;
      els.readerAnomalyBadge.hidden = false;
    } else {
      els.readerAnomalyBadge.hidden = true;
    }

    els.readerHeroImg.src = rev.coverImage;
    els.readerHeroImg.alt = `${rev.title} artwork`;
    els.readerEyebrow.textContent = `${rev.coreStory} · ${rev.canonStatus}`;
    els.readerTitle.textContent = rev.title;
    els.readerSubtitle.textContent = rev.subtitle;
    els.notionLinkBtn.href = rev.notionUrl;

    const metaPills = [
      `<span class="meta-pill">Received ${escapeHtml(formatReceivedDate(rev.createdAt))}</span>`,
      `<span class="meta-pill">${rev.isDestroyed ? "Signal Lost" : `~${rev._readMins} min read`}</span>`,
    ];
    for (const charName of rev.characters || []) {
      metaPills.push(`<span class="meta-pill is-character">Character: ${escapeHtml(charName)}</span>`);
    }
    els.readerMetaRow.innerHTML = metaPills.join("");

    renderReaderActionBar(rev);
    renderReaderBody(rev);

    // Previous / Next buttons
    const prev = idx > 0 ? indexedReveries[idx - 1] : null;
    const next = idx < indexedReveries.length - 1 ? indexedReveries[idx + 1] : null;
    els.prevReverieBtn.disabled = !prev;
    els.prevReverieLabel.textContent = prev ? prev.title : "Start of Archive";
    els.prevReverieBtn.dataset.target = prev ? prev.slug : "";

    els.nextReverieBtn.disabled = !next;
    els.nextReverieLabel.textContent = next ? next.title : "End of Archive";
    els.nextReverieBtn.dataset.target = next ? next.slug : "";

    els.readerBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    els.readerScroll.scrollTop = 0;
    els.closeReaderBtn.focus();
  }

  function renderReaderActionBar(rev) {
    const leftControls = [];
    const rightControls = [];

    if (rev.isRunic) {
      leftControls.push(`
        <button id="toggleRunesBtn" class="action-toggle ${state.decipherRunes ? "is-active" : ""}" type="button">
          ${state.decipherRunes ? "✓ Runes Deciphered (Hide)" : "⌖ Decipher Elder Futhark"}
        </button>
      `);
    }

    if (rev.hasCorruptedText) {
      leftControls.push(`
        <button id="toggleCleanReadBtn" class="action-toggle ${state.cleanRead ? "is-active" : ""}" type="button">
          ${state.cleanRead ? "✓ Clean Read Active (Show Raw Signal)" : "◈ De-Glitch / Clean Read"}
        </button>
      `);
    }

    if (rev.category === "MEMORY RECALL") {
      leftControls.push(`
        <button class="action-toggle ${state.recallView === "both" ? "is-active" : ""}" data-recall="both" type="button">All Layers</button>
        <button class="action-toggle ${state.recallView === "original" ? "is-active" : ""}" data-recall="original" type="button">Original Signal</button>
        <button class="action-toggle ${state.recallView === "recall" ? "is-active" : ""}" data-recall="recall" type="button">Recall Layer Only</button>
      `);
    }

    if (rev.sunoUrl) {
      rightControls.push(`
        <a class="suno-link" href="${escapeHtml(rev.sunoUrl)}" target="_blank" rel="noopener noreferrer">
          ♪ ${escapeHtml(rev.audioLabel || "Signal Audio (Suno)")} ↗
        </a>
      `);
    } else if (rev.audioNote) {
      rightControls.push(`
        <a class="suno-link" href="${escapeHtml(rev.notionUrl)}" target="_blank" rel="noopener noreferrer">
          ♪ ${escapeHtml(rev.audioNote)} ↗
        </a>
      `);
    }

    if (leftControls.length === 0 && rightControls.length === 0) {
      els.readerActionBar.hidden = true;
      els.readerActionBar.innerHTML = "";
      return;
    }

    els.readerActionBar.hidden = false;
    els.readerActionBar.innerHTML = `
      <div class="action-group">${leftControls.join("")}</div>
      <div class="action-group">${rightControls.join("")}</div>
    `;

    const runesBtn = document.getElementById("toggleRunesBtn");
    if (runesBtn) {
      runesBtn.addEventListener("click", () => {
        state.decipherRunes = !state.decipherRunes;
        renderReaderActionBar(rev);
        renderReaderBody(rev);
      });
    }

    const cleanBtn = document.getElementById("toggleCleanReadBtn");
    if (cleanBtn) {
      cleanBtn.addEventListener("click", () => {
        state.cleanRead = !state.cleanRead;
        renderReaderActionBar(rev);
        renderReaderBody(rev);
      });
    }

    els.readerActionBar.querySelectorAll("[data-recall]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.recallView = btn.dataset.recall;
        renderReaderActionBar(rev);
        renderReaderBody(rev);
      });
    });
  }

  function maybeClean(text) {
    return state.cleanRead ? deglitchText(text) : text;
  }

  function renderBlockHtml(blk) {
    if (blk.kind === "quote") {
      const toneCls =
        blk.tone === "crimson" ? "is-crimson" : blk.tone === "amber" ? "is-amber" : "";
      const body = blk.lines
        .map((line) => (line === "" ? "<br />" : `${escapeHtml(maybeClean(line))}<br />`))
        .join("");
      return `<blockquote class="quote-callout ${toneCls}">${body}</blockquote>`;
    }

    if (blk.kind === "code") {
      return `<pre class="code-transmission">${escapeHtml(maybeClean(blk.text))}</pre>`;
    }

    if (blk.kind === "amber-verse") {
      return `<div class="amber-verse">${blk.lines.map((l) => escapeHtml(maybeClean(l))).join("<br />")}</div>`;
    }

    return "";
  }

  function renderReaderBody(rev) {
    const htmlParts = [];
    let passedRecallDivider = false;

    for (const sec of rev.sections || []) {
      if (sec.kind === "recall-header") {
        passedRecallDivider = true;
        if (state.recallView === "original") continue;
        htmlParts.push(`
          <div class="recall-divider">
            <div>${escapeHtml(maybeClean(sec.title))}</div>
            ${sec.subtitle ? `<div>${escapeHtml(maybeClean(sec.subtitle))}</div>` : ""}
          </div>
        `);
        continue;
      }

      if (rev.category === "MEMORY RECALL") {
        if (state.recallView === "original" && passedRecallDivider) continue;
        if (state.recallView === "recall" && !passedRecallDivider) continue;
      }

      switch (sec.kind) {
        case "tag":
          htmlParts.push(`<div class="signal-tag">${escapeHtml(maybeClean(sec.text))}</div>`);
          break;

        case "heading":
          htmlParts.push(`<div class="prose-block"><h3 class="section-sub">${escapeHtml(maybeClean(sec.text))}</h3></div>`);
          break;

        case "prose": {
          const paras = (sec.paragraphs || [])
            .map((p) => `<p>${escapeHtml(maybeClean(p))}</p>`)
            .join("");
          htmlParts.push(`<div class="prose-block">${paras}</div>`);
          break;
        }

        case "figure":
          htmlParts.push(`
            <figure class="figure-card">
              <img src="${escapeHtml(sec.image)}" alt="${escapeHtml(sec.imageAlt || rev.title)}" />
              ${sec.caption ? `<figcaption>${escapeHtml(maybeClean(sec.caption))}</figcaption>` : ""}
            </figure>
          `);
          break;

        case "split": {
          let rightContent = "";
          if (sec.prose) {
            rightContent += `<div class="prose-block">${sec.prose
              .map((p) => `<p>${escapeHtml(maybeClean(p))}</p>`)
              .join("")}</div>`;
          }
          if (sec.blocks) {
            rightContent += sec.blocks.map(renderBlockHtml).join("");
          }
          htmlParts.push(`
            <div class="split-media">
              <figure class="figure-card">
                <img src="${escapeHtml(sec.image)}" alt="${escapeHtml(sec.imageAlt || rev.title)}" />
                ${sec.caption ? `<figcaption>${escapeHtml(maybeClean(sec.caption))}</figcaption>` : ""}
              </figure>
              <div>${rightContent}</div>
            </div>
          `);
          break;
        }

        case "quote":
        case "code":
        case "amber-verse":
          htmlParts.push(renderBlockHtml(sec));
          break;

        case "damaged":
          htmlParts.push(`<div class="damaged-banner">⚠ ${escapeHtml(sec.text)}</div>`);
          break;

        case "destroyed":
          htmlParts.push(`
            <div class="destroyed-panel">
              <p class="mono-label">ARCHIVE STATUS: SIGNAL LOST</p>
              <h3>${escapeHtml(sec.title)}</h3>
              <p>${escapeHtml(sec.detail)}</p>
            </div>
          `);
          break;

        case "runic":
          htmlParts.push(`
            <div class="runic-slab" lang="non">${escapeHtml(sec.text)}</div>
            ${
              state.decipherRunes && rev.decipheredLines
                ? `
                  <div class="deciphered-box">
                    <h4>ELDER FUTHARK TRANSLITERATION</h4>
                    <div class="prose-block">
                      ${rev.decipheredLines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}
                    </div>
                  </div>
                `
                : ""
            }
          `);
          break;

        default:
          break;
      }
    }

    els.readerBody.className = `reader-body size-${state.fontSize}`;
    els.readerBody.innerHTML = htmlParts.join("");
  }

  function closeReader() {
    if (els.readerBackdrop.hidden) return;
    els.readerBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    state.activeSlug = null;
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function bindEvents() {
    // Category tabs
    els.categoryTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.category = tab.dataset.filter;
        els.categoryTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderArchive();
      });
    });

    // Trait chips
    els.traitChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const trait = chip.dataset.trait;
        if (state.traits.has(trait)) {
          state.traits.delete(trait);
          chip.setAttribute("aria-pressed", "false");
        } else {
          state.traits.add(trait);
          chip.setAttribute("aria-pressed", "true");
        }
        renderArchive();
      });
    });

    // Search
    els.searchInput.addEventListener("input", () => {
      state.search = els.searchInput.value;
      els.clearSearchBtn.hidden = state.search.length === 0;
      renderArchive();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      els.searchInput.value = "";
      els.clearSearchBtn.hidden = true;
      els.searchInput.focus();
      renderArchive();
    });

    // Reset filters
    els.resetFiltersBtn.addEventListener("click", () => {
      state.category = "all";
      state.traits.clear();
      state.search = "";
      els.searchInput.value = "";
      els.clearSearchBtn.hidden = true;
      els.categoryTabs.forEach((t) => {
        const isAll = t.dataset.filter === "all";
        t.classList.toggle("is-active", isAll);
        t.setAttribute("aria-selected", isAll ? "true" : "false");
      });
      els.traitChips.forEach((c) => c.setAttribute("aria-pressed", "false"));
      renderArchive();
    });

    // View mode switch
    els.viewGridBtn.addEventListener("click", () => {
      state.viewMode = "grid";
      els.viewGridBtn.classList.add("is-active");
      els.viewGridBtn.setAttribute("aria-pressed", "true");
      els.viewTimelineBtn.classList.remove("is-active");
      els.viewTimelineBtn.setAttribute("aria-pressed", "false");
      renderArchive();
    });

    els.viewTimelineBtn.addEventListener("click", () => {
      state.viewMode = "sequence";
      els.viewTimelineBtn.classList.add("is-active");
      els.viewTimelineBtn.setAttribute("aria-pressed", "true");
      els.viewGridBtn.classList.remove("is-active");
      els.viewGridBtn.setAttribute("aria-pressed", "false");
      renderArchive();
    });

    // Taxonomy drawer
    els.taxonomyToggleBtn.addEventListener("click", () => {
      const nextHidden = !els.taxonomyDrawer.hidden;
      els.taxonomyDrawer.hidden = nextHidden;
      els.taxonomyToggleBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
    });

    // Random signal
    els.randomBtn.addEventListener("click", () => {
      const pool = getFilteredReveries();
      const list = pool.length ? pool : indexedReveries;
      const pick = list[Math.floor(Math.random() * list.length)];
      if (pick) openReverie(pick.slug);
    });

    // Card / Row click delegation
    els.archiveContainer.addEventListener("click", (e) => {
      const target = e.target.closest("[data-slug]");
      if (target) {
        openReverie(target.dataset.slug);
      }
    });

    // Reader controls
    els.closeReaderBtn.addEventListener("click", closeReader);
    els.readerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.readerBackdrop) closeReader();
    });

    els.prevReverieBtn.addEventListener("click", () => {
      if (els.prevReverieBtn.dataset.target) {
        openReverie(els.prevReverieBtn.dataset.target);
      }
    });

    els.nextReverieBtn.addEventListener("click", () => {
      if (els.nextReverieBtn.dataset.target) {
        openReverie(els.nextReverieBtn.dataset.target);
      }
    });

    els.sizeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fontSize = btn.dataset.size;
        els.sizeButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        els.readerBody.className = `reader-body size-${state.fontSize}`;
      });
    });

    els.copyLinkBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        els.copyLinkLabel.textContent = "Copied!";
        setTimeout(() => {
          els.copyLinkLabel.textContent = "Share";
        }, 1600);
      } catch {
        els.copyLinkLabel.textContent = "Copy URL";
      }
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const modalOpen = !els.readerBackdrop.hidden;
      if (modalOpen) {
        if (e.key === "Escape") closeReader();
        if (e.key === "ArrowLeft" && !els.prevReverieBtn.disabled) {
          openReverie(els.prevReverieBtn.dataset.target);
        }
        if (e.key === "ArrowRight" && !els.nextReverieBtn.disabled) {
          openReverie(els.nextReverieBtn.dataset.target);
        }
      } else if (e.key === "/" && document.activeElement !== els.searchInput) {
        e.preventDefault();
        els.searchInput.focus();
      }
    });

    // Hash routing
    window.addEventListener("hashchange", () => {
      const slug = window.location.hash.replace(/^#/, "");
      if (slug) {
        openReverie(slug, false);
      } else {
        closeReader();
      }
    });
  }

  function init() {
    bindEvents();
    renderArchive();
    const initialSlug = window.location.hash.replace(/^#/, "");
    if (initialSlug) {
      openReverie(initialSlug, false);
    }
  }

  init();
})();
