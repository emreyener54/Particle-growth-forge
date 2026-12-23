# yenersolutions.com

The company's site: the two apps (EarthSafe, Star Slicer), services, contact, and the legal pages
the apps link to. English at `/`, Turkish at `/tr/`.

    npm install
    npm run dev        # http://127.0.0.1:8094 (home pages only)
    npm run build      # everything, into dist/
    npm run check      # after a build: links, pictures, legal addresses
    npm run preview    # serves dist/

- `src/copy.ts`: every word on the home pages, in both languages.
- `legal/`: the legal texts, one file per document and language. `scripts/prerender.mjs` turns them into pages.
- `scripts/assets.py`: makes the pictures from the two apps' own artwork. Run it after their store pictures change.
- `scripts/import_legal.py`: copies Star Slicer's legal texts from the game's backend, which is their source.

**Never remove** `/quakesafe-privacy.html`, `/quakesafe-terms.html`, `/privacy.html` or `/terms.html`:
installed apps and the App Store open them.
