# Codex Somniantium — Signal Archive Browser

A standalone static web browser for the 20 **Codex Somniantium** fragments from the *Red Sun Rising* wiki, built with zero build dependencies so it works locally or directly on **GitHub Pages**.

## Features
- **Archive Grid & Signal Sequence Views:** Browse all 20 Reveries visually with artwork cards or switch to a chronological reception sequence view.
- **Classification & Trait Filtering:** Filter by `Standard (10)`, `Memory Recall (4)`, and `TAXIS (6)`, plus signal attributes (`Has Audio / Suno`, `Anomalous / Runic`, `Tagged Character`).
- **Full-Text Search:** Searches titles, prose, character tags, decoded layers, and normalized de-glitched text.
- **Interactive Fragment Reader:**
  - **Memory Recall Layer Switcher** (Reveries I–IV): View all layers together, only the original signal, or only the recovered `// MEMORY RECALL I //` layer.
  - **Elder Futhark Decipher Toggle** (Reverie V): Reveal the English transliteration alongside the runic inscription.
  - **De-Glitch / Clean Read Mode** (Reveries I & XIX): Normalize Zalgo combining marks and Fraktur Unicode text into clean typography on demand.
  - **Suno Soundtrack Links & Keyboard Navigation:** `←` / `→` to step through Reveries, `Esc` to close, `/` to focus search, and `#reverie-1`–`#reverie-20` shareable URL hashes.

## Project Structure
- `index.html` — Page shell and reader modal
- `styles.css` — Dark cosmic archival theme and responsive layout
- `app.js` — Filtering, search, de-glitching, and reader interactions
- `data/reveries.js` — All 20 Reverie entries and metadata
- `assets/` — Local artwork assets exported from Notion

## Hosting on GitHub Pages
1. Push this directory to a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch** and choose `main` / `/ (root)`.
4. Save and visit your published GitHub Pages URL.
