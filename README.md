# Triumphant Royal Generation Christian Centre — Grace and Faith Tabernacle

Church website built with React 18 + Vite 6 + Tailwind CSS 3 + Framer Motion 11.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Bundler | Vite 6 |
| Styling | Tailwind CSS 3 + PostCSS + Autoprefixer |
| Animation | Framer Motion 11 |
| Icons | React Icons 5 (Feather, Heroicons, Font Awesome) |
| Routing | React Router DOM 6 (installed but unused — single-page scroll site) |

---

## Project Structure

```
triumphant-church/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/                          (empty)
├── dist/                            (build output)
│   ├── index.html
│   └── assets/
└── src/
    ├── main.jsx                     Entry point
    ├── App.jsx                      Root component
    ├── index.css                    Tailwind + custom CSS layers
    ├── context/
    │   └── ThemeContext.jsx          Dark/light mode with localStorage
    ├── constants/
    │   └── data.js                  All church data + 175 scripture verses
    ├── hooks/
    │   └── useScrollToTop.js        Scroll position tracker
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx           Sticky nav, dark toggle, mobile menu
    │   │   ├── Footer.jsx           3-column footer with service times
    │   │   ├── LoadingScreen.jsx    Initial 2s splash overlay
    │   │   └── ScrollToTop.jsx      Floating scroll-to-top button
    │   ├── effects/
    │   │   └── CursorGlitter.jsx    Golden mouse-trail particles
    │   ├── ui/
    │   │   ├── SectionTitle.jsx     Reusable heading with gold divider
    │   │   ├── AnimatedSection.jsx  Scroll-triggered fade-in wrapper
    │   │   └── ActionButtons.jsx    Contact action pills (Call, Email, etc.)
    │   └── sections/
    │       ├── Hero.jsx             Full-viewport hero with cross
    │       ├── About.jsx            Church story + declaration card
    │       ├── Vision.jsx           2 vision pillars + important message
    │       ├── Leadership.jsx       2 pastor profile cards
    │       ├── LivingScripture.jsx  Rotating verse carousel (175 verses)
    │       ├── ServiceSchedule.jsx  Weekly + monthly service times
    │       ├── Departments.jsx      5 department cards
    │       └── Contact.jsx          Contact cards + action buttons
    └── ...
```

---

## Page Sections (8 total, lazy-loaded)

### 1. Hero (`#hero`)
- Full-viewport dark gradient background (`#1A1A2E` → `#B22222`)
- Animated floating cross (bobbing up/down via Framer Motion)
- Church subtitle, name (split across two lines), tagline, about text
- Pulsing gold and red glow orbs
- Bottom fade overlay for smooth section transition

### 2. About (`#about` — "Our Story")
- Subtitle "About Us" + heading "Our Story"
- Two-column layout:
  - **Left**: Cross icon + about paragraph + community statement
  - **Right**: Dark declaration card — `"Jesus Christ is Lord"` with theme scripture reference and verse text
- Subtle gold crosshatch SVG pattern background (`.section-bg` CSS class)

### 3. Vision (`#vision` — "Our Vision")
- Dark background with gold gradient overlay
- Two pillar cards with icons:
  1. **Uncompromising Truth** (book icon) — "To ensure the truth we are mandated to preach from the Bible is preserved without dilution."
  2. **Heaven Conscious Living** (star icon) — "To remain among the end time churches that stay Heaven conscious."
- Important message banner in a red pill: `"Without holiness, no eye shall see the Lord."`

### 4. Leadership (`#leadership` — "Our Leadership")
- A single, premium split-column card on a dark gradient background:
  - **Pastor Christian C. & Pastor Mrs. Josephine Nwachukwu** — General Overseer & Co-Pastor
  - Contains their joint photo, a decorative glow backdrop, a vertical separator, and a description of their shared ministry.

### 5. Living Scripture (`#living-scripture`)
- Full-screen dark section with radial gold glow
- **Auto-rotating Scripture carousel** — advances every 17 seconds
- **175 Bible verses** across **10 emotional categories**:

| Category | Count |
|----------|-------|
| When you feel down | 10 |
| When you feel anxious | 10 |
| When you feel weak | 10 |
| When you need courage | 10 |
| When you need hope | 10 |
| When you need faith | 10 |
| When you feel lonely | 10 |
| When you need peace | 10 |
| When you are grateful | 10 |
| Our foundation (theme scriptures) | 8 |

**Features:**
- Category badge (gold-bordered pill)
- SVG corner flourishes (filigree)
- Word-by-word blur-in reveal animation
- Verse reference with dash separators
- Navigation dots (15 visible at a time with ellipsis)
- Verse counter (`X / 175`)
- Shuffled on mount

