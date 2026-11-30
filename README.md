# Quantum AI for Healthcare — IEEE CBMS 2027

Version 9 · Responsive, static single-page website for the IEEE CBMS 2027 Special Track.

## Structure

The site presents content in the following order:

1. Hero (Quantum AI for Healthcare)
2. Important Dates
3. Scope & Objectives
4. Topics of Interest
5. Call for Papers
6. Organizing Team
7. Program Committee (within the Organizing Team section)
8. Footer

The program committee currently uses a short **to be announced** placeholder. Once
members are confirmed, their names can be added under `#committee` in `index.html`.

## Files

- `index.html` — page markup and content
- `assets/css/style.css` — appearance, desktop and mobile layout
- `assets/js/main.js` — mobile menu and optional portrait loading
- `assets/img/quantum-ai-wave-sphere.webp` — hero illustration (wave surface, circuit, Bloch sphere)
- `assets/img/favicon.svg` and `assets/img/social-preview.svg` — site icons/preview
- `.nojekyll` — disables Jekyll processing on GitHub Pages

No third-party libraries, installation, build step, or JavaScript framework are required.

## View privately

Open `index.html` in a browser, or run `python3 -m http.server 8000`
in the site folder and open `http://localhost:8000`.

You can also use GitHub Codespaces with a **private** forwarded port if it is
allowed by the organization. The repository can remain private during development.

## Update the GitHub repository

Upload the **contents** of this directory to the root of the repository, not
a nested directory and not the ZIP itself. A desktop Git client is convenient
for replacing the entire website. Check that `index.html` and `assets/` are
at the repository root, then commit and push.

GitHub Pages availability and the visibility of a published website depend
on the account plan and Pages settings; a private repository alone does not
imply a private published site.

## Organizers' images

Photos are optional; initials appear as fallback if a portrait cannot load.
Paolo and Samuel currently have provisional **external** portrait URLs in
`index.html`, while Francesco's image points to a local file that has not
been included. Before a public launch, use licensed/authorized local photos
and update their `src` attributes, or use initials only.

## Before publication

- Confirm event/track acceptance, dates, submission limits and official CFP URLs.
- Confirm organizer affiliations, roles and the final Program Committee.
- Confirm that profile photographs and conference branding can be used.
- Add the official track submission URL when announced.

The hero image is a conceptual illustration, not a scientific simulation or a
visualization of measured biomedical data.

### Changes in v9 (from v8)

Reordered sections to put scientific content before the organizers; moved
Program Committee directly below organizer cards within the same People area;
slightly shortened portrait placeholders; updated navigation ordering.
The hero graphic, wording, scientific topics, submission information, and
dates are unchanged from v8.
