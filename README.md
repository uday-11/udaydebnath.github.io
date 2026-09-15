# Uday Debnath — Research Portfolio

Personal academic portfolio site for Uday Debnath, PhD Student & Graduate Research Assistant at AVILab, Yeungnam University. Built as a static site (plain HTML/CSS/JS, no build step) for GitHub Pages.

## Structure

```
index.html      # page content
styles.css      # all styling
script.js       # publication data + filtering/search/copy interactivity
assets/         # profile photo
```

## Updating content

- **Bio / research focus / contact info** — edit directly in `index.html`.
- **Publications** — edit the `publications` array at the top of `script.js`. Each entry needs `type` (`"journal"` or `"conference"`), `title`, `authors`, `venue`, and `doi` (leave `doi: ""` if none). The list re-renders automatically, including numbering and the copy-citation button.
- **Photo** — replace `assets/uday-debnath.jpg` (keep it under ~200KB; resize to ~900px wide for fast loading).

## Running locally

No build tools needed. From this folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Deploying to GitHub Pages

See the deployment steps provided separately, or:

1. Push this folder's contents to a repo named `uday-11.github.io` (for a root-domain site) or any repo name (for a project site).
2. In the repo's Settings → Pages, set the source to the `main` branch, root folder.
3. The site will be live at `https://uday-11.github.io` (or `https://uday-11.github.io/<repo-name>` for a project site) within a minute or two.
