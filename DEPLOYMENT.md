# Deployment Guide

## Prerequisites
- Vercel account
- GitHub repository

## Steps to Deploy

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Token Discovery App"
git branch -M main
git remote add origin https://github.com/SlicePoh/eterna-task.git
git push -u origin main
```

### 2. Deploy to Vercel

#### Option A: Using Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

#### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js
5. Click "Deploy"

### 3. Environment Configuration

No environment variables are required for this project as it uses mock data.

### 4. Performance Optimization

The build is already optimized with:
- React Compiler enabled
- Image optimization configured
- Code splitting
- Tree shaking
- Minification

## Post-Deployment Checklist

- [ ] Test all features on production
- [ ] Run Lighthouse tests
- [ ] Create demo video
- [ ] Take screenshots for README
- [ ] Update README with live URLs

## Lighthouse Testing

Run Lighthouse tests after deployment:

1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Test both Mobile and Desktop
4. Take screenshots of scores

Target scores: ≥90 for all metrics

## Demo Video Creation

Record a 1-2 minute video showing:
1. All three token categories
2. Real-time price updates
3. Interactive features (tooltips, modals, popovers)
4. Sorting functionality
5. Filtering by category
6. Responsive design (resize browser)
7. Loading states
8. Error handling

Upload to YouTube and add link to README.

## Screenshots Needed

Capture screenshots at these breakpoints:
- 320px (mobile)
- 375px (mobile)
- 768px (tablet)
- 1024px (desktop)
- 1920px (large desktop)

Save in `screenshots/` folder:
- desktop-all-tokens.png
- desktop-new-pairs.png
- desktop-final-stretch.png
- desktop-migrated.png
- tablet-view.png
- mobile-view.png
- modal-example.png
- tooltip-example.png
