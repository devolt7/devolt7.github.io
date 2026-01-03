GitHub Pages setup — quick steps

1) Ensure your repository's default branch is `main` (or edit `.github/workflows/deploy-pages.yml` to match your branch).

2) This project is configured to build into the `docs` folder (`vite.config.ts` sets `outDir: 'docs'`). The workflow `deploy-pages.yml` will run on every push to `main`, build the site, and deploy to GitHub Pages.

3) Commit and push the new workflow to GitHub:

```bash
git add .github/workflows/deploy-pages.yml GITHUB_PAGES_SETUP.md
git commit -m "chore: add GitHub Pages deploy workflow"
git push origin main
```

4) After the workflow completes (check Actions tab), your site will be available at:

- For a project site: `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`
- For a user/org site (if repository name is `<username>.github.io`): `https://<GITHUB_USERNAME>.github.io/`

5) If you want the URLs/paths to be absolute (recommended for assets), set `base` in `vite.config.ts` to `'/REPO_NAME/'` (replace `REPO_NAME`), then push the change.

If you want, tell me your GitHub username and repo name and I can update `vite.config.ts` or `package.json` `homepage` automatically.
