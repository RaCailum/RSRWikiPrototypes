# Translating Prototypes Back Into Notion

Notion doesn't allow arbitrary page-wide CSS, so each prototype is designed around **real Notion blocks** you can deploy directly onto a draft wiki page (and eventually the live homepage).

## 1. Notion-Native Blocks We Can Use Directly

| Prototype Element | Notion Block / Feature |
|---|---|
| 2-Column Hero Split | `<columns>` (`65%` / `35%`) with `<callout color="red_bg">` + key emblem `<image>` |
| Quick-Start CTA | Bold mention link inside a `<callout color="orange_bg">` or `<callout color="red_bg">` |
| Codices Showcase (`Somniantium` + `Lucentium`) | `<tabs>` block with `<tab icon="🌙">` and `<tab icon="☀️">` containing full-width 4-column Gallery views |
| World Encyclopedia (`Characters`, `Locations`, etc.) | `<tabs>` block replacing the unbalanced 4-column stack (fixes the ~2,700px vertical dead-space) |
| Compact Weekly Dispatch | `<callout color="gray_bg">` containing a `Weekly Updates` view filtered to `Status = ACTIVE` (card/list mode, limit 1–2) |
| Reusable Footer Nav | `<synced-block-reference>` pointing to your existing `Footers` page |

## 2. Custom Visual Widgets via Notion HTML `<embed>`

Notion supports uploading small self-contained `.html` files as attachments and embedding them inline (`<embed source="file-upload://..." />`). Good candidates for custom HTML embeds:

- **Top Atmospheric Hero / Series Arc Progress Strip** (*Part 1: Bloodtiger → Part 2: Sunset → Part 3: Mitternacht*)
- **Custom Crimson/Obsidian Section Dividers** with runic/typographic section titles
- **Interactive Canon Legend / Reading-Order Strip** (linking directly to `Prologue - The Bore`, `Codex Somniantium`, and `Codex Lucentium`)

## 3. Live Database-Bound Widgets via Notion `<custom-block>`

You already have a `<custom-block>` running on `Red Sun Rising Atlas (WIP)`. Once we lock in the winning homepage layout, any dynamic widget (like an interactive timeline scrubber or POV filter) can either stay as a native Notion view or be upgraded into a custom block.
