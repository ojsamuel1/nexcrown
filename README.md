# NEX CROWN — Integrated Website Frontend

**YOUR WORLD. YOUR ENTERTAINMENT.**

This is the integrated static frontend package for the existing NEX CROWN GitHub Pages project.

## Official project
- GitHub repository: `ojsamuel1/nexcrown`
- Published URL: https://ojsamuel1.github.io/nexcrown/
- Logo: `assets/images/nex-crown-logo.png`

## Pages
- `index.html` — Home
- `movies.html` — Movies
- `drama.html` — NEX Series
- `football.html` — NEX Sports
- `watch.html` — Video player preview
- `profile.html` — My NEX
- `premium.html` — Premium membership preview
- `admin.html` — Admin Centre preview

## Shared assets
- `assets/css/style.css`
- `assets/js/app.js`
- `assets/images/`

All eight pages now reference the shared CSS and JavaScript files. Existing page-specific layouts and scripts are retained. The visual palette is based on Obsidian Black, Royal Gold, Midnight Slate and Champagne White; cool blue-tinted accent shades have been neutralized.

## Deployment
1. Download and extract the ZIP.
2. Open the existing `ojsamuel1/nexcrown` GitHub repository.
3. Upload the extracted contents directly into the repository root.
4. Replace matching existing files and keep the `assets` folder structure.
5. Commit the changes and wait for GitHub Pages to publish.
6. Test the website at https://ojsamuel1.github.io/nexcrown/ in a private/incognito browser tab.

Do not upload the ZIP itself or an extra enclosing folder.

## Verified frontend limitations — important
This package is a frontend, not a production streaming business. The current content catalogue and sports information are demonstration content. Video playback is not connected to an authorised video source. My NEX uses local preview interactions and is not connected to a real account. Premium plan selection is informational only; no payment is taken. The Admin Centre has 13 navigable frontend sections but is not protected by server-side authentication or role permissions.

Before public commercial launch, implement and test:
- Backend database and secure authentication
- Server-enforced staff roles and permissions
- Content management and secure media storage
- Licensed film and series distribution rights
- Video hosting/CDN, playback authorisation and DRM where required
- Verified rewarded-ad callbacks and ad eligibility rules
- Subscription billing, Paystack/international providers and payment webhooks
- Licensed football data and broadcast rights
- Privacy, terms, cookies, support, monitoring, backups and security testing

GitHub Pages and frontend-only JavaScript cannot securely provide these services. Never enter real passwords or payment details into preview forms.
