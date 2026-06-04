# Frontend Prototype

This project is frontend-only and deploys as a static site from `public/`.

## Local preview

Open `public/index.html` directly, or run a local static server:

```powershell
cd public
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy options

### Vercel

- Connect your repo.
- Framework preset: `Other`.
- Build command: *(leave empty)*.
- Output directory: `public`.
- `vercel.json` is included with rewrites to serve files from `public/`.

### GitHub Pages

- Push this repo to GitHub.
- In GitHub: `Settings` -> `Pages` -> Source: `GitHub Actions`.
- The workflow at `.github/workflows/deploy-pages.yml` will deploy on pushes to `main`.
