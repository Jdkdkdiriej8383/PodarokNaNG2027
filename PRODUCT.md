# PRODUCT

**Name:** Новогодний подарок 2027 — сайт для группы девочек

**What it does:** A single-page interactive New Year's gift with a shared section (countdown, lightable Christmas tree, predictions, playlist) and four personal sections (one per girl). Includes three mini-games (catch snowflake, Simon-style tree lights, snow cleanup with machine shop) and an admin panel for triggering celebration effects via Firebase.

**Who it's for:** Four girls receiving a collective New Year's gift from one sender. Personal sections are addressed by name.

**Key features:**
- Gift intro overlay with seal
- Countdown to Jan 1, 2027
- Christmas tree with 13 clickable bulbs + "light all"
- 6 fortune cards that flip on click
- Personal girl pages (letter, perks, secret code, gift link)
- Winter playlist player (Jingle Bells) + Dasha's 16-track player
- Three games modal: snow catch, simon tree, snow cleanup w/ shop
- Celebration overlay (cuclok chimes, fireworks) auto on Jan 1 or via admin
- Admin panel via Telegram WebApp (owner-gated)
- Ban/visitor tracking via Firebase Realtime DB

**Constraints:**
- Static site, no build step — open `index.html` and it works
- Deploy: Firebase Hosting / Netlify / GitHub Pages
- No external build tools; fonts from Google Fonts; audio MP3s local + remote
- Must work on mobile phones (primary device for recipients)
- Accessibility: keyboard navigation, aria labels, prefers-reduced-motion
