# Morse Code Studio

A mobile-friendly Morse code learning workspace built with plain HTML, CSS, and JavaScript.

## Features
- Encode text into International Morse code.
- Play dot/dash audio and display screen-flash signals.
- Compose Morse by tapping for a dot and pressing/holding for a dash.
- Practice decoding random or custom challenges.
- Browse letters, numbers, punctuation, and common operating signals.
- Save a personal custom word/signal library in browser storage.
- Export and restore the custom library as JSON.

## Run locally
Open `index.html` in a modern browser. No build step or package installation is required.

## Publish with GitHub Pages
1. Open repository **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for GitHub Pages to publish. The site URL will appear in the Pages settings.

Private repository Pages availability depends on your GitHub plan and organization settings. The published site's access also depends on the selected visibility and plan.

## Notes
- Screen flashing uses the page display, not the physical phone flashlight. Browsers do not provide a universal flashlight API.
- Audio starts after a user action, as required by modern browser autoplay rules.
- Custom library data is stored locally in the current browser on the current device. Back it up before clearing browser data or switching devices.
- The app supports International Morse code letters A–Z, digits 0–9, common punctuation, and selected operating signals.

## Project files
- `index.html` — app structure and pages
- `styles.css` — responsive visual design
- `app.js` — Morse mapping, audio/flash, practice logic, and local library
