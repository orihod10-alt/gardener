<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: Garden
description: A personal portfolio for design and motion work — bold, physical, choreographed.
---

# Design System: Garden

## 1. Overview

**Creative North Star: "The Press in Motion"**

Garden operates at the intersection of print's physical authority and digital precision. The surface reads like premium bone stock — warm, substantive, tactile — while choreographed scroll sequences transform what would otherwise be static into something kinetic. Weight is expressed through typography: display serifs with the density of a broadsheet headline, cut by a clean sans that does the structural work underneath. The system references Stripe's typographic density, Lusion's material physicality, and Bruno Simon's commitment to the medium as a whole.

This is not a site that announces itself. The palette is restrained because restraint commands attention differently than noise. One accent surfaces rarely, which is why it matters when it does. The motion is choreographed — not because everything moves, but because what moves does so with physical logic: weight, inertia, settlement. A thing does not float in; it arrives.

The system explicitly rejects generic Framer-template aesthetics: no glassmorphism, no gradient blobs, no softness that was not earned. It also refuses over-animated agency indulgence: no scroll-jacked navigation, no every-element entrance animations, no motion used as a substitute for content.

**Key Characteristics:**
- Light-dominant bone/off-white base with typographic mass providing the physical weight
- Restrained color: one accent color appearing on ≤10% of any given screen
- Serif display + sans body: editorial contrast, hierarchy through scale and weight gap
- Choreographed motion with physical logic — scroll-driven sequences, orchestrated entrances
- Gravity and inertia as the animation vocabulary: things settle, they do not bounce

## 2. Colors

The palette is built around a warm bone/off-white base. The surface reads like premium paper stock. A single accent color appears rarely — its scarcity is the mechanism, not the color itself.

### Primary
- **Accent** ([to be resolved during implementation]): The single saturated voice. Used on ≤10% of any given screen. Applied to primary CTAs, active states, and key interactive hover treatments. When it appears, it is a decision.

### Neutral
- **Bone Surface** ([to be resolved during implementation]): The primary background. Warm, off-white, paper-adjacent. Not pure white.
- **Ink** ([to be resolved during implementation]): Primary text. Near-black, warm-tinted, never `#000000`.
- **Mid Tone** ([to be resolved during implementation]): Secondary text, borders, dividers.
- **Whisper** ([to be resolved during implementation]): Subtle backgrounds, hover states on light surfaces, background tint for surface separation.

### Named Rules
**The One Voice Rule.** The accent appears on ≤10% of any given screen. Do not introduce a second saturated color to balance or support it. The restraint is the mechanism. A second accent dilutes the first to decoration.

**The Tinted Neutral Rule.** Every neutral is tinted toward the brand hue. Chroma 0.005–0.01 is sufficient to feel warm and intentional. Pure gray or pure white reads as unfinished.

## 3. Typography

**Display Font:** [Weighty editorial serif — to be chosen at implementation. Target: high-contrast, optically large, designed for display scale. Canela, Freight Display, Editorial New, or a similar editorial-grade serif.]
**Body Font:** [Geometric or humanist sans — to be chosen at implementation. Target: neutral, readable, disappears into the text. Inter, Söhne, Neue Haas Grotesk, or equivalent.]

**Character:** The pairing operates like a broadsheet. The serif commands at display scale — dense, physical, authoritative. The sans disappears into readability at body scale. The gap between them in weight, form, and contrast IS the hierarchy. This gap is intentional and must not be closed with intermediate faces or compromises.

### Hierarchy
- **Display** (black or heavy weight, `clamp(3.5rem, 8vw, 7rem)`, line-height 0.9–1.0): Hero headlines, project titles, the primary typographic statement. Compressed. Dense. Physical. Give it space to be massive.
- **Headline** (semibold, `clamp(2rem, 5vw, 3.5rem)`, line-height 1.05–1.15): Section openers and secondary display moments.
- **Title** (medium, 1.25–1.5rem, line-height 1.2): Subheadings, structured category labels, card headers.
- **Body** (regular, 1rem–1.125rem, line-height 1.6–1.7): Long-form prose, case study copy. Max line length: 65–75ch. The sans earns its place here by getting out of the way.
- **Label** (medium, 0.75–0.875rem, letter-spacing 0.06–0.1em, uppercase): Navigation, metadata, project tags, timestamps. Small, precise, structural.

