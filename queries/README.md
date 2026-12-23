# Wipflo · Queries prototype

Static, interactive prototype of the Wipflo Queries module (Taazaa Design for WIPFLI).

- Open `index.html` for the list of screens.
- Each file in `screens/` opens the prototype in a preset state; every screen is fully clickable.
- No build step: plain HTML, CSS and JS. Fonts load from Google Fonts.

## Structure

- `index.html`: screen directory
- `screens/`: one small HTML page per screen (state set in `window.CFG`)
- `js/runtime.js`: rendering runtime (Preact)
- `js/template-NN.js`: the UI template, split into small parts
- `js/logic.js`: prototype behaviour and sample data
- `js/boot.js`: joins the template and starts the app
- `css/`: styles, split into small files
- `assets/`: logos

Serve from GitHub Pages (root of the branch). `.nojekyll` is included.
