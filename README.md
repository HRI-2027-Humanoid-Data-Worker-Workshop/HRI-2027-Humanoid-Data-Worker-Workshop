# HRI 2027 Workshop Website
## The Human Infrastructure of Robot Learning: Worker-Centered Perspectives on Robotic Data Work

Static site (HTML, CSS, and JS, with no build step) for GitHub Pages.

## Files
- `index.html`: main page content. Search for `TODO` to find what still needs confirming.
- `workers.html`: separate page for data workers ("Are you a data worker?"), linked from the menu and the hero.
- `styles.css`: design (Apple-style system colors and type).
- `script.js`: **edit `SITE_LINKS` at the top** to add the submission portal, the worker form, and the contact email.
- `images/people/`: organizer and panelist photos (see the README in that folder).

## Publish on GitHub Pages
1. Create a free GitHub **Organization** (github.com → + → New organization → Free), e.g. `hri-datawork`.
2. In the organization, create a public repo named exactly `hri-datawork.github.io`.
3. Upload these files to the repo root (Add file → Upload files), or use git:
   ```
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/hri-datawork/hri-datawork.github.io.git
   git push -u origin main
   ```
4. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main` / root.
5. After about 1 minute, the site is live at https://hri-datawork.github.io
6. Invite co-organizers: Organization → People → Invite member.

## Preview locally
Double-click `index.html`. You can also run `python -m http.server` in this folder and open http://localhost:8000.

## Do NOT store submissions in this repo
GitHub Pages is public and static. Collect papers through OpenReview, EasyChair, or Microsoft CMT, and collect worker interest through a university Google, Microsoft, or Qualtrics form. Then link to them from `SITE_LINKS`.
