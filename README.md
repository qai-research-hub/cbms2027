# IEEE CBMS 2027 — Quantum AI for Healthcare · Version 24

A static website for the IEEE CBMS 2027 Special Track, based on the submitted scientific proposal.

## Version 24 changes
- Added Jiook Cha (Seoul National University, Korea) to the Program Committee.
- Removed pending-confirmation asterisks and the accompanying footnote; names are now displayed without markers.
- Program Committee now contains 12 members.

## Version 23 changes
- Shortened the introductory Call for Papers from three descriptive paragraphs to one invitation to submit.
- Scope & Objectives explains scientific goals, Topics of Interest defines the subject areas, and Submission specifies requirements.
- Retained all 14 topics, all committee members, page-limit information, imagery and responsive layout.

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
- All Program Committee names are listed without confirmation markers, as requested for the website.
- Direct submission links should be updated when the conference portal becomes available.


## Version 22 (typography and photo presentation)

- Updated typography to an Arial/Helvetica academic conference style, with more restrained heading weights, improved contrast, and clearer paragraph rhythm.
- Removed the Topics introductory sentence, separate research-ethics sentence, footer email, and independent-site disclaimer as requested.
- Francesco's photograph now aligns with the upper edge of its portrait panel to remove the blank strip.
- Samuel's externally hosted dark-background portrait receives a local SVG silhouette mask, improving its appearance on the white organizer card. Because only a remote portrait with a dark background is available, a perfectly clean hair-level cutout cannot be guaranteed; a source portrait on white or transparent background is recommended for the definitive website.
- Scientific content, committee members, deadlines and CBMS 2027 submission categories are otherwise unchanged.


## Version 25 update

Updated peer-review coordination wording in the Submission section. All other website content and assets unchanged.
