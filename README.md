# Stillwater

Stillwater is a meditation timer and illustrated practice journal from the Texas A&M Zen Buddhist Student Association. Founded in 2025, our club helps students navigate the pressures of student life through Zen Buddhist teachings and meditation. [Open Stillwater](https://luciachen0319.github.io/aggie-stillwater/) · [About the association](https://luciachen0319.github.io/aggie-stillwater/#about)

## Sit and collect a card

1. Open **Practice** on a phone or computer. Drag the moon to set up to 60 minutes or choose 5, 15, 30, or 60 minutes. The first visit opens on a new moon. Later visits remember your selection.
2. Select **Begin sitting**. A ten-second settling guide runs before the full sitting time. Choose **Start now** to skip the guide. The ending bowl plays automatically. Use device or tab mute for a silent sit.
3. Complete the timer to draw a portrait card and a Buddhist reading. Swipe up or choose **Read reflection** for a practice prompt and a link to the original text. Each completed sit earns a card, including additional sits on the same day.
4. Reopen a card from **My cards**. **Save wallpaper** exports the artwork. **Share card** and **Save PNG** include the reading, its source attribution, and a QR code for the public site.

## Where the journal lives

Stillwater runs without an account. The timer, settings, and collection are saved in local storage for this site in the current browser profile. Return with the same browser on the same device to see your latest card and practice history. Other browsers and devices keep separate collections. Clearing site data removes that browser’s journal. When persistent storage is unavailable, the app keeps the current visit in memory.

## Run locally

From the repository root, serve the static files with Python 3. There are no packages to install or build steps to run.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/) in your browser. The local journal is separate from the one on GitHub Pages. To check a complete draw and export, drag or use the slider arrow keys to select one minute, choose **Start now**, then open the reflection and save the PNG.

## Find the source

| File | What it controls |
| --- | --- |
| [index.html](index.html) and [style.css](style.css) | Practice, My cards, About, and the responsive layouts. |
| [app.js](app.js) | Timer, journal storage, card draws, card seeds, and navigation. |
| [coast.js](coast.js) | Browser-rendered landscapes, palettes, textures, and animated surf. Browse the variants in the [art review](https://luciachen0319.github.io/aggie-stillwater/art-review.html). |
| [verses.js](verses.js) | English excerpts, source credits, and practice reflections. Keep existing reading identifiers stable so saved cards reopen with their original text. |
| [share.js](share.js) and [qr.js](qr.js) | Wallpaper and share-card exports, including the QR code. The public destination is set by `hostedURL` in [app.js](app.js). |

The collection includes readings from the *Dhammapada*, *Platform Sutra*, *Diamond Sutra*, Dōgen’s *Fukanzazengi*, and Shitou Xiqian’s *Sandōkai*. Each card distinguishes the translated passage from the practice reflection written for Stillwater.

## Publish on GitHub Pages

This site is served from the root of the `main` branch. Preview your changes locally, then push them to `main`. For a newly configured copy, select **Settings → Pages → Deploy from a branch**, then **main** and **/ (root)**. If the public URL changes, update the share-card destination and links in this README. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

After deployment, open the public site and scan the QR code on an exported card to confirm it opens the intended site.
