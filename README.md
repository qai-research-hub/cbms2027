# Quantum AI for Healthcare — IEEE CBMS 2027

Static, responsive **independent website** for the proposed Special Track at IEEE CBMS 2027.

## Preview locally

Open `index.html` in a browser, or run a local web server from the project root:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/ . No Node.js, plugins, database, or build process is required.

## Publish on GitHub Pages (browser-only method)

1. On github.com, create a **public repository**, e.g. `cbms2027-quantum-ai`.
2. Select **Add file → Upload files**. Upload the **contents of this folder**, not the ZIP and not the enclosing folder. Keep `index.html` in the repository root, alongside `assets/`, `README.md` and `.nojekyll`.
3. Make sure you include the hidden file `.nojekyll` (optional but recommended). GitHub's browser uploader may hide it when selecting folders: you can create it manually later if necessary.
4. Commit to the `main` branch.
5. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
6. Select branch **`main`**, folder **`/(root)`**, and save.
7. Your site will be available at `https://YOUR-GITHUB-USERNAME.github.io/cbms2027-quantum-ai/` (replace username and repository name). Use the URL shown in Settings → Pages as the authority.
8. Give this URL to the CBMS organizing team for linking from the conference website.

Git CLI alternative (in the root folder after creating an empty GitHub repository):

```bash
git init
git add .
git commit -m "Initial CBMS 2027 Quantum AI track site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cbms2027-quantum-ai.git
git push -u origin main
```

Then follow Settings → Pages above.

## Updating the content

- **Main texts, dates and links:** `index.html` (search for `Important dates`, `Topics of interest`, `Organizing team`, etc.).
- **Appearance and layout:** `assets/css/style.css`.
- **Mobile menu behaviour:** `assets/js/main.js`.
- **Favicon / sharing preview:** `assets/img/`.
- **Program Committee:** replace the placeholder box in the `#committee` section with **confirmed** members only.
- **Submission link:** once officially released, replace the note in the `Submission guidelines` panel with an actual button linking to the official CBMS portal. Do not create a separate submission workflow.
- **Dates:** verify before launch / periodically against https://2027.cbms-conference.org/call-for-papers .

All asset paths are relative, so the site works both on a personal GitHub Pages path and on a custom domain.

## Important editorial checks **before publishing publicly**

- [ ] Confirm that CBMS has accepted the Special Track and approved its listing/title.
- [ ] Confirm the names, roles, affiliations and permissions of the organizing team. **CBMS's current call states that PhD students should not serve as official Special Track organizers or Program Committee members.** Consequently, this draft lists Francesco Di Feola under *Scientific coordination*, not as a Special Track co-organizer. Confirm the official treatment of his role with the CBMS Chairs.
- [ ] Confirm Samuel Yen-Chi Chen's preferred current affiliation for public display and permission to use it.
- [ ] Confirm Program Committee membership before replacing the 'To be announced' placeholder. The source proposal includes names tagged TBC.
- [ ] Verify the conference's submission URL, deadlines, category lengths and ethical guidelines at the official site.
- [ ] Do not imply that IEEE or the conference explicitly endorsed any unapproved standalone website. No official IEEE/CBMS/university logos are used in this template.
- [ ] Decide whether the preliminary title should change to an accepted-track title or needs a provisional notice until acceptance.

## Source material and sources

Scope, topics and names adapted from `special_track_quantum_AI_CBMS_2027_proposal(1).pdf` supplied by the organizers. The published website uses a more concise introductory presentation and groups all 14 topic areas by theme.

Dates, event venue and paper length guidelines cross-checked on 26 Nov 2026 against:
- https://2027.cbms-conference.org/
- https://2027.cbms-conference.org/call-for-papers
- https://2027.cbms-conference.org/call-for-special-tracks

GitHub Pages official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
