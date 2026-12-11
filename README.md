# Personal Portfolio — React + Vite

A responsive, dark portfolio website built with React, Vite and Lucide icons.

## 1. Requirements
- Node.js (LTS)
- Git
- A GitHub account

## 2. Run locally
Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Personalize before publishing
Open `src/data/portfolioData.js` and update:
- `profile.email` (`YOUR_EMAIL@example.com`)
- `profile.linkedin` and `profile.github` URLs
- Project descriptions, status labels, research tracks, and verified credentials

## 4. Configure GitHub Pages
1. Create a GitHub repository, for example `my-portfolio`.
2. `vite.config.js` is already configured with `base: './'` so assets resolve cleanly on GitHub Pages repository subpaths as well as root domains (or set `base: '/my-portfolio/'` explicitly if preferred).
4. Push the project to GitHub.
5. In GitHub, open **Settings → Pages**.
6. Under **Build and deployment**, choose **GitHub Actions**.
7. Create `.github/workflows/deploy.yml` using the workflow below.
8. Wait for the Actions workflow to finish. Your site will be published at:
   `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

### GitHub Actions workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy React site to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Configure Pages
        uses: actions/configure-pages@v5
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

## 5. Important
The contact links are placeholders until you replace them. Do not publish private phone numbers or home addresses. Only include projects, credentials and achievements that you can accurately substantiate.
"# Rishinadh-portfolio" 
