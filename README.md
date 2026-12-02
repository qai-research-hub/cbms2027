# IEEE CBMS 2027 — Quantum AI for Healthcare · Version 21

A static website for the IEEE CBMS 2027 Special Track, based on the submitted scientific proposal.

## Version 21 changes
- Removed the Profile links under all three Special Track Chairs.
- Adjusted card spacing and height accordingly, preserving full, uncropped portraits.

## Version 20 changes
- Show the complete organizer photos without cropping (`object-fit: contain`).
- Use square image areas on desktop and full-width photo-first cards on mobile.
- Keep all other scientific and submission content unchanged.

## Version 19 changes
- Reworked the **Submission** section into concise prose and a list, following the requested editorial style.
- Kept the paper categories and page limits currently confirmed by the official CBMS **2027** Call for Papers: Regular (6), Short (4), Poster (2).
- Deliberately did **not** copy the 2026-only rules allowing paid extensions to eight pages or the short-paper three-page minimum, which are not confirmed for 2027.
- Did **not** promise to eliminate the poster session, because CBMS 2027 currently lists poster contributions. Any track-specific presentation policy must first be confirmed with the conference organizers.
- Added user-supplied portraits **Paolo Soda** and **Francesco Di Feola** as local WebP files. Samuel Yen-Chi Chen continues to use the existing image-with-initials-fallback mechanism until an approved portrait is provided.

## Files
- `index.html` — complete page and content.
- `assets/css/style.css` — responsive styles.
- `assets/js/main.js` — mobile menu and portrait-loading fallback.
- `assets/img/` — hero illustration, chair photos and site graphics.

## Preview
Open `index.html` in a browser, or run `python3 -m http.server 8000` in the folder and browse to `http://localhost:8000`.

## GitHub Pages
Upload the *contents* of this directory to the repository root, including `index.html`, `assets/`, and `.nojekyll`. Private repositories remain private during local or Codespaces preview.

## Editorial notes
- The 2027 conference rules take precedence over previous years' track websites.
- Francesco Mauro and Chi-Sheng Chen remain marked as confirmation pending according to the submitted proposal.
- Direct submission links should be updated when the conference portal becomes available.
