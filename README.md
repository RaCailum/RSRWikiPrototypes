# Red Sun Rising Wiki — Homepage Prototypes

A prototyping sandbox for redesigning the **Red Sun Rising Wiki** Notion homepage ([live site](https://redsunrising.notion.site/?v=367a33137432806d98a0000c3c5623eb)).

## Why We're Prototyping

An audit of the live homepage identified four high-impact opportunities to make the wiki feel like a flagship sci-fi/fantasy portal instead of an admin directory:

1. **Eliminate the ~2,700px vertical dead-space** in the 4-column lore section, where `Codex Somniantium` stacks 20 gallery cards vertically (~3,633px) next to shorter `Characters`, `Organizations`/`Events`, and `Locations` lists (~830–960px).
2. **Add an above-the-fold Hero & Reader Entry Point** (*"New to Red Sun Rising? Start with Bloodtiger → Prologue: The Bore"*) instead of opening with a red text paragraph and a 12-link directory wall.
3. **Use Notion `<tabs>` and horizontal Gallery Grids** so readers can browse `Codex Somniantium`, `Codex Lucentium`, `Characters`, `Organizations`, `Locations`, `Events`, `Things`, and `Species` cleanly without narrow squeezed columns.
4. **Unify the color palette & `Weekly Updates` strip** around obsidian/charcoal surfaces with crimson and amber accents (matching the *Bloodtiger* callout aesthetic) rather than mixing standalone green cards and raw colored text.

---

## Repository Structure

- `index.html` (and `story-portal.html`) — **Official Story-First Reader Portal** featuring your real Notion artwork (duel cover banner, crimson emblem, vertical sigil, 16 *Bloodtiger* covers + POV icons, 20 *Codex Somniantium* covers, 3 *Codex Lucentium* covers, 9 *Species* cards, and 24 character portraits) with clickable links to `redsunrising.notion.site`.
- `chapters/` — **Chapter Chronicle**: Full chapter index across *Bloodtiger*, *Codex Somniantium*, *Codex Lucentium*, and *Short Side Stories* with **Story Version vs Chronological Version** sorting, character focus (`POV Lead Only` vs `POV + Featured`), era quick-jumps, location filters, Grid/Timeline Spine views, and a chapter inspector modal.
- `codex-somniantium/` — **Codex Somniantium Signal Archive Browser**: Standalone interactive reader for all 20 Reveries with category filters, full-text search, Elder Futhark deciphering, Memory Recall layer switching, De-Glitch mode, and local artwork.
- `studio.html` — **Prototype Comparison Studio**: Compare the *Current Layout* side-by-side with the 3 original layout directions across Desktop (`1073px`) and Mobile (`390px`) viewports, plus a **Notion Blueprint** toggle.
- `data/wiki-snapshot.json` — Real content snapshot exported from the Red Sun Rising Notion databases (`Story List`, `Chapter List`, `Characters`, `Organizations`, `Locations`, `Events`, `Things`, `Species`, `Weekly Updates`).
- `notion/homepage-blueprint.md` — Notes and Notion-flavored Markdown building blocks (`<tabs>`, `<columns>`, `<callout>`, `<toggle heading>`, HTML `<embed>` widgets) for translating the chosen prototype back into Notion.

---

## Three Prototype Directions

| # | Concept | Best For | Key Notion Translation |
|---|---|---|---|
| **01** | **Story-First Reader Portal** | Guiding new readers straight into *Bloodtiger* and the Codices | 2-col Hero Callout, HTML Series Arc `<embed>`, `<tabs>` for Codices & Lore |
| **02** | **Editorial Lore Codex** | Magazine-style worldbuilding showcase & chronological discovery | Full-width Cover + CTA, 2×2 Portal Grid, Chronology `<embed>`, Tabbed Galleries |
| **03** | **In-Universe Tactical Dossier** | Sci-fi / covert-ops briefing vibe (*Systems Alliance* / *Templar* files) | Terminal Header `<embed>`, POV-filtered Chapters, Faction Ledger Table |

---

## Preview Locally

Since `index.html` is completely self-contained, open it directly in any browser or serve the folder locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
