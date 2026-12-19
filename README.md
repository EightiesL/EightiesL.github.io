# EightiesL.github.io

Personal site of **EightiesL** — AI-native product builder and creator of
[Discord Automator](https://github.com/EightiesL/discord-automation).

Built with React 19, TypeScript, and Vite, with spring-physics motion from the
`motion` library. Deployed to GitHub Pages as a user site at the domain root.

## Local development

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Avatar

Drop your profile picture at `public/pfp.jpg` (square, 352×352 px or larger).
It shows in the hero at 176×176 CSS pixels (2× for retina) and is rendered in
grayscale to keep the strict black-and-white theme. Until the file exists, the
hero shows an "8L" monogram fallback.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes `dist/` to GitHub Pages (repository settings → Pages →
source: **GitHub Actions**). Live site: https://eightiesl.github.io/