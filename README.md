# Where the Moon Keeps Her Roses

*A little house of beautiful things.*

An interactive, lightweight 2D/2.5D royal mansion birthday experience built with Next.js (App Router), React, TypeScript (strict mode), CSS Modules, GSAP, SVG, HTML Canvas, and Supabase private media storage.

## Rooms
- **Opening Exterior & PIN Gateway**: Moonlit royal mansion, animated teddy bear guide, and on-screen-only 6-digit keypad (`scrypt` server-side verification).
- **Royal Foyer**: Marble hall with chandelier, grand staircase, and six uniquely styled doors.
- **01 — The Garden of Roses**: Interactive red and white roses with floating petals and configurable message slots.
- **02 — The Poetry Corner**: Ornate gallery frames supporting English, Hindi (Devanagari), mixed-language, and handwritten manuscripts with zoom and fullscreen reading.
- **03 — The Dance Room**: Burgundy curtains, spotlight reveal, and custom-controlled private video stage.
- **04 — A Room of Her Own**: Two-page scrapbook diary with page-turn animation and GSAP-coordinated fountain pen handwriting reveal.
- **05 — The Birthday Celebration Room**: Lighting reveal, fairy lights, balloons, dark-chocolate cake with candle-blowing and cake-cutting interactions, and room-scoped music controls.
- **06 — A Message From Me**: Private burgundy cinema with multi-video gallery and signed-URL playback.

## Quick Start

```bash
npm install
node scripts/hash-passcode.mjs 171207
# Copy output into .env.local
npm run dev
```

Open `http://localhost:3000`.

## Documentation
- [Project Architecture](docs/PROJECT_ARCHITECTURE.md)
- [Content Management Guide](docs/CONTENT_MANAGEMENT_GUIDE.md)
- [Asset Creation Guide](docs/ASSET_CREATION_GUIDE.md)
- [Security Notes](docs/SECURITY_NOTES.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
