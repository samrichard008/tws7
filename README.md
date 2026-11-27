# The Way of Salvation — இரட்சிப்பின் வழி • ගැලවීමේ මාර්ගය

Interactive 10-point trilingual discipleship and evangelism web application (English, Tamil, and Sinhala) with synchronized Tamil voice narration, interactive theological diagrams, visual study progress tracking, scripture index, and church/online prayer support.

## Publish Live Link on GitHub Pages (Free)

This repository is pre-configured with relative Vite asset paths (`base: './'`) and an automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`).

1. **Create a new public repository on GitHub** (for example: `the-way-of-salvation`).
2. **Upload or push all project files** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: The Way of Salvation web app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait ~1–2 minutes for the **Deploy to GitHub Pages** workflow under the **Actions** tab to finish.
5. Your live shareable link will be ready at:
   `https://<your-username>.github.io/<your-repo-name>/`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