### 6. Service Schedule (`#services`)
- Dark background
- Two-column layout:
  - **Weekly Services** (4):
    - Tuesday — Bible Study — 6:00 PM
    - Thursday — Hour of Freedom — 9:00 AM
    - Thursday — Counselling & Prayers — 12:00 PM
    - Sunday — Sunday School — 8:00 AM
  - **Monthly Services** (4):
    - First Sunday — Praise Sunday
    - Second Sunday — Welfare Sunday
    - Third Sunday — Warfare Service (Taking It By Force)
    - Last Sunday — Anointing Service

### 7. Departments (`#departments` — "Ways to Serve")
- 5 department cards with icons and descriptions:

| Department | Icon | Description |
|-----------|------|-------------|
| Prayer | Heart | Standing in the gap through intercessory prayer and spiritual warfare |
| Sanitation | Droplet | Maintaining a clean and welcoming environment for worship |
| Media | Camera | Capturing and broadcasting the gospel to the ends of the earth |
| Choir | Music | Leading the congregation in spirit filled, soul stirring worship |
| Ushering | Shield | Serving with love and order to ensure every guest feels welcome |

### 8. Contact (`#contact` — "Get In Touch")
- 3 clickable contact info cards (Phone, Email, Address) — open native apps
- **Action Buttons** row (5 floating pill buttons):
  - Call | Email | Telegram | WhatsApp | Directions (Google Maps)

---

## Layout Components

| Component | File | Purpose |
|-----------|------|---------|
| **Navbar** | `layout/Navbar.jsx` | Fixed sticky nav, transparent→solid on scroll (blur + shadow), dark/light toggle (sun/moon), hamburger mobile menu with 7 anchor links |
| **Footer** | `layout/Footer.jsx` | 3 columns: service times, quick links, contact info. Social icons with active/inactive states. Copyright bar |
| **LoadingScreen** | `layout/LoadingScreen.jsx` | Full-screen splash shown 2 seconds on first visit — floating cross, church name, subtitle, 3 pulsing dots |
| **ScrollToTop** | `layout/ScrollToTop.jsx` | Floating gold circle button, appears after 400px scroll, smooth scrolls to top |

---

## UI Components

| Component | File | Purpose |
|-----------|------|---------|
| **SectionTitle** | `ui/SectionTitle.jsx` | Reusable heading with optional subtitle + gold divider (line·dot·line), `light` prop for dark backgrounds |
| **AnimatedSection** | `ui/AnimatedSection.jsx` | Scroll-triggered fade+slide wrapper used by every section |
| **ActionButtons** | `ui/ActionButtons.jsx` | Row of 5 floating pill buttons: Call, Email, Telegram, WhatsApp, Google Maps |

---

## Effects & Interactions

| Feature | File | Details |
|---------|------|---------|
| **Cursor Glitter** | `effects/CursorGlitter.jsx` | Golden sparkle particles following the mouse — DOM-based with `requestAnimationFrame`, max 18 particles, 5 gold shades, drift upward and fade |
| **Dark/Light Mode** | `context/ThemeContext.jsx` | Toggle with localStorage persistence, falls back to system `prefers-color-scheme` |
| **Scroll Animations** | everywhere | All sections use Framer Motion `whileInView` with `viewport: { once: true }` |
| **Reduced Motion** | `index.css` | `prefers-reduced-motion` disables all animations |

---

## Data Constants (`src/constants/data.js`)

Single source of truth (`CHURCH` object):
- `name`, `subtitle`, `tagline`, `about`, `vision[]`
- `leadership` — overseer + coPastor objects
- `address`, `phone[]`, `email`
- `services` — `weekly[]` (4 entries) + `monthly[]` (4 entries)
- `departments[]` — 5 departments
- `themeScripture` — Hebrews 13:8
- `declaration` — "Jesus Christ is Lord"
- `importantMessage` — "Without holiness, no eye shall see the Lord."

**`LIVING_SCRIPTURE_VERSES`** — 175 verse objects: `{ category, ref, text }`

**`SOCIAL_LINKS`** — Telegram (active), WhatsApp (active), Facebook/Instagram/YouTube/TikTok (inactive)

---

## Style System

| Aspect | Details |
|--------|---------|
| **Colors** | Gold palette (50→900), church-red `#B22222`, church-dark `#1A1A2E`, church-light `#FAFAFA` |
| **Fonts** | Cormorant Garamond (display headings) + Inter (body text) via Google Fonts |
| **Custom Animations** | `fadeIn`, `slideUp`, `glow` (text-shadow pulse), `shimmer` (opacity wave) |
| **CSS Layers** | `section-bg` (crosshatch SVG pattern), `section-divider` (gold gradient line) |
| **Accessibility** | Keyboard focus outlines, `aria-label`/`aria-expanded` on interactive elements, reduced motion support |
| **Code Splitting** | All 8 sections lazy-loaded with `React.lazy` + `Suspense` |

---

## Scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run preview  # Preview production build
```
