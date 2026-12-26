# Installing & Testing ChillKit v1 in After Effects

This guide walks you through installing ChillKit on **Windows** for **After Effects 2020** (and explains how to test on newer versions too). No coding experience needed!

---

## Step 1: Turn on After Effects "Debug Mode" (one time only)

Because ChillKit is your own custom panel (not yet signed with a paid certificate), After Effects hides unsigned panels until you flip a small setting called `PlayerDebugMode`.

### Option A — Easy PowerShell command
Open **PowerShell** (Start menu → type `PowerShell`) and paste this line, then press Enter:

```powershell
New-Item -Path "HKCU:\Software\Adobe\CSXS.9" -Force | Out-Null; Set-ItemProperty -Path "HKCU:\Software\Adobe\CSXS.9" -Name "PlayerDebugMode" -Value "1" -Type String
```

*(If you also test on newer After Effects versions later, repeat with `CSXS.10`, `CSXS.11`, or `CSXS.12` instead of `CSXS.9`.)*

### Option B — Manual Registry Editor
1. Press `Win + R`, type `regedit`, press Enter.
2. Go to `HKEY_CURRENT_USER\Software\Adobe\CSXS.9` (if `CSXS.9` isn't there, right-click `Adobe` → **New → Key** and name it `CSXS.9`).
3. Inside `CSXS.9`, right-click empty space → **New → String Value**.
4. Name it **`PlayerDebugMode`**, double-click it, and set its Value data to **`1`**.

---

## Step 2: Copy ChillKit into After Effects' Extensions folder

You can run the helper script inside this project folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\install-win.ps1
```

Or do it manually:
1. Make sure the `dist` folder exists (if you ever edit code, run `npm run build` first).
2. Press `Win + R`, type `%APPDATA%\Adobe\CEP\extensions`, and press Enter. *(Create the `CEP` or `extensions` folder if it doesn't exist yet.)*
3. Copy the entire contents of `chillkit\dist\` into a new folder named:
   ```text
   %APPDATA%\Adobe\CEP\extensions\com.chillkit.panel
   ```
   Inside `com.chillkit.panel`, you should immediately see `index.html`, `CSXS\`, `host\`, `assets\`, and `icons\`.

---

## Step 3: Open ChillKit in After Effects 2020

1. **Close and reopen** After Effects 2020 completely.
2. In the top menu, click **Window → Extensions → ChillKit**.
3. Drag the ChillKit tab into any narrow side dock next to your Project or Effects panel!

> **Optional preview outside After Effects:** Run `npm run dev` in this folder and open `http://localhost:5173` in Chrome to click around the UI in preview mode.

---

## Step 4: Quick Testing Checklist (Flagged Items to Verify in AE 2020)

Every lesson is marked with a small **"AE 2020 check"** note so you can verify wording and behavior directly inside After Effects:

- [ ] **Panel loads cleanly** with Dusk & Lavender styling (no broken layout or blank screen).
- [ ] **Lesson 1 — Workspace & Timeline**: Confirm *"Open sample comp"* creates a lavender card; check menu wording `Window > Workspace > Default`.
- [ ] **Lesson 2 — Compositions**: Create a 1920×1080, 30 fps, 5-second comp with `Ctrl+N`, tap *"Check my work"*, verify pass + hints on wrong size.
- [ ] **Lesson 3 — Layers & Transforms**: Confirm *"Create practice comp"* adds `Move Me`; press `P`, `S`, `R`, or `T`, change a value, tap *"Check my work"*.
- [ ] **Lesson 4 — Keyframes**: Add 2 Position keyframes with different values on `Animate Me`, tap *"Check my work"*.
- [ ] **Lesson 5 — Easy Ease & Graph Editor**: Select both Linear keyframes on `Ease Me`, press `F9`, verify they turn into hourglasses and *"Check my work"* passes.
- [ ] **Tool 1 — Anchor Point Mover**: Select a shape or text layer and click corners/center; confirm the layer stays in place while the crosshair moves.
- [ ] **Tool 2 — Easing Presets**: Select 2+ keyframes (try both Position and Scale) and click *Gentle*, *Smooth*, *Snappy In*, and *Punchy*.
- [ ] **Tool 3 — Layer Organizer**: Test *Auto-color layers by type*, *Organize Project into folders*, and *Clean up layer names*.
- [ ] **Tool 4 — One-Click Setups (Free)**: Test **+ Null Layer (centered)**, **+ Fit-to-Comp Solid Matte**, and **+ Adjustment Layer** — verify they work without Pro.
- [ ] **Custom Easing Graph Builder (Free)**: Inside Easing Presets, drag the lavender/mint handles, adjust sliders, apply to selected keyframes, and save/reapply/delete a custom curve.
- [ ] **Assets tab & guide**: Open a free library link in your browser and test **Import a downloaded file from my computer** (Free). Then click **$5 Pro** → *Try Pro preview locally* to test **Grab & import an asset** with a direct HTTPS `.png` or `.mp4` link.
- [ ] **Lo-fi focus playlist**: Add 2+ local audio files you own, test Prev / Play / Pause / Next, Shuffle, Loop modes, Volume, and removing one track.
- [ ] **What is this? (Inspect tab)**: Select a layer, then a Transform property (like Position), then an effect, and tap *"Explain what I selected"*.
- [ ] **Search box**: Type `ease`, `anchor`, `comp`, and `keyframe`.
- [ ] **Lo-fi focus mode**: Confirm it starts **off** and silent; try choosing a local MP3/WAV you own, play/pause, and adjust volume.

### Troubleshooting
- **Panel doesn't appear under Window → Extensions:** Double-check Step 1 (`PlayerDebugMode` = `1` under `CSXS.9`) and confirm `manifest.xml` sits at `com.chillkit.panel\CSXS\manifest.xml`.
- **Want to inspect console errors?** While ChillKit is open in AE 2020, open Chrome and visit `http://localhost:8092`.
- **Script error on an action:** Close and reopen the ChillKit panel after copying updated files.

---

## How to Add More Lessons Without Changing UI Code

Each lesson lives in its own JSON file inside `src/data/lessons/`. Duplicate one of the existing JSON files, update the `id`, `title`, `steps`, and `hints`, then:
1. Import it in `src/data/index.ts`.
2. Flip `availableInV1: true` (and set `lessonId`) in `src/data/roadmap.json`.
3. Add a matching checker case in `host/lessons.jsx` if it should auto-check the project.
4. Run `npm run build` and re-run `scripts\install-win.ps1`.
