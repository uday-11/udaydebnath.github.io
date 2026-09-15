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
- **Projects** — each project is one `<article class="project-card">` block in the Projects section of `index.html`. Copy a block to add a new one; change the icon (`<use href="#icon-...">`), status badge (`status-published` or `status-progress`), title, description, tags, and optional "View paper" link.
- **Publications** — edit the `publications` array at the top of `script.js`. Each entry needs `type` (`"journal"` or `"conference"`), `title`, `authors`, `venue`, and `doi` (leave `doi: ""` if none). The list re-renders automatically, including numbering and the copy-citation button.
- **CV** — replace `assets/CV-Uday-Debnath.pdf` with your real CV, keeping the exact filename, so the Download CV button in the CV section serves it. A placeholder PDF is included so the button doesn't 404 until you swap it.
- **Photo** — the photo is embedded directly in `index.html` as base64 (inside the `<img id="profilePhoto" src="data:image/jpeg;base64,...">` tag) so it always displays regardless of hosting. To replace it: put a new photo at `assets/your-photo.jpg`, then run:
  ```
  python3 -c "
  import base64
  print(base64.b64encode(open('assets/your-photo.jpg','rb').read()).decode())
  " > new_photo_base64.txt
  ```
  and paste the output in place of the existing base64 string after `data:image/jpeg;base64,`. Keep photos under ~200KB (resize to ~900px on the long edge) for fast loading, and make sure EXIF rotation is applied before encoding (e.g. `PIL.ImageOps.exif_transpose`) or phone photos may appear sideways.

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
