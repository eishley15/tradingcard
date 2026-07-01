# Kyle Payawal — Trading Card

Interactive flip trading card. Swipe, drag, tap, or click to flip between front and back. Built with plain HTML/CSS/JS, no build step, deploys straight to Vercel as a static site.

## Add your photos

Drop these two files into the `assets/` folder (same filenames, any image format works as long as you keep the `.jpg` extension or update the `src` in `index.html`):

- `assets/front.jpg` — your full front-of-card photo with the stacked name text already edited in (matches the reference image you shared). Until this file exists, a placeholder "KP" card shows instead.
- `assets/profile.jpg` — small circular profile photo for the back of the card. Until this file exists, a "KP" initial avatar shows instead.

Recommended front photo ratio: 2.5:3.5 (portrait, standard trading card ratio) so it fills the card without odd cropping.

## Edit the bio / stats

Everything else (bio text, stats, services, links, contact) lives directly in `index.html` — search for the `<!-- BACK FACE -->` section. Swap the lorem ipsum bio paragraphs for your real copy whenever you're ready.

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
npx serve .
```

## Deploy to Vercel

From inside this folder:

```bash
npx vercel
```

Follow the prompts (no framework preset needed, it's a static site). Once deployed, grab the production URL (or set up `payawalkyle.vercel.app` as the project name) and that's the link you write to your NFC sticker.

To push updates later:

```bash
npx vercel --prod
```
