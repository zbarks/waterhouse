# The Waterhouse Estate — House of Clarkson

First-draft marketing site for the Waterhouse Estate. Static build (vanilla HTML / CSS / JS), no build step. Hero is a scroll-scrubbed frame sequence of the Water House rising from its grounds; below it, the estate statement, a featured section on the Water House, and the full register of properties.

## Deploy (GitHub → Vercel)

1. Create a new GitHub repo and push these files (keep the folder structure).
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: **Other**. Build command: _none_. Output directory: `.` (root).
4. Deploy. That's it — it's a static site.

Locally: run any static server from this folder, e.g. `npx serve` or `python3 -m http.server`, then open the shown URL. (Opening `index.html` directly via `file://` works too, but a server is closer to production.)

## Structure

```
index.html
assets/
  css/styles.css
  js/hero.js        ← scroll-scrub engine
  js/main.js        ← nav, reveals, property register
  hero/             ← 152 desktop frames (1152px)
  hero-sm/          ← 152 mobile frames (720px, lighter)
  hero-poster.jpg   ← settled-house still (fallback)
  logos/            ← property crests + HOC wordmarks (black/white)
  img/              ← Water House photography (wh-01…08)
  favicon.*         ← generated from the Water House crest
```

## Notes for review

- **Fonts.** Brand fonts (Didot, Avenir, High Spirited) are commercial. This draft uses the closest web equivalents — **Playfair Display** for Didot and **Montserrat** for Avenir — loaded from Google Fonts. Swap in the licensed webfonts when ready by replacing the `<link>` in `index.html` and the `--display` / `--body` vars in `styles.css`.
- **Colours & type** come straight from the HOC brand guide (black / white / #9fa1a7, plus the property colours). The Water House mint (#93ccad) is the estate accent.
- **Property crests** were auto-lifted from `HOC - Property logos.pdf` and matched to names by brand colour — worth a quick eyeball that each crest sits under the right name in the register.
- **Hero video.** To swap the clip, re-export frames named `frame_0001.jpg…` into `assets/hero/` (and lighter versions into `assets/hero-sm/`), keep the same count, and update `FRAME_COUNT` in `hero.js`. Frames play forward on scroll-down (house builds up); reverse the export order if you ever want it to play the other way.
- **Photography** in the featured section is a placeholder selection from the shoot — curate the final picks.
- **The Glasshouse** isn't included yet (no crest in the logo pack) — easy to add once there's a logo.

Site by Barker Digital · zach@barkerdigital.co.uk
