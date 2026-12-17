# MenuDot for Swiggy Dineout

A private, offline React prototype for DotDrive’s CMRCET entry in Swiggy Food for Thought 2.0. The source is based on [the supplied project](https://github.com/abhijeeth-dev-25/swiggy-challenge/tree/cc8f5e25af188d58b304c75804f4c36ee34c8990).

Three friends explore local dishes in their own languages, check personal costs before committing and pay their shares against one simulated restaurant bill.

## Watch or explore

Open the standalone **MenuDot-Demo.html** in a browser and press **Watch demo** or the orange play button. The HTML demo is silent. The MP4 includes instrumental music, tap cues and on-screen explanations.

- Click a chapter to start from a settled screen. Tap controls inside the phone to take over the demo.
- Choose **Food** on the home screen for a delivery preview. Return to **Dineout** for the table booking.
- On **Ask MenuDot**, select English, Hindi, Telugu, Punjabi or Assamese. These are scripted dish notes.
- The budget check offers Asha a cheaper grain bowl. Choosing it recalculates the bill. The recorded version keeps the biryani.
- At checkout, switch between **Equally** and **By dish**. Tap a name for its calculation. Only one breakdown opens at a time.
- The chapter buttons and timeline return to the scripted example. Playback speed cycles through 1×, 1.25×, 1.5× and 0.75×. Use Space for play or pause when a control is not focused, the arrow keys to step and Home to restart.

## Local development

Use Node.js 20.19+ or a recent Node.js 22 or 24 release.

```sh
npm ci
npm run dev
npm test
npm run build
```

The production build bundles scripts, photos, fonts and styles into `dist/index.html`. The demo makes no remote requests. Run it by opening the file directly. Append `?autoplay=1` for automatic playback, `?t=57700` for the bill or `?view=original` for the original ten-screen Food and Dineout study. Reduced motion disables automatic start and movement. Interactive choices reset on refresh.

## Browser checks and video

Install Playwright Chromium and have FFmpeg available for recording. An existing Chromium executable can be specified through `CHROMIUM_PATH`.

```sh
npx playwright install chromium
npm run test:browser
npm run record
```

Recording renders 2,334 frames at 30 fps. Allow about 1 GB for temporary frames. The silent cut is `out/MenuDot-Demo.mp4`. The scored cut is `out/MenuDot-Walkthrough.mp4`. Both are 1080 × 1920. The clock, captions and chapters are in `src/menu/journey.mjs`. The score and UI sounds are synthesized locally in `scripts/soundtrack.mjs`. The original cut can still be captured with `npm run record:baseline`.

## Scope

All scanner, translation, invitation, ordering and payment actions are staged for the simulation. No Swiggy MCP, camera, live restaurant, payment account or messaging integration is connected. The food descriptions are example copy, including the sesame note. The restaurant, prices, timings and offers are illustrative.

The three presentation illustrations and photographs in `src/menu/images` are AI-generated project assets. The other food and venue photos come from the supplied project. See [image credits](docs/phase-1-references.md) and the font licence files in `src/menu/fonts`. The serving-dish speech bubble and table marks are local SVG components. The other controls use Lucide.

Keep the challenge materials private. The [official submission rules](https://www.foodforthoughtchallenge.in/#submissions) require approval from Swiggy before public sharing.
