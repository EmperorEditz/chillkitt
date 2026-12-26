# ChillKit (v0.1)

A calm, Dusk & Lavender **toolkit + interactive teacher** built inside Adobe After Effects.

- **Version 1 scope**: Panel UI, 5 interactive beginner lessons (JSON-driven), 3 tools with manual *"Teach me how this works"* guides, *"What is this?"* inspector, *"How do I..."* search, and an optional off-by-default lo-fi focus mode using only your own local audio files.
- **Compatibility**: Targets After Effects 2020 (`CSXS 9.0` / Chromium 61 / ES3 ExtendScript) with manifest support from AE CC 2019 through future versions (`[16.0,99.9]`).
- **Setup**: See [INSTALL.md](./INSTALL.md) for simple step-by-step installation and testing instructions.

## Architecture (UXP-ready)

```text
CSXS/manifest.xml   After Effects CEP manifest (AEFT [16.0,99.9], CSXS 9.0)
host/               ExtendScript ES3 layer — all direct AE project calls
  ├── json.jsx      ES3 JSON stringify/parse helper
  ├── utils.jsx     Undo wrapper & comp/layer helpers
  ├── lessons.jsx   Practice comp builders & lesson checkers
  ├── tools.jsx     Anchor Point Mover, Easing Presets, Layer Organizer
  ├── inspector.jsx "What is this?" selection reader
  └── index.jsx     Single entry point (ChillKitHost.dispatch)
src/
  ├── ae/           ★ Single TypeScript adapter layer (only bridge.ts touches CEP)
  ├── data/         JSON lessons, roadmap, tool guides, easing presets, glossary
  ├── components/   Calm, narrow-panel React UI components
  └── styles/       Dusk & Lavender theme (Chromium 61 safe)
```

When moving to After Effects **UXP** in the future, replace `src/ae/bridge.ts` (and swap `host/*.jsx` actions for UXP API calls) without rewriting the React UI or JSON lessons.

## Commands

```bash
npm install       # Install build dependencies
npm run dev       # Preview UI in a web browser (mock AE mode)
npm run typecheck # Check TypeScript types
npm run build     # Build self-contained extension into dist/
npm run verify    # Check dist/ for CEP 9 / Chromium 61 / ES3 safety
```
