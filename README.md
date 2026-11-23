# Meeqat.io (مِيْقَات) 🕋✨
### *Spiritual Precision & Global Islamic Prayer Engine*

[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![REST Countries API](https://img.shields.io/badge/REST_Countries-v3.1-008080?style=flat-square)](https://restcountries.com/)
[![Aladhan API](https://img.shields.io/badge/Aladhan_API-v1-059669?style=flat-square)](https://aladhan.com/prayer-times-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg?style=flat-square)](LICENSE)

> Built with care by **[@Azka786-ui](https://github.com/Azka786-ui)** under **`QuantumLogicsLabs`**.

---

## 🌟 1. Project Vision & The Meaning of "Meeqat"

In the Arabic language and Islamic jurisprudence, **Meeqat (مِيْقَات)** denotes the *divinely decreed boundary of time and space*. It embodies the sacred milestones established for worship—both the designated coordinates where pilgrims enter Ihram for Hajj, and the appointed astronomical intervals for the five daily prayers:

> *"Indeed, prayer has been decreed upon the believers at specified times."*  
> — **Surah An-Nisa (4:103)**

**Meeqat.io** was engineered to bring centuries of celestial calculation and fiqh scholarship into a modern, distraction-free, high-end digital experience. Whether a traveler is in Tokyo, a resident is in Makkah, or a remote worker is in São Paulo, Meeqat.io guarantees split-second prayer precision, live local clock synchronization, and continuous Qibla alignment with zero invasive tracking or advertisements.

---

## 🚀 2. Core Features

### 🌍 A. Worldwide 250+ Countries & Capitals Autocomplete
- **Dynamic REST Countries Integration**: On initial load, Meeqat.io queries the REST Countries API (`https://restcountries.com/v3.1/all`) to dynamically populate all 250+ world nations, territories, and capitals with official flag emojis and geographic coordinates.
- **Resilient Fallback Search**: If a user enters any custom city or country name (e.g., *"China"*, *"Shanghai"*, *"Reykjavik"*, or *"São Paulo"*) without picking from the suggestions list, Meeqat.io executes a direct address query to `api.aladhan.com/v1/timingsByAddress` with automatic error recovery, guaranteeing no valid global location ever yields an error.

### ⏱️ B. Local City Timezone Clock & Dynamic Countdown
- **Second-by-Second Ticking Clock**: Synchronized directly with the target city's exact IANA timezone (`meta.timezone`) using JavaScript's native `Intl.DateTimeFormat`.
- **Live Next-Prayer Countdown**: Real-time counter calculating the remaining hours, minutes, and seconds (`XXh YYm ZZs`) until the next upcoming Salah, with dynamic day-crossing rollover (e.g., from Isha to the next morning's Fajr).

### 🕌 C. 5 Prayer Cards Grid + Floating Sunrise Pill
- Displays **Fajr, Dhuhr, Asr, Maghrib, and Isha** in 12-hour AM/PM and 24-hour formats alongside authentic Arabic calligraphy subtitles (*الفجر, الظهر, العصر, المغرب, العشاء*).
- **Dynamic Upcoming Highlight**: Highlights the current upcoming prayer with an emerald glow border, ambient shadow, and an animated amber **UPCOMING** badge.
- **Solar Zenith Connector**: Displays the floating **Sunrise (Shuruq / الشروق)** marker between Fajr and Dhuhr.

### ⚖️ D. Multi-Fiqh Calculation Methodologies
Support for the 5 most respected international astronomical calculation standards:
1. **Umm al-Qura University, Makkah** (Default)
2. **University of Islamic Sciences, Karachi** (Hanafi standard)
3. **Islamic Society of North America (ISNA)**
4. **Muslim World League (MWL)**
5. **Egyptian General Authority of Survey**

### 📍 E. One-Tap GPS Auto-Discovery
- Leverages the browser's `navigator.geolocation` API with high-accuracy GPS coordinates to instantly retrieve prayer schedules for the user's exact physical coordinates wherever they travel.

### 🧭 F. Interactive Qibla Compass
- Real-time trigonometric Great Circle bearing formula calculation from the active city's latitude/longitude to the Holy Kaaba in Makkah (`21.4225° N, 39.8262° E`), rendered on an interactive visual compass needle.

### 📖 G. Curated Daily Duas
- Handpicked authentic supplications with pristine Arabic typography, English translation, and transliteration for daily spiritual remembrance.

### 👑 H. VIP Luxury Islamic Tech Aesthetic
- **Atmospheric Palette**: Deep forest emerald (`#06281E`), warm champagne gold (`#D4AF37`), and soft ivory (`#FAF7F0`).
- **Cinematic Experience**: Looping ambient Grand Mosque video background with smooth Ken Burns slow-zoom animation, dark emerald overlay, and floating golden dust particle animations.
- **Glassmorphic Personalization**: Fast guest access or custom name sign-in, welcoming users with personalized greetings (e.g., *"Assalamu Alaikum, [Name]"*).

---

## 🛠️ 3. Tech Stack & Architecture

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) |
| **Styling & Design** | [Tailwind CSS 3.4](https://tailwindcss.com/) with Custom Ambient Mesh Gradients |
| **Icons** | [Lucide React](https://lucide.dev/) (Compass, Sunrise, Moon, Sun, Sparkles, Navigation, etc.) |
| **Typography** | `Playfair Display`, `Cinzel`, `Plus Jakarta Sans` via Google Fonts |
| **Astronomical Calculations** | [Aladhan REST API v1](https://aladhan.com/prayer-times-api) |
| **Geographic Callsets** | [REST Countries v3.1](https://restcountries.com/) |
| **Code Quality** | ESLint 10, PostCSS, Autoprefixer |

---

## 📂 4. Project Directory Structure

```text
Meeqat.io/
├── public/                 # Static assets & web manifests
├── src/
│   ├── App.jsx             # Core application (Landing, Dashboard, Modals, State)
│   ├── index.css           # Tailwind base, custom animations, metallic gold gradients
│   ├── main.jsx            # React root mount
│   └── assets/             # Branding imagery
├── index.html              # HTML5 entry with luxury typography preconnects
├── tailwind.config.js      # Custom theme colors, keyframe animations, glass shadows
├── vite.config.js          # Vite bundler configuration & dev server options
├── eslint.config.js        # Strict code quality rules
├── package.json            # Dependencies & build scripts
└── README.md               # Executive project documentation
```

---

## 💻 5. Local Setup & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm** / **yarn**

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
   Open [http://localhost:5173/](http://localhost:5173/) (or the port specified in terminal) in your browser.

4. **Verify code quality & production build:**
   ```bash
   npm run lint
   npm run build
   ```

---

## 🔒 6. Privacy & Open Access Guarantee

- **No Cookies / Tracking**: Meeqat.io does not store user data or track sessions.
- **Client-Side Processing**: All time calculations and compass bearings are calculated locally within the client's browser runtime.
- **Free for the Ummah**: 100% free and open-source under the MIT License.

---

## 👤 7. Authorship & Acknowledgments

- **Creator & Lead Developer**: [@Azka786-ui](https://github.com/Azka786-ui)
- **Organization**: **QuantumLogicsLabs**
- **Data Providers**:
  - Special thanks to [Aladhan API](https://aladhan.com/) for astronomical prayer time computation.
  - Special thanks to [REST Countries](https://restcountries.com/) for open-access worldwide nation coordinates.

---

<p align="center">
  <b>Meeqat.io</b> • <i>Precision in Timing, Peace in Worship.</i>
</p>
