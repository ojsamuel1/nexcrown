# NEX CROWN — Flagship Frontend

Tagline: YOUR WORLD. YOUR ENTERTAINMENT.

## Upload
Upload the contents of this folder to the ROOT of the GitHub repository (not the enclosing folder). Keep `assets/css`, `assets/js`, and `assets/images` paths unchanged. GitHub Pages should publish from the selected branch/root folder.

## Included
- Responsive home, movies, drama, football, watch, profile, premium and admin preview pages.
- Official NEX CROWN logo used throughout.
- Responsive mobile navigation, catalogue search, local-device watchlist and accessibility improvements.
- Clear prototype labels where live services are not connected.

## Important production status
This package is a polished static frontend, not a complete commercial streaming platform. GitHub Pages cannot safely provide authentication, private admin permissions, payment verification, video entitlements, secure user data, or server-side ad rewards by itself.

Before accepting users or payments, connect:
1. A production backend/database and authentication provider (server-side role enforcement, password recovery, email verification, rate limiting).
2. A licensed video delivery/storage provider with signed playback URLs, adaptive streaming, subtitles, resume progress and DRM where rights holders require it.
3. A payment provider with server-verified webhooks, subscription lifecycle handling, receipts, refunds and fraud controls.
4. A rewarded-ad provider whose server-side callbacks verify completed views before granting one-view entitlements.
5. A licensed football data provider for fixtures, scores, standings and match events.
6. Broadcast rights for each territory, competition and platform. Do not embed unlicensed live streams.
7. A secured admin application/API, audit logs, moderation tools, backups and least-privilege access.
8. Privacy policy, terms, cookie notice, content ratings, copyright/takedown process, support contact and regional compliance review.

## Security
The admin page is a public design preview only. Do not put secrets, API keys, customer records or payment controls in this static repository. Do not treat front-end checks as security.

## Current demo behaviours
- Search filters the sample catalogue on the current page.
- Watchlist is stored only in the current browser/device and is not synced.
- Profile form deliberately does not send or store credentials.
- Football and video areas are labelled as previews until official data and licensed streams are connected.
