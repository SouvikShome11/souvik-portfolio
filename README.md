# Souvik Shome — Portfolio

A single-page portfolio site for Souvik Shome (SDET / Software Test Engineer), styled as a
dark terminal / BDD-test theme — the hero runs a typewriter-animated `playwright test` result,
and each Experience entry reads like an `it()` spec block.

## Files

```
index.html    structure & content
styles.css    design system (colors, type, layout, responsive rules)
scripts.js    terminal typing animation, mobile nav, scroll reveal
```

No build step, no dependencies — just three static files. Keep them in the same folder;
`index.html` links to the other two by relative path.

## Before you publish

1. Open `index.html` and update the two placeholder contact cards near the bottom
   (`#linkedinLink`, `#githubLink`) with your real LinkedIn and GitHub URLs.
2. Double-check the phone/email in the Contact section match what you want public.

## Host it on GitHub Pages (free)

1. Create a new repository on GitHub, e.g. `souvik-portfolio`.
2. Push all three files to the repo root:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/souvik-portfolio.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
5. Save. Your site will be live in a minute or two at:
   ```
   https://<your-username>.github.io/souvik-portfolio/
   ```

## Local preview

Don't just double-click `index.html` — open it through a local server so the relative
`styles.css` / `scripts.js` links resolve the same way they will on GitHub Pages:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customizing

- **Colors / fonts:** edit the `:root` variables at the top of `styles.css`.
- **Content:** all copy lives directly in `index.html` — experience bullets, skills, and
  domains are grouped in clearly commented sections.
- **Terminal animation:** the typed lines are defined in the `terminalLines` array near the
  top of `scripts.js`.
