# MenuDot for Swiggy Dineout

An offline React prototype for DotDrive’s CMRCET entry in Swiggy Food for Thought 2.0. The source is based on [the supplied project](https://github.com/abhijeeth-dev-25/swiggy-challenge/tree/4c1d4aa0cdcf4b9f43c233c503817fb5fe727577).

Three friends explore local dishes in their own languages, check personal costs before committing and pay their shares against one simulated restaurant bill.

## Watch or explore

Open **dist/index.html** after building the project and press **Watch demo** or the orange play button. The HTML demo has no background track. Tap the speaker on a chat reply to hear it if a local voice is installed for the selected language. The MP4 includes instrumental music, tap cues and on-screen explanations.

- On a phone, tap **Try app** to remove the simulated bezel. Tap **Back to demo** to restore the walkthrough controls. On desktop, **Try MenuDot** opens the chat.
- Click a chapter to start from a settled screen. Tap controls inside the phone to take over the demo.
- Choose **Food** on the home screen for a delivery preview. Return to **Dineout** for the table booking.
- Book for 1–5 guests. **Done** on the confirmation closes the booking flow. Open the confirmed reservation on Dineout home to see the details again.
- At the restaurant tap **Scan table** in the centre of the Dineout bottom bar. Walk-ins can use it directly. Terracotta Social’s booking discount is capped at ₹60. The larger campaign on the discovery page is a separate example.
- Open **DineCash** beside search or tap the reward banner above the restaurant actions. After checkout tap **DineCash earned** to see the wallet. This demo credits 20% of the payer’s own share for a future visit. Meera’s ₹139 payment yields ₹27.80 in simulated rewards and the table still pays ₹627.
- In **Ask AI**, type “Veg under ₹150”, “Compare dosa and bowl”, “Is it spicy?” or “My share with lassi”. Try the follow-up buttons, switch between English, Hindi, Telugu, Punjabi and Assamese and add a dish to the shared order.
- **Dish details** shows the portion, ingredients, sides and heat from the sample menu. **Compare with home** uses Meera’s example of a mild dosa in Delhi (1/5) against this kitchen’s regular recipe in Hyderabad (3/5). Try “In Pune I usually order 4/5 heat” to change the comparison. These are illustrative personal preferences and recipe ratings.
- **Podi on the side** attaches a kitchen note. Choose **Regular** to remove it before adding the dosa. The item choice changes the shared cart, budget check, individual shares and receipt.
- The budget check offers Asha a cheaper grain bowl. Choosing it recalculates the bill. The recorded version keeps the biryani.
- At checkout, switch between **Equally** and **By dish**. Tap a name for its calculation. Only one breakdown opens at a time.
- The chapter buttons, timeline and resuming automatic playback return to the scripted example. Playback speed cycles through 1×, 1.25×, 1.5× and 0.75×. Use Space for play or pause when a control is not focused, the arrow keys to step and Home to restart.

## Local development

Use Node.js 20.19+ or a recent Node.js 22 or 24 release.

```sh
npm ci
npm run dev
npm test
npm run build
```

The production build bundles scripts, photos, fonts and styles into `dist/index.html`. The demo makes no remote requests. Run it by opening the file directly. Append `?autoplay=1` for automatic playback, `?app=1` for the mobile view, `?t=24200` for chat, `?t=72500` for the bill or `?view=original` for the original ten-screen Food and Dineout study. Reduced motion disables automatic start and movement. Interactive choices reset on refresh.

## Browser checks and video

Install Playwright Chromium and have FFmpeg available for recording. An existing Chromium executable can be specified through `CHROMIUM_PATH`.

```sh
npx playwright install chromium
npm run test:browser
npm run record
```

Recording renders 2,685 frames at 30 fps. Allow about 1 GB for temporary frames. The silent cut is `out/MenuDot-Demo.mp4`. The scored cut is `out/MenuDot-Walkthrough.mp4`. Both are 1080 × 1920. The clock, captions and chapters are in `src/menu/journey.mjs`. The score and UI sounds are synthesized locally in `scripts/soundtrack.mjs`. The original cut can still be captured with `npm run record:baseline`.

## Scope

The menu assistant uses a local intent matcher and example translations from `src/menu/assistant.mjs`. It recognises a limited set of typed questions and follow-ups. It does not call a language model. Unsupported questions and allergy checks direct diners to the available menu or restaurant staff. The scanner, invitation, kitchen updates and payments are simulations. No Swiggy MCP, camera, live restaurant, payment account or messaging integration is connected. The food descriptions are example copy, including the sesame note. The restaurant, prices, timings and offers are illustrative.

The three presentation illustrations and photographs in `src/menu/images` are AI-generated project assets. This repository build renders the campaign, ticket and service illustrations with React and CSS, and reuses the repository’s photos. It excludes reference screenshot artwork. See [image credits](docs/phase-1-references.md) and the font licence files in `src/menu/fonts`. The chilli indicators, serving-dish speech bubble and table marks are local SVG components. The other controls use Lucide.

Keep the challenge materials private. The [official submission rules](https://www.foodforthoughtchallenge.in/#submissions) require approval from Swiggy before public sharing.
