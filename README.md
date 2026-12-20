# Mauricio Ramirez — Portfolio

Personal portfolio for my work as a back-end software engineer, built with HTML, CSS, and vanilla JavaScript.

**Live site:** [mf-rl.github.io](https://mf-rl.github.io/)

## Projects

Project cards are listed in `projects.json`. Add or remove repositories there. The scheduled GitHub Actions workflow refreshes each repository's description, primary language, and star count daily at 06:17 UTC; it can also be run manually from the Actions tab. Names, categories, tags, pin status, and icons remain manually maintained.

## Run locally

From the repository root, start a local server:

```bash
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). A server is required because the page fetches `projects.json`.

## Key files

- `index.html` — portfolio content
- `assets/css/style.css` — styling
- `assets/js/main.js` — interactions and project rendering
- `projects.json` — featured repositories
- `scripts/sync_projects.py` — GitHub repository metadata sync
- `.github/workflows/sync-projects.yml` — daily and manual sync workflow
