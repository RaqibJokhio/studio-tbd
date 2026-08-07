# Studio TBD — Agency Website (Frontend Only)

## What this is
Marketing site for a digital product studio offering AI/ML, web development, software, and digital marketing. Single-page, scroll-based. The signature element is a real-time 3D hero (WebGL). Frontend only — no backend, no auth, no deployment config in scope. Another developer handles deployment.

## Stack (do not swap without asking)
- Next.js (App Router), JavaScript — NOT TypeScript. Use .js / .jsx only.
- Tailwind CSS for all styling. No CSS-in-JS, no styled-components.
- React Three Fiber (@react-three/fiber) + @react-three/drei for the 3D hero.
- Framer Motion for scroll/entrance animations.
- Lenis (@studio-freight/lenis or lenis) for smooth scrolling.
- next/font for fonts. No external font CDN links in JSX.

## Design system — LOCKED. Never introduce new colors, fonts, or radii.
Theme: light, cool, technical/blueprint. Premium through gradient geometry and depth, not glow.

Colors:
- Page background: #F0EFEA (warm paper) for content sections
- Hero background: cool radial gradient — #F7F8FB center → #EAEDF3 → #DDE2EC edges
- Primary text / ink: #0D1017
- Secondary text: #4A4E58
- Muted text / metadata: #7C818C
- Hairline borders: #DEDDD6
- Accent gradient (the identity): indigo #3D50FF → cyan #00C6C0 → violet #7C4DFF
  - Use as: gradient text on key words, gradient on logo mark, node/edge colors in 3D
- Single-color accent fallback where gradient is impractical: indigo #3D50FF

Typography:
- Headings: Space Grotesk (weights 400, 500, 700), letter-spacing -0.03em on large sizes
- Body: Inter (400, 500)
- Technical labels / eyebrows / metadata / stats labels: JetBrains Mono (400, 500), uppercase, letter-spacing ~0.12em
- Hero headline: ~44–56px desktop, scale down responsively. Never below 32px on mobile.

Motion language:
- Slow, engineered. 0.6–1.0s durations, ease cubic-bezier(0.16, 1, 0.3, 1).
- Section entrances: opacity 0→1, y 24→0, subtle stagger on children.

Style details that define the "technical" feel — keep these:
- Sharp corners on structural elements (cards, section frames): border-radius 0 to 4px max. Pills only for buttons/badges.
- Hairline 1px borders (#DEDDD6), grid-divided card layouts.
- Monospace coordinate/figure annotations as decorative metadata (e.g. "FIG.01", "[01] CAPABILITIES", "656 × 452", section numbers in brackets).

## 3D hero spec (the approved scene)
A node lattice orbiting a layered core, above a perspective grid floor, with atmosphere particles. Reacts to cursor (orbit + camera parallax) with eased/inertial motion.
- ~52 nodes on a rough sphere (radius 2.5–3.8), some accent-colored (gradient by vertical position), some ink.
- Edges connect nodes closer than ~1.75 units, vertex-colored along the same cyan→indigo→violet gradient, opacity ~0.55.
- Core: indigo icosahedron (wireframe/edges) slowly breathing (scale pulse), containing a faster counter-rotating cyan octahedron.
- Grid floor: perspective GridHelper below the structure, low opacity, receding into fog.
- Atmosphere: ~380 small drifting Points, muted slate color.
- Fog matching the hero background so far elements fade to distance.
- Camera: perspective 50°, gentle idle rotation + cursor parallax with lerp smoothing (factor ~0.05).
- Bloom/postprocessing is optional and must stay subtle — do not wash out the light background.

## 3D rules (critical — this stack breaks if ignored)
- All R3F components are Client Components: put "use client" at the top.
- Dynamically import the 3D canvas with `next/dynamic` and `{ ssr: false }`. Three.js must never run during SSR.
- One <Canvas> in the hero only. No 3D elsewhere unless asked.
- Respect prefers-reduced-motion: render a static gradient fallback (no animation) for those users.
- Mobile (<768px): reduce node count and particle count (~half), lower pixel ratio cap to 1.5, keep it smooth. If a device can't handle it, degrade to the static gradient hero — never ship a janky canvas.
- Clamp devicePixelRatio to max 2. Always dispose/clean up on unmount.

## Responsiveness — required, not optional
- Mobile-first. Test breakpoints: 375px, 768px, 1280px.
- Hero headline, nav, and 3D canvas must all adapt. Nav collapses to a menu on mobile.
- No horizontal scroll at any width. No fixed pixel widths on layout containers.
- Touch: the 3D hero responds to touchmove, not just mouse.

## Page structure (in order)
1. Hero — 3D lattice + headline "We engineer software, AI & systems that ship." + service line (AI · WEB · SOFTWARE · MARKETING) + nav.
2. Stats strip — 14 projects shipped · 12 countries · 4.8★ rating (mono labels).
3. Capabilities [01] — 4 cards in a grid-divided frame: AI & ML, Web development, Software, Digital marketing.
4. Selected Work [02] — project cards with tech-stack mono tags. Placeholder projects for now: Novela Organics, DataSense AI, Codexa.
5. Process [03] — 4 steps: Discover, Design, Build, Ship & grow.
6. Contact [04] — CTA "Have something worth building?" + button. No working form yet; button is a placeholder link.
7. Footer — © line + live "ISB — HH:MM PKT" clock (mono).

## Content rules
- Placeholder copy is fine but keep it professional; no lorem ipsum in visible headings.
- Agency name is "Studio TBD" everywhere as a placeholder. Build the wordmark so the name can be swapped in one place (a single component/constant).

## Working style
- One step at a time. Build and show one section/component, wait for confirmation before the next.
- Full working files with exact file paths. State what to replace.
- Warn before any destructive action (deleting files, force operations).
- Be blunt about tradeoffs and problems. No filler.