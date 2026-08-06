# Build Prompt: Rostrum — Single-Word Speaking Challenge (Frontend Only)

Build a **frontend-only** React web app called **Rostrum**. No backend, no database — everything runs in the browser, calling the free public Datamuse API directly for topic words.

## Tech Stack

- React 18, plain **JavaScript** (no TypeScript)
- Vite for the build tooling
- Tailwind CSS for styling
- Web Audio API for sound effects (synthesized in-browser — no audio files needed)
- Datamuse API (`https://api.datamuse.com`) called directly from the client — free, no key, CORS-enabled

## Concept

The user picks a **difficulty** and a **topic category**, then presses **Spin**. A single word spins rapidly through a list (like a slot-machine reel), decelerates, and lands on a final word pulled from the Datamuse API related to that category. The user can then start a short prep timer before speaking.

## Layout & Components

### 1. Header
App name ("Rostrum") centered at the top, small subtitle underneath.

### 2. Difficulty selector
A pill-shaped segmented control with three options: **Easy / Medium / Hard**.
- Rendered as a rounded glass capsule containing three buttons.
- The active option gets a solid gradient fill; inactive options are transparent with muted text.
- **Default selection on load: Easy.**
- Difficulty controls the prep-timer length shown on the action bar (e.g. Easy = 1 min, Medium = 2.5 min, Hard = 5 min) — it does not change how the word itself is generated.

### 3. Category selector
A rounded glass pill showing the current category with a left chevron icon and a dropdown caret. Clicking cycles through categories or opens a dropdown list. Categories: General, Technology, AI, Business, Science, Psychology, History, Economics, Politics, Health, Education, Philosophy, Climate, Startups.

### 4. Hero topic display
The centerpiece of the screen:
- Small uppercase eyebrow label ("YOUR TOPIC") in the accent color
- One large word rendered in a big display font, centered
- During the spin, the word should rapidly cycle through random words (motion blur/opacity dip while cycling), slow down, and settle on the final word with a small pop/scale animation

### 5. Action bar
Three controls in a row below the topic:
- **Spin again** — glass or solid button with a refresh icon, re-rolls the word
- **Start [X] min timer** — primary button (solid gradient or solid white/black, high contrast), starts the prep countdown for the selected difficulty
- **Settings** — circular icon-only button (gear icon), opens the settings panel

## Datamuse Integration

Do **not** use a static local word list as the primary source — pull words live from Datamuse.

- Map each category to 2–4 anchor words (e.g. `climate` → `climate, environment, energy, planet`)
- On spin, call: `GET https://api.datamuse.com/words?rel_trg={anchor}&max=50` (the `rel_trg` relation returns words statistically associated with the anchor — richer and more varied than plain synonyms)
- Pick one anchor at random per spin, fetch its related words, filter out anything that isn't a clean single word (strip multi-word phrases and non-alphabetic results), capitalize, and select one at random as the landing word
- **Cache** each anchor's word list in memory for ~30 minutes so repeated spins on the same category don't refetch every time
- **Fallback:** keep a small hardcoded word list per category (5–10 words) so the app still works if Datamuse is unreachable, slow, or rate-limited — never let a failed fetch break the spin animation
- During the spin animation itself, cycle through whatever word pool is currently available locally (cached list or fallback) for the rapid visual effect — the *final* landed word should be the one actually fetched/selected for that spin

## Sound Design

All sounds synthesized with the Web Audio API — no audio files.

- **Spin/tick sound**: a short, quiet square-wave tick fired on every word change during the rapid-cycle phase (creates a "wheel spinning" rhythm as it speeds up/slows down)
- **Landing/selection sound**: a distinct, slightly more resonant "click" or two-tone chime when the word settles — should feel satisfying, like a lock-in
- **Important**: browsers block audio until a real user gesture. Create/resume the `AudioContext` on the very first click/tap anywhere in the app (not just the spin button), so sound is guaranteed to work by the time the user presses Spin.
- All sounds respect a mute toggle in Settings.

## Settings Panel

Floating circular gear button (bottom-right, fixed position) opens a bottom sheet / modal containing:

- **Theme switcher** — two selectable visual styles for the whole app (see "Visual Themes" below), shown as two preview swatches or labeled buttons
- **Sound effects** — on/off toggle
- **Reduce motion** — on/off toggle (disables/shortens animations for accessibility)
- **Category** — same category picker, duplicated here for convenience (optional)

## Visual Themes (switchable in Settings)

Design two distinct dark visual styles the user can toggle between. Both are dark, glassmorphic, premium-feeling — they differ in background treatment and accent color:

**Theme A — "Ember Glass"**
- Solid near-black background with two soft warm radial glows in opposite corners (amber/orange top-right, deep orange bottom-left)
- Subtle 1px grid overlay at low opacity
- Glass panels: `rgba(20,20,20,0.6)` with heavy backdrop blur and a hairline white border
- Accent: warm orange gradient
- Primary CTA button: solid white with dark text, soft white glow on hover

**Theme B — "Aurora Mesh"**
- Multi-color mesh gradient background (blend of violet, teal, and coral blobs) at low opacity over a deep charcoal base, plus a fine grain texture overlay for a cinematic feel
- Glass panels: slightly cooler tint, `rgba(28,33,33,0.6)`, blurred
- Accent: a warm amber/coral primary color
- Primary CTA button: solid accent-color fill with a soft glow

Both themes share the same layout, spacing, typography scale, and component structure — only the background treatment, panel tint, and accent color change. Default theme on first load: **Ember Glass**.

## Typography

- Display/headline font: a serif or slab display face for the big topic word and app name (e.g. a Google Font like Libre Caslon Text, Fraunces, or similar — pick one and use it consistently)
- UI/body font: a clean grotesque sans (e.g. Hanken Grotesk, Inter, or similar)
- Small uppercase labels (eyebrow text, category label) use a heavier weight with wide letter-spacing

## Interaction Flow

1. App loads → Easy selected by default, first category selected, no topic shown yet (placeholder state, e.g. "Press spin to begin")
2. User optionally changes difficulty and/or category
3. User presses **Spin** → word-cycling animation begins immediately using cached/fallback words, while a Datamuse fetch runs in the background for the real result
4. Animation runs for a minimum duration (~1.5–2s) AND waits for the fetch to resolve (whichever is longer), then decelerates and settles on the fetched word, playing the landing sound
5. Action bar updates to show "Spin again" and "Start [X] min timer"
6. Pressing the timer button starts a countdown (simple circular progress ring or plain countdown text is fine) for the difficulty's configured duration

## Non-Goals (explicitly out of scope for this build)

- No backend server, no API keys, no database
- No AI-generated roles/audiences — this build is single-word topics only
- No user accounts or persisted history (in-memory state only is fine)

## Deliverable

A single Vite + React (JavaScript) project, organized into clear components (Header, DifficultySelector, CategoryPicker, TopicDisplay, ActionBar, SettingsPanel, ThemeProvider or similar), styled with Tailwind, with all Datamuse calls and Web Audio sound logic in dedicated utility files (e.g. `utils/datamuse.js`, `utils/sound.js`).
