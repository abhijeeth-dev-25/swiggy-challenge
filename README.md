# Swiggy Food for Thought 2.0 — private phone demo

Phase 1 is a scripted, reference-based recreation of two Swiggy journeys in Hyderabad. It is a visual simulation, not a Swiggy-operated application. No calls are made to Swiggy, payment, authentication, location, analytics, or booking services. All venues, orders, prices, offers, and dates in the UI are staged. The exact live iOS layouts and regional or account-specific variants were not independently verified.

## Run

Use Node.js 20.19+ (or a supported newer LTS) and npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

Open `dist/index.html` directly in Chrome for an offline copy. Use **Play**, the scene controls, the timeline slider, or tap visible app actions. Add `?record=1` to use the clean portrait recording layout and `&autoplay=1` to start the scripted cut on load. The review cut is intentionally silent.

For a workstation with Chromium and FFmpeg:

```sh
CHROMIUM_PATH=/path/to/chrome npm run test:browser
CHROMIUM_PATH=/path/to/chrome npm run record
```

`record` exports a portrait MP4 to `out/`. The browser test opens the production file directly, clicks through both flows, visits all ten scenes, exercises playback and pause, and checks for horizontal overflow and outbound requests.

## Project layout

| Path | What lives there |
| --- | --- |
| `src/components/device/` | Phone frame, Android-inspired status area, action indicator |
| `src/components/ui.jsx` | Shared cards, navigation, headings, and buttons |
| `src/scenes/food/` | Food discovery, menu, cart, and checkout preview |
| `src/scenes/dineout/` | Dineout discovery, venue details, booking, and bill preview |
| `src/timeline/` | Scene order, timings, seek and replay logic |
| `src/fixtures/` | Local staged entities/prices and image bindings |
| `docs/` | Reference notes, scope, and review checklist |
| `scripts/`, `tests/` | Browser verification, MP4 capture, timeline tests |

## Review workflow

The work is isolated on `phase-1/phone-baseline` and intended for private review. No live data or services are in scope. Do not publish, share the submission assets publicly, or deploy a public preview without the permission required by the challenge.

First approve the current-experience baseline. Phase 2 can then add a visibly labeled MenuDot proposal (table QR, shared ordering and split bill) and the matching presentation. Those concepts are intentionally absent from this build.
