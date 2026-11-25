# Meeqat.io (مِيْقَات) 🕋✨
### *Spiritual Precision & Global Islamic Prayer Engine*

[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![REST Countries API](https://img.shields.io/badge/REST_Countries-v3.1-008080?style=flat-square)](https://restcountries.com/)
[![OpenStreetMap Photon](https://img.shields.io/badge/OpenStreetMap-Photon_API-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)](https://photon.komoot.io/)
[![Aladhan API](https://img.shields.io/badge/Aladhan_API-v1-059669?style=flat-square)](https://aladhan.com/prayer-times-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg?style=flat-square)](LICENSE)

> Built with care by **[@Azka786-ui](https://github.com/Azka786-ui)** under **`QuantumLogicsLabs`**.

---

## 📖 1. Project Vision & The Meaning of "Meeqat"

In the Arabic language and Islamic theology, **Meeqat (مِيْقَات)** denotes the *ordained boundary of time and space*. Historically, Meeqat defines the designated geographic waypoints where pilgrims enter the sacred state of *Ihram* before Hajj, as well as the celestial, astronomical intervals appointed for the five daily prayers:

> *"Indeed, prayer has been decreed upon the believers at specified times."*  
> — **Surah An-Nisa (4:103)**

**Meeqat.io** was engineered to unite centuries of classical astronomical scholarship with modern digital design. Crafted around a bespoke **"Luxury Islamic Tech Experience"** design system (Deep Forest Green `#09291F`, Dark Emerald `#164B3B`, Warm Ivory `#F5F1E8`, Muted Gold `#C6A15B`, and Soft Sage `#A8B9A8`), Meeqat.io provides Muslims worldwide—travelers, remote workers, and local communities—with split-second prayer precision, live local clock synchronization, Qibla alignment, and authentic daily supplications without invasive tracking or advertisements.

---

## ❗ 2. Problem Statement

Muslim communities and travelers worldwide regularly encounter severe friction when attempting to track prayer times online:
1. **Incomplete Geographic Coverage**: Traditional prayer platforms rely on hardcoded lists of 30–50 popular cities. Users in countries like China, Brazil, or regional towns frequently encounter "City not found" errors.
2. **Confused Jurisprudence & Methodologies**: Many web utilities conflate Calculation Methods (astronomical angle conventions) with the Juristic School of Asr (Shafi standard shadow ratio $1\times$ vs. Hanafi shadow ratio $2\times$), leading to inaccurate Asr prayer notifications.
3. **Timezone Disconnect**: When viewing timings for another city (e.g. while planning travel to Makkah or Tokyo), tools often display timings relative to the user's current device clock rather than the target city's actual local time.
4. **Cluttered, Ad-Heavy Interfaces**: Typical Islamic web tools are inundated with intrusive banner ads, slow load times, and poor mobile responsiveness.

---

## 🎯 3. Project Objectives

- **Universal Worldwide Coverage**: Enable seamless search and timing computation for all 250+ sovereign countries, territories, and capitals, alongside city-level search via OpenStreetMap Photon.
- **Astronomical Precision & Fiqh Separation**: Keep Calculation Methodologies and Asr Juristic Schools strictly independent and configurable in the UI and API queries.
- **Accurate Local Time Synchronization**: Drive live clocks and countdowns directly from the target location's official IANA timezone.
- **VIP User Experience**: Provide a distraction-free, cinematic landing page and smooth dashboard transition with zero lag.
- **Privacy First**: Zero tracking, zero ads, zero user data persistence.

---

## ✨ 4. Feature Matrix

| Feature | Description | Status |
| :--- | :--- | :---: |
| **Worldwide 250+ Countries** | Direct query to REST Countries v3.1 API for all sovereign nations, capitals, and flags | ✅ Operational |
| **Photon City Autocomplete** | Debounced (~350ms) search via OpenStreetMap Photon for custom global cities | ✅ Operational |
| **Country-Only Search** | Auto-resolves country names to capitals with prominent informational disclaimer | ✅ Operational |
| **Fail-Safe Address Lookup** | Fallback to Aladhan `timingsByAddress` to prevent "city not found" on valid inputs | ✅ Operational |
| **Live Local Timezone Clock** | Native `Intl.DateTimeFormat` second-by-second clock for the location's IANA timezone | ✅ Operational |
| **Dynamic Salah Countdown** | Live countdown (`XXh YYm ZZs`) with day-crossing rollover (Isha to next Fajr) | ✅ Operational |
| **Upcoming Card Highlight** | Visual emerald glow ring and animated amber `UPCOMING` badge on active prayer card | ✅ Operational |
| **5 Daily Prayers + Sunrise** | Fajr, Dhuhr, Asr, Maghrib, Isha with 12h AM/PM and 24h formats, plus floating Sunrise pill | ✅ Operational |
| **Independent Fiqh Settings** | 5 Calculation Methods + 2 Asr Juristic Schools (Shafi/Standard vs. Hanafi) | ✅ Operational |
| **One-Tap GPS Auto-Location** | High-accuracy browser geolocation for on-the-go coordinate timings | ✅ Operational |
| **Interactive Qibla Compass** | Great-circle bearing calculation from coordinates to the Kaaba with rotating needle | ✅ Operational |
| **Curated Daily Duas** | Modal with authentic Arabic scripts, English translations, and transliterations | ✅ Operational |
| **Cinematic Architectural Hero** | High-resolution architectural courtyard imagery, slow Ken Burns zoom, and golden highlight typography | ✅ Operational |
| **Luxury Islamic Tech Design** | Editorial design with Deep Forest Green (`#09291F`), Dark Emerald (`#164B3B`), Warm Ivory (`#F5F1E8`), Muted Gold (`#C6A15B`) | ✅ Operational |
| **Dedicated Landing Sections** | World Timings, Precision & Fiqh, Qibla Alignment, Daily Duas, and About Meeqat | ✅ Operational |
| **Split-Screen Sign-In Modal** | Architectural imagery + timeless quote on left, clean authentication on right | ✅ Operational |

---

## 🎨 5. Luxury Islamic Tech Design System

Meeqat.io moves beyond standard SaaS layouts by embracing an architectural, editorial aesthetic inspired by classical Islamic design traditions:

| Token / Color | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| **Deep Forest Green** | `#09291F` | Foundation canvas for navigation, hero backdrops, and footers |
| **Dark Emerald** | `#164B3B` | Interactive elements, elevated surface panels, and accent borders |
| **Warm Ivory** | `#F5F1E8` | High-readability dashboard canvas, cards, and body typography |
| **Muted Gold** | `#C6A15B` | Upcoming prayer highlights, badges, and metallic title gradients |
| **Soft Sage** | `#A8B9A8` | Secondary labels, subtle metadata, and muted architectural borders |
| **Pristine White** | `#FFFFFF` | Maximum-clarity cards, focus states, and high-contrast text |

- **Architectural Symmetry & Arch Motifs**: Visual geometry draws from courtyard colonnades and mihrab archways.
- **Subtle Arabesque Background Patterns**: Seamless SVG geometric watermarks add depth without visual noise.
- **Editorial Typography**: Pairing serif headings (`Playfair Display`, `Cinzel`) with clean modern sans-serif (`Plus Jakarta Sans`) for exceptional legibility.

---

## 🔍 6. Deep Dive: Worldwide Search Architecture

Meeqat.io employs a multi-tiered search architecture designed to prevent lookup failures:

```
                  User Search Input
                         │
        ┌────────────────┴────────────────┐
        ▼                                 ▼
1. Preloaded Countries Data        2. Debounced Photon API
   (REST Countries v3.1)              (OpenStreetMap)
        │                                 │
        ▼                                 ▼
Country / Capital Match?          Worldwide City Match?
  (e.g., "China" -> Beijing)        (e.g., "Shanghai", "São Paulo")
        │                                 │
        └────────────────┬────────────────┘
                         ▼
             Selected Location / Coords
                         │
        ┌────────────────┴────────────────┐
        ▼                                 ▼
Aladhan Coordinates API           Aladhan City / Country API
(timings?lat=...&lng=...)         (timingsByCity?city=...&country=...)
        │                                 │
        └────────────────┬────────────────┘
                         ▼ (Fallback if needed)
             Aladhan timingsByAddress
```

1. **REST Countries v3.1**: On initialization, `https://restcountries.com/v3.1/all?fields=name,capital,cca2,flags,latlng` is fetched once and stored in React state.
2. **OpenStreetMap Photon Autocomplete**: When the user enters 2 or more characters, a 350ms debounced request queries `https://photon.komoot.io/api/?q={query}&lang=en&limit=8`. Outdated requests are automatically cancelled via `AbortController`.
3. **Country-Only Search Handling**: When a country is searched (e.g. *China*, *Pakistan*, *Japan*, *Brazil*), Meeqat.io automatically uses its official capital city (*Beijing*, *Islamabad*, *Tokyo*, *Brasília*) and displays an informational disclaimer indicating that timings represent the capital city.
4. **Resilient Address Fallback**: If a custom query is entered without selecting from the dropdown, Meeqat.io queries `https://api.aladhan.com/v1/timingsByAddress?address={query}&method={method}&school={school}` with automatic retry logic.

---

## ⚖️ 7. Calculation Methods & Juristic Settings

Meeqat.io strictly separates the astronomical calculation convention from the Asr shadow-length jurisprudence:

### A. Calculation Methods (`method` parameter)
1. **Umm al-Qura University, Makkah (Method 4 - Default)**: Standard for Saudi Arabia and the Arabian Peninsula.
2. **University of Islamic Sciences, Karachi (Method 1)**: Standard for Pakistan, India, Bangladesh, and Afghanistan.
3. **Islamic Society of North America - ISNA (Method 2)**: Standard across the United States and Canada.
4. **Muslim World League - MWL (Method 3)**: Standard across Europe, the Far East, and parts of the Americas.
5. **Egyptian General Authority of Survey (Method 5)**: Standard for Egypt, Africa, Syria, and Lebanon.

### B. Asr Juristic School (`school` parameter)
- **Shafi, Maliki, Hanbali (School 0 - Standard)**: Shadow length equals object length ($1\times$).
- **Hanafi (School 1)**: Shadow length equals twice the object length ($2\times$).

---

## 🛠️ 8. Technology Stack

- **Runtime & Language**: React 19.3 (Pure JSX, clean modern hooks, strict ESLint)
- **Bundler & Build Tool**: Vite 8.3 with Hot Module Replacement (HMR)
- **CSS Framework**: Tailwind CSS 3.4 with custom `@layer` extensions, animations, and typography
- **Typography**: `Playfair Display`, `Cinzel`, and `Plus Jakarta Sans` via Google Fonts
- **Icons**: Lucide React (Compass, Sunrise, Sun, Sunset, Moon, Sparkles, Navigation, Scale, etc.)
- **External Web APIs**:
  - [Aladhan REST API v1](https://aladhan.com/prayer-times-api) (Astronomical Salah calculations)
  - [REST Countries v3.1](https://restcountries.com/) (Global countries, capitals, and ISO metadata)
  - [OpenStreetMap Photon API](https://photon.komoot.io/) (Worldwide geocoding and city search)

---

## 📂 9. Project Folder Structure

```text
Meeqat.io/
├── public/                 # Static assets & routing rules
│   ├── assets/             # Curated, high-resolution Islamic architectural photography
│   │   ├── hero-architecture.jpg   # Mosque courtyard at twilight with ambient lighting
│   │   ├── city-makkah.jpg         # The Holy Kaaba & Masjid al-Haram
│   │   ├── city-madinah.jpg        # Al-Masjid an-Nabawi with iconic Green Dome & minarets
│   │   ├── city-islamabad.jpg      # Faisal Mosque white tent architecture against Margalla Hills
│   │   ├── city-london.jpg         # London historic skyline & Islamic cultural heritage
│   │   ├── city-istanbul.jpg       # Blue Mosque & Sultanahmet monumental domes
│   │   ├── city-tokyo.jpg          # Tokyo Camii Ottoman-style minarets & skyline
│   │   ├── precision-astrolabe.jpg # Traditional Islamic brass astrolabe at golden sunset solar horizon
│   │   ├── qibla-kaaba.jpg         # Sacred Kaaba orientation & golden calligraphy door
│   │   ├── duas-quran.jpg          # Illuminated Holy Quran calligraphy manuscript
│   │   └── about-arches.jpg        # Classical Islamic arches, marble pillars & daylight
│   ├── favicon.svg         # SVG brand compass icon
│   ├── icons.svg           # Brand iconography
│   └── _redirects          # Netlify SPA routing fallback rule
├── qa-screenshots/         # Verified end-to-end browser QA screenshots
│   ├── 01-cinematic-hero.png       # Cinematic architectural hero with ambient particles & CTAs
│   ├── 02-world-timings.png        # 6 global city photographic cards with live timezone clocks
│   ├── 03-astronomical-precision.png # Astrolabe photography, Fiqh angles & interactive solar cycle
│   ├── 04-qibla-section.png        # Kaaba architectural photography & real-time compass bearing
│   ├── 05-daily-duas.png           # Illuminated Quran manuscript banner & curated prayer cards
│   ├── 06-about-meeqat.png         # Editorial asymmetric layout with arches photography & credits
│   ├── 07-mobile-homepage.png      # Mobile responsive 390px viewport verification
│   ├── 04-signin-modal.png         # Split-screen luxury authentication modal
│   ├── 05-dashboard-full.png       # Complete interactive prayer timings dashboard
│   └── qa-results.json             # Automated QA test run results
├── src/
│   ├── data/
│   │   └── countries.json  # Comprehensive ISO dataset of 250+ countries & capitals
│   ├── App.jsx             # Master application: Landing, Dashboard, Modals & Logic
│   ├── index.css           # Tailwind directives, metallic gradients, arabesque patterns
│   ├── main.jsx            # React 19 application mount point
│   ├── App.css             # Supplementary component styles
│   └── assets/             # Bundled static resources
├── index.html              # HTML5 entry with Google Font preconnects & SEO tags
├── tailwind.config.js      # Custom theme colors, shadows, and keyframe animations
├── vite.config.js          # Vite configuration with explicit host & port settings
├── vercel.json             # Vercel SPA routing rewrite rules
├── eslint.config.js        # Strict ESLint configuration
├── package.json            # Project dependencies & build scripts
└── README.md               # Executive project documentation
```

---

## 📸 10. Visual QA & Verification Gallery

The application was validated via automated headless Chrome runs across desktop, tablet, and mobile breakpoints:

| View | Screenshot Asset | Visual Characteristics & Verified Features |
| :--- | :--- | :--- |
| **Cinematic Hero** | `qa-screenshots/01-cinematic-hero.png` | Atmospheric mosque courtyard photography, golden ambient particles, dual CTAs (*"Open Prayer Times"*, *"Explore Global Cities"*), and hero feature badges |
| **World Prayer Times** | `qa-screenshots/02-world-timings.png` | 6 photographic landmark cards (Makkah, Madinah, Islamabad, London, Istanbul, Tokyo) with live IANA timezone clocks and one-click launch |
| **Astronomical Precision** | `qa-screenshots/03-astronomical-precision.png` | Traditional brass astrolabe photography frame, solar zenith angle explanation (18° Fajr / 17.5° Isha), Hanafi vs Shafi shadow ratios, and interactive solar cycle widget |
| **Sacred Qibla Alignment** | `qa-screenshots/04-qibla-section.png` | Sacred Kaaba architectural photography, real-time calculated bearing angle (`qiblaAngle`), exact Kaaba coordinates (`21.4225° N, 39.8262° E`), and rotating needle compass |
| **Daily Duas & Supplications** | `qa-screenshots/05-daily-duas.png` | Illuminated Quran calligraphy manuscript banner featuring Surah Ghafir (40:60), 3 editorial dua cards with Arabic script, transliteration, and translation, plus full library modal |
| **About Meeqat & Heritage** | `qa-screenshots/06-about-meeqat.png` | Architectural colonnade arches photography, Quranic verse (4:103), platform metrics (250+ Countries, Sub-second Precision, 100% Ad-Free), and `@Azka786-ui` / `QuantumLogicsLabs` credits |
| **Mobile Experience** | `qa-screenshots/07-mobile-homepage.png` | Responsive 390px mobile viewport verification with fluid typography, responsive card grids, and zero horizontal scroll |
| **Sign-In Modal** | `qa-screenshots/04-signin-modal.png` | Luxury split-screen authentication modal with architectural photography on the left and personalization input on the right |
| **Main Dashboard** | `qa-screenshots/05-dashboard-full.png` | 3-column status banner, live IANA clock, next-prayer countdown, 5 prayer cards, and floating Sunrise badge |

---

## 💻 11. Installation & Local Development

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm** (comes with Node) or `pnpm` / `yarn`

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Azka786-ui/meeqat.io.git
   cd meeqat.io
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open **[http://localhost:5173/](http://localhost:5173/)** (or the port displayed in your terminal).

4. **Run static analysis & production build:**
   ```bash
   npm run lint
   npm run build
   ```

### Environment Variables
- **None required**: All APIs used by Meeqat.io (Aladhan, Photon) are open-access public endpoints, backed by our bundled 250-country ISO dataset. No private API keys or `.env` configuration files are needed.

---

## 🚀 12. Deployment Guide (Vercel & Netlify)

Meeqat.io is 100% production-ready for instant zero-configuration deployment to leading static hosting providers:

### Deploy to Vercel
1. Import the repository into the [Vercel Dashboard](https://vercel.com/new).
2. Configure project settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Single-Page Application rewrites are pre-configured in [`vercel.json`](file:///c:/Users/Brotherhood/Meeqat.io/vercel.json).
4. Click **Deploy**.

### Deploy to Netlify
1. Connect the repository in the [Netlify Dashboard](https://app.netlify.com/start).
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. Client-side routing fallback is pre-configured in [`public/_redirects`](file:///c:/Users/Brotherhood/Meeqat.io/public/_redirects).
4. Click **Deploy Site**.

---

## 🔮 13. Future Roadmap

- [ ] **Custom Audio Adhan Playback**: Selectable authentic adhans (Makkah, Madinah, Al-Aqsa, Istanbul) with volume control.
- [ ] **Monthly Timings Table Export**: Downloadable monthly PDF/CSV prayer calendars for any city.
- [ ] **PWA Offline Service Worker**: Cache astronomical schedules locally for offline usage during flights or remote travel.
- [ ] **Local Masjid Community Sync**: Integration with local mosque timetable feeds via open API standards.

---

## 👤 14. Authorship & Acknowledgments

- **Lead Developer & Designer**: **[@Azka786-ui](https://github.com/Azka786-ui)**
- **Organization**: **`QuantumLogicsLabs`**
- **Data & Service Acknowledgments**:
  - [Aladhan API](https://aladhan.com/) for reliable astronomical Salah computation.
  - [REST Countries](https://restcountries.com/) for sovereign country boundary and capital metadata.
  - [OpenStreetMap](https://www.openstreetmap.org/) & [Komoot Photon](https://photon.komoot.io/) for worldwide city geocoding.

---

<p align="center">
  <b>Meeqat.io</b> • <i>Precision in Timing, Peace in Worship.</i><br>
  <sub>Designed and engineered under QuantumLogicsLabs.</sub>
</p>
