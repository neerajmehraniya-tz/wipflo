# Wipflo — Queries prototype

Interactive prototype of the Queries module for Wipflo (static HTML/CSS/JS, no build step needed).

## Host on GitHub Pages
1. Create a new repository and upload everything in this folder (keep the folder structure).
2. In the repo go to **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Open `https://<your-user>.github.io/<repo>/` — `index.html` lists all 11 starting screens.

## Files
- `index.html` — list of screens
- `01-…html` to `11-…html` — the prototype opened at each starting state
- `app.js` — prototype logic (bundled with Preact, MIT licence)
- `styles.css` — styles
- `assets/wipflo-logo.svg` — logo

Fonts load from Google Fonts (Montserrat). All data is sample data; exports only show a toast.
