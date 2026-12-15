# Project Architecture

- **No Real-Time 3D Engines**: Built purely with layered HTML/CSS, SVG, HTML Canvas (for lightweight particles), GSAP timelines, and Next.js App Router.
- **Lazy-Loaded Scenes**: `src/components/RoyalHouseApp.tsx` dynamically imports the Foyer and all six rooms via `next/dynamic`, keeping inactive rooms unloaded and inactive animations stopped.
- **Adaptive Quality Modes**: `high`, `balanced` (default), and `lite`, plus automatic `prefers-reduced-motion` detection in `src/store/HouseContext.tsx`.
- **Permanent Teddy Guide**: `src/components/teddy/TeddyBear.tsx` renders an articulated 12-pose plush brown teddy bear with a burgundy satin bow, maintaining identical proportions and appearance across all scenes.
