---
name: TransitOps
colors:
  surface: '#faf8ff'
  surface-dim: '#d9d9e5'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fe'
  surface-container: '#ededf9'
  surface-container-high: '#e7e7f3'
  surface-container-highest: '#e1e2ed'
  on-surface: '#191b23'
  on-surface-variant: '#434655'
  inverse-surface: '#2e3039'
  inverse-on-surface: '#f0f0fb'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#faf8ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ed'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: '0'
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-page: 32px
  sidebar-width: 260px
  container-max: 1440px
---

## Brand & Style

This design system is engineered for high-performance logistics and transport orchestration. It prioritizes clarity, efficiency, and a sense of "technological calm" to help operators manage complex, real-time data without cognitive overload.

The aesthetic direction is **Modern Enterprise Minimalism**, blending the precision of developer-centric tools with the polished accessibility of premium fintech platforms. The UI utilizes a layered approach: a clean, neutral foundation punctuated by vibrant, functional accents. Key visual motifs include micro-shadows for depth, subtle inner-glows on interactive elements, and a "light-leaking" glassmorphism for critical dashboard widgets to separate them from the standard layout grid.

## Colors

The palette is designed for high functional contrast. The **Primary Blue** is reserved for primary actions and active states, while the **Dark Navy** provides a grounded architectural frame for sidebars and headers. 

- **Surface System:** The background uses a cool-toned off-white to reduce eye strain. Cards are pure `#FFFFFF`.
- **Functional Accents:** Success, Warning, and Danger colors are calibrated for legibility against white backgrounds, ensuring status indicators are immediately decodable.
- **Glassmorphism:** For top-level widgets, use a 60% opacity white fill with a 20px backdrop blur and a 1px white border at 40% opacity to create a "floating" effect.

## Typography

The design system exclusively uses **Inter** for its neutral, highly legible character. A tight tracking (letter spacing) is applied to headings to maintain a modern, "Linear-inspired" look.

- **Data Presentation:** For tabular data and transit IDs, use a monospaced font (JetBrains Mono) for numerical alignment and clarity.
- **Hierarchy:** Use semi-bold (600) for section headers and medium (500) for labels. Regular (400) is strictly for body copy and descriptions.
- **Scaling:** On mobile, display headings should scale down aggressively to ensure information density remains high without breaking layouts.

## Layout & Spacing

The system employs a **fixed-fluid hybrid grid**. The primary sidebar is fixed, while the main content area utilizes a 12-column fluid grid.

- **Density:** To accommodate "TransitOps" data-heavy requirements, the spacing system is based on a 4px baseline. Use tight padding (8px or 12px) within data tables and cards to maximize visibility.
- **Breakpoints:**
  - **Mobile (<768px):** Sidebar collapses to a bottom navigation or hamburger menu. Margins reduce to 16px.
  - **Tablet (768px - 1024px):** Sidebar collapses to icons only.
  - **Desktop (>1024px):** Full 260px sticky sidebar. 
- **Sticky Elements:** The global header and the sidebar remain fixed to the viewport to provide constant access to navigation and search.

## Elevation & Depth

Visual hierarchy is established through a combination of tonal layering and soft shadows. 

- **Level 0 (Background):** #F8FAFC.
- **Level 1 (Cards/Tables):** White surface with a 1px border (#E2E8F0) and a subtle shadow: `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`.
- **Level 2 (Popovers/Dropdowns):** White surface with a more pronounced shadow: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)`.
- **Level 3 (Floating Action Buttons):** Primary color background with a colored shadow tint (e.g., #2563EB at 30% opacity) to signify high interactivity.

## Shapes

The design system uses a **Rounded** shape language to soften the industrial nature of transport data.

- **Base Components:** Buttons and input fields use a 0.5rem (8px) radius.
- **Containers:** Dashboard cards and main content areas use a `rounded-lg` (1rem / 16px) radius to create a distinct frame.
- **Selection States:** Active menu items and chips use a `rounded-xl` or pill-shape to differentiate them from structural boxes.

## Components

### Buttons
- **Primary:** Solid #2563EB with white text. High-gloss finish via a subtle top-down gradient.
- **Secondary:** White background with a 1px #E2E8F0 border and Navy text.
- **FAB (Floating Action Button):** Circular, 56px diameter, utilizing the Level 3 elevation. Reserved for "New Dispatch" or "Add Vehicle" actions.

### Data Tables
- **High Density:** 8px vertical padding per row.
- **Styling:** No vertical borders. Use horizontal dividers (#F1F5F9). Alternate row striping is not used; use hover states (#F8FAFC) instead.
- **Sticky Headers:** Always fixed during scroll with a backdrop blur effect.

### Input Fields
- **State:** Default border is #E2E8F0. On focus, border transitions to #2563EB with a 3px soft blue outer glow.
- **Labels:** Always positioned above the field in `label-md` weight.

### Widgets & Charts
- **Glass Widgets:** Use for high-level KPIs (e.g., "Active Fleets").
- **Charts:** Use a 2px stroke width for line charts. Gradient fills (Primary Blue to transparent) should be used under line peaks for a modern, "Stripe-like" aesthetic.

### Sticky Sidebar
- **Visuals:** Background #0F172A. Navigation links use 60% opacity white text, moving to 100% white with a left-side 4px primary blue indicator on active state.