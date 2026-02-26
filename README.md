# Axcel Portfolio

A fast, single-page developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Overview

This project is intentionally lean:
- Minimal dependency surface
- Clean section-based composition
- Smooth motion and responsive layout
- Easy content edits without touching build tooling

The page is composed from reusable portfolio sections:
- `Navbar`
- `Hero`
- `TechStack`
- `Projects`
- `About`
- `Contact`
- `Footer`

## Tech Stack

- React 18
- Vite 6
- React Router DOM 6
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Quality Commands

### Lint

```bash
npm run lint
```

### Auto-fix lint issues

```bash
npm run lint:fix
```

### Type-check (JS project with `checkJs`)

```bash
npm run typecheck
```

## Project Structure

```text
.
├── App.jsx
├── main.jsx
├── pages.config.js
├── index.css
├── src/
│   ├── pages/
│   │   └── Home.jsx
│   └── portfolio/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── TechStack.jsx
│       ├── Projects.jsx
│       ├── ProjectCard.jsx
│       ├── About.jsx
│       ├── Contact.jsx
│       └── Footer.jsx
└── ...
```

## Routing

Routing is driven by `pages.config.js`.
- `mainPage` defines the landing page
- `Pages` maps route names to page components

Current setup serves `Home` as the main page.

## Customization Guide

### Update portfolio content

Edit section files in:
- `src/portfolio/Hero.jsx`
- `src/portfolio/TechStack.jsx`
- `src/portfolio/Projects.jsx`
- `src/portfolio/About.jsx`
- `src/portfolio/Contact.jsx`

### Add a new page

1. Create a component in `src/pages/`
2. Import and register it in `pages.config.js`
3. Optionally set it as `mainPage`

### Update global styling

Edit:
- `index.css` for Tailwind layers, tokens, and base styles
- `tailwind.config.js` for theme extensions

## Deployment

The app is static and can be deployed to any static host:
- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages (with proper base path config if needed)

Build output is generated in `dist/`.

## Troubleshooting

### `vite: command not found`

Run:

```bash
npm install
```

### Styles not updating

Restart dev server after changing Tailwind config:

```bash
npm run dev
```

### Route refresh gives 404 in production

Configure your host to rewrite all paths to `index.html`.

## License

Private project. Add a license if you plan to open-source it.
