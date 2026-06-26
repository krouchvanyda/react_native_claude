---
name: ShopVibe Glassmorphism
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#464555'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#1e00a9'
  on-primary: '#ffffff'
  primary-container: '#3525cd'
  on-primary-container: '#b1afff'
  inverse-primary: '#c3c0ff'
  secondary: '#a43073'
  on-secondary: '#ffffff'
  secondary-container: '#ff7bc0'
  on-secondary-container: '#790350'
  tertiary: '#003932'
  on-tertiary: '#ffffff'
  tertiary-container: '#005248'
  on-tertiary-container: '#81c4b7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#ffd8e7'
  secondary-fixed-dim: '#ffafd3'
  on-secondary-fixed: '#3d0026'
  on-secondary-fixed-variant: '#85135a'
  tertiary-fixed: '#acf0e2'
  tertiary-fixed-dim: '#91d3c6'
  on-tertiary-fixed: '#00201b'
  on-tertiary-fixed-variant: '#005047'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
  glass-bg: rgba(255, 255, 255, 0.8)
  primary-container-tint: rgba(79, 70, 229, 0.1)
  secondary-container-tint: rgba(252, 121, 189, 0.1)
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  caption:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 20px
---

## Brand & Style
ShopVibe embodies a **Modern Glassmorphic** aesthetic tailored for high-end, curated retail. The brand personality is optimistic, sleek, and premium, aiming to evoke a sense of effortless style and technological sophistication. 

The visual language relies on a "Digital Etherealism" approach:
- **Depth through Translucency:** Using frosted glass layers to create a sense of light and space.
- **Dynamic Atmosphere:** Utilizing large, soft background "blobs" of color that provide a vibrant but unobtrusive backdrop.
- **Subtle Motion:** Employing gentle transitions (like the 3-degree rotation on icons) to add a playful, tactile feel to the interface.

## Colors
The palette is rooted in a deep "Fidelity" Indigo (`#3525cd`) which provides professional grounding, contrasted with a vibrant "Berry" secondary (`#a43073`) for energy. 

- **Background Strategy:** We use an off-white/blue tinted surface (`#f9f9ff`) rather than pure white to maintain the glass effect's visibility.
- **Glass Effect:** The primary container uses a semi-transparent white (`rgba(255, 255, 255, 0.8)`) combined with a heavy backdrop blur (20px).
- **Accents:** Tertiary teal and soft container tints are used for background atmospheric blobs to create a sense of depth without cluttering the foreground.

## Typography
The system uses **Inter** exclusively to maintain a clean, functional, and modern sans-serif look. 

- **Hierarchy:** We rely heavily on weight and letter spacing rather than just size. Display styles use tight tracking (`-0.01em` to `-0.02em`) and bold weights to command attention.
- **Utility:** Label styles are prioritized for forms, using `600` weight to ensure legibility even at small sizes (`12px`).
- **Readability:** Body text maintains a comfortable `1.5x` line-height ratio to prevent visual fatigue in descriptions.

## Layout & Spacing
The system utilizes a **contextual layout model** focused on mobile-first constraints, expanding into a centered, fixed-width "Card-Stack" for desktop views (max-width: 400px for auth flows).

- **Vertical Rhythm:** A modular scale based on `8px` (sm=8, md=16, lg=24, xl=32) ensures consistent breathing room between sections.
- **Form Spacing:** Internal form elements use `xs` (4px) for labels and `md` (16px) for field separation.
- **Outer Margins:** A `20px` safe area is maintained on mobile devices to prevent content from touching the screen edges.

## Elevation & Depth
Elevation is achieved through a combination of **Glassmorphism** and **Soft Ambient Shadows**.

- **Level 0 (Background):** The base `#f9f9ff` surface containing blurred color blobs at 10% opacity.
- **Level 1 (Cards):** The primary UI surface uses `glass-bg` (80% opacity) with a `20px` backdrop blur. It is outlined with a subtle 1px border (`#d8e3fb`) to define edges against the background.
- **Shadow Profile:** Instead of standard black shadows, we use a tinted shadow: `0px 4px 24px rgba(79, 70, 229, 0.08)`. This soft indigo glow reinforces the primary brand color and feels "lighter" than traditional shadows.

## Shapes
The design uses a **Rounded** shape language to appear friendly and modern.

- **Primary Radius:** Components like input fields and social buttons use a standard `0.75rem` (rounded-xl) radius.
- **Feature Radius:** The main brand icon/container uses a more aggressive `1rem` radius with a slight `3deg` rotation to break the rigid grid.
- **Form Elements:** Checkboxes use a small `4px` radius to maintain a balance between accessibility and the overall rounded theme.

## Components
- **Buttons:** Primary buttons are high-contrast (`#3525cd`) with large `16px` vertical padding. They feature a `95%` scale-down transform on active states to provide tactile feedback.
- **Input Fields:** Fields utilize a "Soft-Inset" look with a solid background (`#ffffff`), a light border (`#c7c4d8`), and `12px` horizontal padding. They use a left-aligned icon in the neutral `outline` color.
- **Glass Cards:** The foundational container for all complex UI sections. Must include `backdrop-filter: blur(20px)` and a subtle 1px border.
- **Social Logins:** Outlined buttons with a 1px border and a hover state that shifts to a light surface tint (`#f0f3ff`).
- **Icons:** Use **Material Symbols Outlined** with a standard weight of 400. In primary brand moments, use the `FILL 1` variation to increase visual weight.