### Named Rules
**The Scale Gap Rule.** Display to Headline is a ≥2× size step. Title to Body is a ≥1.25× step. Never compress these ratios in the name of visual balance. The contrast is the hierarchy.

**The Domain Rule.** The serif is for display only — Display and Headline levels. The sans handles everything below. Do not use the serif at body or label sizes. Do not use the sans at display sizes as a substitute or fallback. Each face has a domain; keep them separate.

## 4. Elevation

This system is flat by default. Surfaces rest on the bone background without shadow separation. Depth is conveyed through typographic scale, spacing contrast, and choreographed motion — not through elevation layers or box-shadow stacking.

Shadows appear in two specific contexts only: as a precise focus ring for keyboard navigation (accessibility-driven, never decorative) and as a transient layer during scroll-driven sequences where elements pass each other in z-space. In that second context, the shadow is a physical consequence of the motion, not a style applied at rest.

### Named Rules
**The Flat-By-Default Rule.** No drop shadows on cards, panels, or containers at rest. Surface separation is achieved through 1px borders in the Whisper neutral or a background tint step — never through shadow. Shadow is a state, not a style.

**The Physical Consequence Rule.** Shadows in scroll sequences must read as physical: the element casting shadow is above the one receiving it. The shadow size and blur must match the perceived z-distance. Decorative shadows that do not correspond to a physical relationship are prohibited.

## 5. Components

[Omitted in seed mode — no components exist yet. Re-run `/impeccable document` once components are built to capture shape, color assignment, states, and interaction behavior.]

## 6. Do's and Don'ts

### Do:
- **Do** use the display serif at truly large scale. It earns its physicality only when given space to be massive; at small sizes it becomes noise.
- **Do** treat scroll sequences as a choreography score: define what enters, in what order, at what scroll offset, with what easing. Never let elements animate without a deliberate sequencing decision.
- **Do** implement `prefers-reduced-motion` with genuine static fallbacks. The information and intent of every animated state must survive with motion disabled — not just the layout.
- **Do** hold the accent color in reserve. When it appears, it must feel like a decision. If the accent is appearing more than once per screenful, it has become decoration.
- **Do** use spacing variation for rhythm. Alternating tight and open passages create tension and release across scroll. Flat padding throughout is monotony.
- **Do** ease out with exponential curves — `cubic-bezier(0.16, 1, 0.3, 1)` or equivalent ease-out-expo. Things decelerate into their resting position; they do not coast.

### Don't:
- **Don't** use glassmorphism, frosted-glass cards, or blur-based surface separation. These are the generic Framer template signature and immediately register as templated.
- **Don't** use gradient blobs, soft radial washes, mesh gradients, or hero-metric stat grids. Same category, same disqualification.
- **Don't** animate every element on page load. Entrance sequences should feel like curation: a deliberate reveal. Animating everything at once is the over-animated agency anti-pattern.
- **Don't** take ownership of scroll velocity. The user controls scroll speed. The site controls what responds to that velocity — scroll-driven animation is not scroll-jacking.
- **Don't** use a second saturated color to support or balance the accent. The One Voice Rule is absolute.
- **Don't** use `#000000` or `#ffffff`. Every neutral is tinted. Pure black and pure white read as an unresolved default.
- **Don't** use `border-left` or `border-right` as a colored accent stripe on cards, callouts, or list items. Rewrite with a full border, a background tint, or nothing.
- **Don't** use gradient text (`background-clip: text` with a gradient fill). Emphasis comes from weight and scale alone.
- **Don't** use bounce or elastic easing. Physical weight does not bounce. Ease out, decelerate, settle.
