# Quantum AI for Healthcare — IEEE CBMS 2027

Version 15 · Responsive, static single-page website for the IEEE CBMS 2027 Special Track.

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

The Program Committee now lists the 11 proposed members from the source proposal,
excluding Jiook Cha as requested. Francesco Mauro and Chi-Sheng Chen remain
marked with an asterisk because their original proposal entries were TBC.
Update their status before publication if confirmation is received.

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

## Organizing team

All three organizers are displayed as **Special Track Chair**, in the order
Paolo Soda, Samuel Yen-Chi Chen, Francesco Di Feola.

## Organizers' images

Photos are optional; initials appear as fallback if a portrait cannot load.
Paolo and Samuel currently have provisional **external** portrait URLs in
`index.html`, while Francesco's image points to a local file that has not
been included. Before a public launch, use licensed/authorized local photos
and update their `src` attributes, or use initials only.

## Before publication

- Confirm event/track acceptance, dates, submission limits and official CFP URLs.
- Confirm organizer affiliations and roles; verify the two provisional Program Committee members before publication.
- Confirm that profile photographs and conference branding can be used.
- Add the official track submission URL when announced.

The hero image is a conceptual illustration, not a scientific simulation or a
visualization of measured biomedical data.

### Content alignment in v10 (from v9)

The scientific content of the website has been aligned to the accepted proposal
`special_track_quantum_AI_CBMS_2027_proposal(2).pdf` shared by the organizers.

- **Hero subtitle:** now explicitly includes quantum, hybrid quantum-classical,
  and quantum-resilient approaches and concrete research areas (proposal p. 1).
- **Scope & Objectives:** reinstates high-dimensional and limited-sample data,
  temporal and multimodal integration, secure data sharing, post-quantum
  cryptography, sample efficiency, quantum utility, external validation,
  distribution shifts, and data leakage prevention (proposal p. 1).
- **Topics:** all 14 proposal topics are represented, retaining the website's
  four editorial groupings for readability (proposal p. 1).
- **Call for Papers:** closer to the wording and breadth of the official
  proposal rather than a broad generic invitation (proposal p. 1).
- **People:** organizing affiliations reflect proposal p. 2. Version 11 lists
  11 proposed Program Committee members, except Jiook Cha, with two members
  marked as pending confirmation (Francesco Mauro and Chi-Sheng Chen).

The important dates, page limits, external links and submission instructions
are retained from the **previous website** and **do not appear in the supplied
proposal**. Confirm them against official CBMS 2027 instructions before
publication. The site design, hero illustration, and section order are unchanged.

### Program Committee update in v11

Replaces the previous placeholder with the proposed Program Committee from the
source proposal on page 2, excluding Jiook Cha. Affiliation wording is retained.
Francesco Mauro and Chi-Sheng Chen are explicitly flagged as pending confirmation;
other listed names have no TBC marker in the supplied source, which does not
independently establish their acceptance. The responsive list spans two columns
on desktop and one on mobile.


### Desktop typography update in v12

Text-only legibility refinement for viewports 801px and wider: increases paragraph
sizes, topic descriptions, submission information, committee affiliations,
organizer details, and selected navigation/footer labels. Heading sizes and the
scientific content, section order, and hero artwork remain unchanged. Mobile
styles (800px and below) inherit the existing v11 appearance.


### Author-facing submission information in v13

The Call for Papers now includes descriptions of regular, short, and poster papers;
originality and peer-review conditions; research ethics, informed consent, and
clinical data protection; proceedings and in-person presentation expectations;
and an explicit link to the official CBMS 2027 Call for Papers. These items were
verified against the live official CFP at:
https://2027.cbms-conference.org/call-for-papers (30 November 2026).

The source proposal supports a tentative 1–2 sessions at around 4–5 papers each.
A short statement communicates this as provisional, not as a guaranteed program.
A readable organizer contact address replaces the generic footer "Contact" link.

No changes were made to the hero, topic scope, people/committee roster, or site order.
Photographs remain provisional (or absent) until the organizers provide usable assets.
The official submission portal URL remains deliberately unset until it is announced.

### Organizer order update in v15

Organizer cards are ordered Paolo Soda, Samuel Yen-Chi Chen, Francesco Di Feola.
Each role remains Special Track Chair. No other website files changed.
