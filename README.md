# Quantum AI for Healthcare — IEEE CBMS 2027

Static, responsive website for the CBMS 2027 Special Track. It uses only HTML, CSS and a few lines of JavaScript.

## Preview

Open `index.html` in a browser. Internet access is needed only for the two provisional external portrait URLs. If a photo is unavailable, the site shows a neutral initials placeholder automatically.

## Upload to GitHub

Upload the **contents** of this folder (not an extra nested folder) to the `quantum-ai-events/cbms2027` repository. When the content is approved and the repository is switched to Public, enable **Settings → Pages → Deploy from a branch → main → / (root)**.

Expected public URL: `https://quantum-ai-events.github.io/cbms2027/`.

**To replace an existing website:** use GitHub's web upload to replace the three existing files (`index.html`, `assets/css/style.css`, `assets/js/main.js`) and add new image files; alternatively use GitHub Desktop or Git CLI, which is easier for a full-directory update. If GitHub's web UI reports a conflict, upload the files one by one using their respective paths.

## Organizers' photographs

The layout supports a photograph for each organizer. Images are best hosted **locally** in this repository instead of being hotlinked from third-party websites.

- Add your authorized portrait at `assets/img/paolo-soda.jpg` and change the `src` of Paolo's `<img>` in `index.html` to that local path.
- Add Samuel's authorized portrait at `assets/img/samuel-chen.jpg` and change its `src` to the local path.
- Add Francesco's authorized portrait at `assets/img/francesco-di-feola.jpg` (already the referenced path in `index.html`).

For the PRIVATE DESIGN DRAFT only, Paolo and Samuel temporarily use public professional portrait URLs, respectively from the IEEE ICHI 2025 committees page and Samuel's public profile photo. **Before making the repository public, replace these with images approved for reuse, or remove the remote `src` values to show initials.** Do not assume that an image being publicly accessible makes republication permissible.

All portraits display as crop-to-fill. Portraits are optional; initials are shown as fallback.

## Pre-publication checks

- Confirm the Special Track acceptance/status.
- Confirm all organizer titles and industry affiliation, especially Samuel's preferred public affiliation.
- Confirm Francesco's role as Scientific Coordination under CBMS organizer eligibility rules.
- Confirm any new Program Committee members before adding names.
- Reconfirm conference dates, paper lengths, and link to the official submission system before public launch.
- Replace provisional headshot URLs with approved, locally hosted photos.
- Confirm permission to use any official IEEE/CBMS logos before adding them.


## Hero visual (v3)

The dark navy hero uses `assets/img/quantum-medical-hero.webp`, a custom-created conceptual illustration. To replace it, update this file and keep the same name. The graphic is illustrative, not a clinical image.


## Version 6 — Correct, editable quantum AI hero

The SVG hero asset is `assets/img/quantum-ai-scientific-hero.svg`; it is scalable, editable, and contains no generated mathematical notation or clinical imagery. The circuit is a representative three-qubit variational quantum circuit with `Rx(x_i)` data encoding, controlled-NOT entangling gates, `Ry(theta_i)` trainable rotations, and Z-basis readout. The Bloch diagram represents a normalized pure single qubit with polar theta and azimuth phi; its standard state is `|psi> = cos(theta/2)|0> + exp(i phi) sin(theta/2)|1>`. The complex amplitude is separately plotted as `alpha = r exp(i phi)` with `r >= 0`; **alpha is not identified with the entire qubit state**.

To update a v4 repository, replace `index.html` and `assets/css/style.css`, and add `assets/img/quantum-ai-scientific-hero.svg`. The old `quantum-complex-amplitudes.webp` can be deleted.

## Version 7 visual update

The hero uses `assets/img/quantum-ai-wave-surface.webp` as a purely illustrative quantum-learning visual (not a simulation output), with a circuit motif, interference-like surfaces and phase trajectories. The content remains editable in `index.html`. The image was intentionally created without mathematical labels to avoid implying a specific quantum state or measured result.

## Version 8 — Wave + Bloch sphere visual

The hero uses `assets/img/quantum-ai-wave-sphere.webp`, incorporating a translucent Bloch sphere with axes and state vector in the upper-right area of the version 7 wave/circuit illustration. The sphere is an artistic representation of a qubit rather than measured data. Use the new image and updated index.html when replacing version 7.
