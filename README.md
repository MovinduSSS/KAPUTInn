# ට්‍රැක් පැනපු උන් 🤪

A static friends website built with HTML, CSS and vanilla JavaScript.

## Included sections
- Home
- Friends / character profiles with each person's description
- Meme Factory
- Pissu Parliament voting

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser.
3. For best results, run a local server from this folder:
   - Windows: `py -m http.server 8000`
   - Then open `http://localhost:8000`

## Publish free with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `assets/` if present.
3. In repository Settings → Pages, choose deploy from branch, select `main` and `/root`.
4. GitHub will provide a public website URL.

## Important limitations
This site has no backend, database, authentication, or cloud storage.
- Anyone with the link can open the site.
- Friend descriptions and the built-in meme tools are part of the static files.
- Pissu Parliament votes are saved only in the current browser using LocalStorage; they do not sync to other friends' devices.
- LocalStorage is device/browser-specific and can be cleared by the browser.

No Firebase, no backend, no login, no authentication.
