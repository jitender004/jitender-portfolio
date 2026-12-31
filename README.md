# Jitender Portfolio

A responsive dark-themed developer portfolio built with React and Vite, deployed using GitHub Actions to GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. Edit `src/data/portfolioData.js` with your correct email, phone, GitHub and LinkedIn URLs.
2. Confirm job titles, dates and project descriptions.
3. Replace `public/profile.jpg` if you later add a profile image (the current design uses a code illustration).
4. Add your resume as `public/resume.pdf`.
5. Update GitHub repository links in the project data.

## Deploy with GitHub Actions

1. Create a GitHub repository and push this project to the `main` branch.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Push to `main`. The workflow in `.github/workflows/deploy.yml` installs dependencies, builds, and deploys the site.
5. Your site will be available at `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/`. For a user site repository named `YOUR_USERNAME.github.io`, it will be available at `https://YOUR_USERNAME.github.io/`.

The workflow sets Vite's base path automatically for both project sites and user sites.
