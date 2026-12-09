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

## Creation Story: From Learning Morse Code to Building an App with ChatGPT

### 1. The Beginning: Learning Morse Code with ChatGPT

This project was created entirely using a mobile phone through the ChatGPT mobile app.

It all started when I decided to learn Morse code using ChatGPT. I created a dedicated Learning Project where I kept all our learning conversations and provided the instructions to guide the lessons.

**The finalized structure we agree to follow**
```
Morse Code Learning Structure
Session | New Characters | Coverage
--------|----------------|---------
1       | A–C            | Letters
2       | D–F            | Letters
3       | G–I            | Letters
4       | J–L            | Letters
5       | M–O            | Letters
6       | P–R            | Letters
7       | S–U            | Letters
8       | V–X            | Letters
9       | Y–Z            | Letters
10 onward | 3 at a time  | Numbers and symbols

We'll use cumulative tests, meaning previously learned
characters will always be included in subsequent tests.

Updated Test Structure
Every session will have:
* New lesson – Introduce three new characters.
* Recognition test – Identify Morse codes and their
  corresponding characters.
* Decoding test – Decode words containing both new
  and previously learned characters.
* Encoding test – Convert given letters or words into
  Morse code.
* Communication tip – Introduce a common Morse code
  signal, abbreviation, or terminology.

With a cumulative test covering past lessons,
including word decoding.
I'll also gradually increase the difficulty of the
tests as your vocabulary grows. 📡
```

### 2. The Idea: Turning Learning into an Interactive App

As I progressed through the lessons, I started thinking about creating an application that could help me test and practice what I had learned.

Instead of relying solely on written quizzes, I wanted an interactive application where I could actually experience sending and receiving Morse code through tapping, lights, and sounds.

So, I asked ChatGPT to help me build it, with the following prompt.

**Original App Creation Prompt**
```
Could you help me create this app? To be added in @GitHub
and viewable through @GitHub Pages?
This is a Morse Code Encoding and Decoding App.
At the Encoding Page:
- A tapping section is used to short/long tap or click
  a signal: a short tap for dot (.) or a long tap for
  dash (-).
- There will be an option to translate from
  "Morse code tapping" to "Letters/numbers/symbols/
  communication signals like SOS".
- There will also be options to turn the "light on/off"
  and enable "long/short beep sounds".
At the Decoding Page:
- You could choose either an "auto random generator"
  or "custom value from you" for
  "letters/numbers/symbols/communication signals
  like SOS".
- The generated content could be presented in
  "text form", "light", "beep", or "mixed" formats
  for you to "decode by tapping".
- The result will tell you if your tapping is
  correct or wrong.
At the Information Page:
- It contains all letters, numbers, symbols, and
  Morse Code Communication Signals (with their
  definitions), like SOS, including their values
  in dot/dash, light, and beep formats.
- There will be another section where you can add
  more communication signals or words and generate
  their equivalent Morse code values.
- This information is stored locally on your device,
  with options to clear all, copy, edit, back up,
  and restore from backup.
```

### 3. Refinement: Adding More Features

After seeing the initial concept, I thought of a few additional features that would make the application more useful and enjoyable to practice with.

I provided ChatGPT with another prompt to incorporate these changes.

**Original Feature Enhancement Prompt**
```
- Random Message will also include what is in your
  custom signals & words at reference + Your Personal
  Library.
- Encoding could also input from Random or your own
  message.
- In encoding, you have a chance first to guess the
  answer by tapping or just reveal already the answer.
- Decoding will just be based on random message.
```

### 4. The Result: From Prompts to a Working Application

And now, I’m happy to have achieved the features I originally envisioned with just a few instructions!

What started as a simple way to learn Morse code gradually evolved into an interactive application that allows me to practice encoding and decoding through tapping, lights, and sounds.

The best part? The entire process—from learning Morse code to building the application—was done using only a mobile phone and the ChatGPT mobile app.

*Try the Application*

**Morse Code Encoding and Decoding App**

https://honeylouluzon.github.io/morse-code-app/

⸻

*Sometimes, a simple learning goal can lead to something much bigger. You start by asking questions, explore an idea, experiment with a few prompts, and eventually create something you can actually use.*

**Learn something. Imagine something. Build something. All from your phone. ❤️**