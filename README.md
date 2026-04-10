# SparkleWash — Multi-Page Car Wash Website

A professional, multi-page car wash website built with React + React Router.

## Pages
- **Home** — Hero, features, services preview, testimonials, CTA
- **Services** — All 8 services with filter by category
- **Pricing** — 3 plans with monthly/yearly toggle + add-ons + FAQ
- **Book Appointment** — 4-step realistic booking form with confirmation
- **About** — Story, mission, team, timeline
- **Gallery** — Filterable photo gallery with lightbox
- **Contact** — Contact form + info + FAQ

## Deploy to Vercel

### Step 1 — Install & Test Locally
```bash
npm install
npm start
```

### Step 2 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sparklewash.git
git push -u origin main
```

### Step 3 — Deploy on Vercel
1. Go to vercel.com → Sign in with GitHub
2. Click "Add New Project" → Import your repo
3. Click "Deploy" (no config needed)
4. Live at yourname.vercel.app 🎉

## Customize
| What | File |
|---|---|
| Business name | `Navbar.js`, `Footer.js` |
| Phone / Email / Address | `Contact.js`, `Footer.js` |
| Services & prices | `Services.js`, `Pricing.js` |
| Team members | `About.js` |
| Colors | `index.css` (CSS variables) |
