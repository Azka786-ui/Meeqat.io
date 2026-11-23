import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Compass,
  MapPin,
  Clock,
  Search,
  X,
  Sunrise,
  Sun,
  SunMedium,
  Sunset,
  Moon,
  Sparkles,
  Navigation,
  Calendar,
  Globe,
  RefreshCw,
  AlertCircle,
  Check,
  Share2,
  SlidersHorizontal,
  ArrowRight,
  ArrowLeft,
  User,
  LogIn,
  BookOpen,
  Award,
  Layers,
  ChevronRight,
  Heart
} from 'lucide-react';

// Curated Major Global Cities for instant default suggestions
const MAJOR_CITIES = [
  { city: 'Makkah', country: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East' },
  { city: 'Madinah', country: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East' },
  { city: 'Riyadh', country: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East' },
  { city: 'Jeddah', country: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East' },
  { city: 'Islamabad', country: 'Pakistan', flag: '🇵🇰', region: 'South Asia' },
  { city: 'Karachi', country: 'Pakistan', flag: '🇵🇰', region: 'South Asia' },
  { city: 'Lahore', country: 'Pakistan', flag: '🇵🇰', region: 'South Asia' },
  { city: 'Peshawar', country: 'Pakistan', flag: '🇵🇰', region: 'South Asia' },
  { city: 'Dubai', country: 'United Arab Emirates', flag: '🇦🇪', region: 'Middle East' },
  { city: 'Abu Dhabi', country: 'United Arab Emirates', flag: '🇦🇪', region: 'Middle East' },
  { city: 'Doha', country: 'Qatar', flag: '🇶🇦', region: 'Middle East' },
  { city: 'Kuwait City', country: 'Kuwait', flag: '🇰🇼', region: 'Middle East' },
  { city: 'Manama', country: 'Bahrain', flag: '🇧🇭', region: 'Middle East' },
  { city: 'Muscat', country: 'Oman', flag: '🇴🇲', region: 'Middle East' },
  { city: 'Cairo', country: 'Egypt', flag: '🇪🇬', region: 'North Africa' },
  { city: 'Alexandria', country: 'Egypt', flag: '🇪🇬', region: 'North Africa' },
  { city: 'Istanbul', country: 'Turkey', flag: '🇹🇷', region: 'Eurasia' },
  { city: 'Ankara', country: 'Turkey', flag: '🇹🇷', region: 'Eurasia' },
  { city: 'London', country: 'United Kingdom', flag: '🇬🇧', region: 'Europe' },
  { city: 'Birmingham', country: 'United Kingdom', flag: '🇬🇧', region: 'Europe' },
  { city: 'Manchester', country: 'United Kingdom', flag: '🇬🇧', region: 'Europe' },
  { city: 'New York', country: 'United States', flag: '🇺🇸', region: 'North America' },
  { city: 'Chicago', country: 'United States', flag: '🇺🇸', region: 'North America' },
  { city: 'Los Angeles', country: 'United States', flag: '🇺🇸', region: 'North America' },
  { city: 'Houston', country: 'United States', flag: '🇺🇸', region: 'North America' },
  { city: 'Toronto', country: 'Canada', flag: '🇨🇦', region: 'North America' },
  { city: 'Vancouver', country: 'Canada', flag: '🇨🇦', region: 'North America' },
  { city: 'Montreal', country: 'Canada', flag: '🇨🇦', region: 'North America' },
  { city: 'Kuala Lumpur', country: 'Malaysia', flag: '🇲🇾', region: 'Southeast Asia' },
  { city: 'Jakarta', country: 'Indonesia', flag: '🇮🇩', region: 'Southeast Asia' },
  { city: 'Surabaya', country: 'Indonesia', flag: '🇮🇩', region: 'Southeast Asia' },
  { city: 'Tokyo', country: 'Japan', flag: '🇯🇵', region: 'East Asia' },
  { city: 'Osaka', country: 'Japan', flag: '🇯🇵', region: 'East Asia' },
  { city: 'Berlin', country: 'Germany', flag: '🇩🇪', region: 'Europe' },
  { city: 'Frankfurt', country: 'Germany', flag: '🇩🇪', region: 'Europe' },
  { city: 'Paris', country: 'France', flag: '🇫🇷', region: 'Europe' },
  { city: 'Amsterdam', country: 'Netherlands', flag: '🇳🇱', region: 'Europe' },
  { city: 'Sydney', country: 'Australia', flag: '🇦🇺', region: 'Oceania' },
  { city: 'Melbourne', country: 'Australia', flag: '🇦🇺', region: 'Oceania' },
  { city: 'Dhaka', country: 'Bangladesh', flag: '🇧🇩', region: 'South Asia' },
  { city: 'Singapore', country: 'Singapore', flag: '🇸🇬', region: 'Southeast Asia' },
  { city: 'Sarajevo', country: 'Bosnia and Herzegovina', flag: '🇧🇦', region: 'Europe' },
  { city: 'Casablanca', country: 'Morocco', flag: '🇲🇦', region: 'North Africa' },
  { city: 'Tashkent', country: 'Uzbekistan', flag: '🇺🇿', region: 'Central Asia' },
  { city: 'Baku', country: 'Azerbaijan', flag: '🇦🇿', region: 'Caucasus' }
];

// Quick popular cities listed at bottom of dashboard
const POPULAR_CITIES = [
  { city: 'Makkah', country: 'Saudi Arabia', flag: '🇸🇦' },
  { city: 'Madinah', country: 'Saudi Arabia', flag: '🇸🇦' },
  { city: 'Islamabad', country: 'Pakistan', flag: '🇵🇰' },
  { city: 'London', country: 'United Kingdom', flag: '🇬🇧' },
  { city: 'Istanbul', country: 'Turkey', flag: '🇹🇷' },
  { city: 'Tokyo', country: 'Japan', flag: '🇯🇵' },
];

// Calculation methods supported by Aladhan API
const CALCULATION_METHODS = [
  { id: 4, name: 'Umm al-Qura / Makkah', short: 'Umm al-Qura' },
  { id: 1, name: 'Hanafi / Karachi', short: 'Karachi (Hanafi)' },
  { id: 2, name: 'ISNA / North America', short: 'ISNA (North America)' },
  { id: 3, name: 'Muslim World League', short: 'Muslim World League' },
  { id: 5, name: 'Egyptian General Authority', short: 'Egyptian Authority' },
];

// Prayer definitions
const PRAYER_DETAILS = [
  {
    key: 'Fajr',
    name: 'Fajr',
    arabic: 'الفجر',
    icon: Sunrise,
    description: 'Dawn prayer before sunrise'
  },
  {
    key: 'Dhuhr',
    name: 'Dhuhr',
    arabic: 'الظهر',
    icon: Sun,
    description: 'Noon prayer after zenith'
  },
  {
    key: 'Asr',
    name: 'Asr',
    arabic: 'العصر',
    icon: SunMedium,
    description: 'Afternoon prayer'
  },
  {
    key: 'Maghrib',
    name: 'Maghrib',
    arabic: 'المغرب',
    icon: Sunset,
    description: 'Dusk prayer right after sunset'
  },
  {
    key: 'Isha',
    name: 'Isha',
    arabic: 'العشاء',
    icon: Moon,
    description: 'Night prayer'
  }
];

// Curated Duas for the interactive modal
const CURATED_DUAS = [
  {
    title: 'Dua Before Salah (Opening)',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
    translation: 'Glory be to You, O Allah, and all praise is due to You, and blessed is Your name and high is Your majesty, and there is none worthy of worship but You.'
  },
  {
    title: 'Dua for Guidance & Firm Faith',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    translation: 'O Turner of the hearts, keep my heart firm upon Your religion.'
  },
  {
    title: 'Dua When Exiting the Home',
    arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    translation: 'In the name of Allah, I place my trust in Allah; there is no power and no strength except with Allah.'
  }
];

// Default fallback data for Makkah in case network or offline
const DEFAULT_PRAYER_DATA = {
  timings: {
    Fajr: '05:18',
    Sunrise: '06:36',
    Dhuhr: '12:18',
    Asr: '15:35',
    Sunset: '17:59',
    Maghrib: '17:59',
    Isha: '19:29',
    Imsak: '05:08',
    Midnight: '00:18',
  },
  date: {
    readable: '23 Nov 2026',
    hijri: {
      day: '14',
      month: { en: 'Jumādá al-ākhirah', ar: 'جُمَادَى الآخِرَة' },
      year: '1448',
      designation: { abbreviated: 'AH' },
    },
    gregorian: {
      weekday: { en: 'Monday' },
      day: '23',
      month: { en: 'November' },
      year: '2026',
    }
  },
  meta: {
    timezone: 'Asia/Riyadh',
    method: { id: 4, name: 'Umm Al-Qura University, Makkah' },
    latitude: 21.4225,
    longitude: 39.8262
  }
};

export default function App() {
  // Navigation & View Mode: 'landing' or 'dashboard'
  const [currentView, setCurrentView] = useState('landing');

  // Worldwide 250+ Countries & Capitals loaded dynamically from REST Countries API
  const [worldwideCountries, setWorldwideCountries] = useState([]);

  // User Authentication State
  const [user, setUser] = useState({
    name: '',
    email: '',
    isLoggedIn: false,
    isGuest: true
  });
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [inputName, setInputName] = useState('');
  const [inputEmail, setInputEmail] = useState('');

  // Interactive Feature Modals
  const [isQiblaModalOpen, setIsQiblaModalOpen] = useState(false);
  const [isDuaModalOpen, setIsDuaModalOpen] = useState(false);

  // Prayer Dashboard State
  const [selectedLocation, setSelectedLocation] = useState({
    city: 'Makkah',
    country: 'Saudi Arabia',
    displayName: 'Makkah, Saudi Arabia',
    coords: null
  });
  const [method, setMethod] = useState(4);
  const [prayerData, setPrayerData] = useState(DEFAULT_PRAYER_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [geoLocating, setGeoLocating] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const searchContainerRef = useRef(null);

  // Live ticking state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Load all 250 countries & capitals on mount
  useEffect(() => {
    let isMounted = true;
    async function loadWorldwideCountries() {
      try {
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,latlng,flag');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && Array.isArray(data)) {
          const formatted = data
            .filter(item => item.name?.common)
            .map(item => {
              const country = item.name.common;
              const capital = (item.capital && item.capital.length > 0) ? item.capital[0] : country;
              const hasCoords = item.latlng && item.latlng.length >= 2;
              return {
                city: capital,
                country: country,
                flag: item.flag || '🌍',
                region: country,
                coords: hasCoords ? { lat: item.latlng[0], lng: item.latlng[1] } : null
              };
            })
            .sort((a, b) => a.country.localeCompare(b.country));
          setWorldwideCountries(formatted);
        }
      } catch (err) {
        console.warn('REST Countries API unreachable, fallback to default major cities:', err);
      }
    }
    loadWorldwideCountries();
    return () => {
      isMounted = false;
    };
  }, []);

  // Merge major cities and worldwide countries for rich search autocomplete
  const allLocations = useMemo(() => {
    if (worldwideCountries.length === 0) return MAJOR_CITIES;
    const majorCityKeys = new Set(MAJOR_CITIES.map(c => `${c.city.toLowerCase()}|${c.country.toLowerCase()}`));
    const additional = worldwideCountries.filter(
      c => !majorCityKeys.has(`${c.city.toLowerCase()}|${c.country.toLowerCase()}`) &&
           !majorCityKeys.has(`${c.country.toLowerCase()}|${c.country.toLowerCase()}`)
    );
    return [...MAJOR_CITIES, ...additional];
  }, [worldwideCountries]);

  // Close search suggestions on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch Prayer Times when selectedLocation or method changes
  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        let url = '';
        if (selectedLocation.coords) {
          url = `https://api.aladhan.com/v1/timings?latitude=${selectedLocation.coords.lat}&longitude=${selectedLocation.coords.lng}&method=${method}`;
        } else if (selectedLocation.country) {
          const cleanCity = encodeURIComponent(selectedLocation.city.trim());
          const cleanCountry = encodeURIComponent(selectedLocation.country.trim());
          url = `https://api.aladhan.com/v1/timingsByCity?city=${cleanCity}&country=${cleanCountry}&method=${method}`;
        } else {
          const cleanAddress = encodeURIComponent(selectedLocation.city.trim());
          url = `https://api.aladhan.com/v1/timingsByAddress?address=${cleanAddress}&method=${method}`;
        }

        let response = await fetch(url);

        // Seamless fallback to timingsByAddress if timingsByCity returned non-ok
        if (!response.ok && selectedLocation.country) {
          const fallbackAddress = encodeURIComponent(`${selectedLocation.city}, ${selectedLocation.country}`);
          const fallbackUrl = `https://api.aladhan.com/v1/timingsByAddress?address=${fallbackAddress}&method=${method}`;
          const fallbackRes = await fetch(fallbackUrl);
          if (fallbackRes.ok) {
            response = fallbackRes;
          }
        }

        if (!response.ok) {
          throw new Error(`Location "${selectedLocation.displayName || selectedLocation.city}" could not be resolved.`);
        }

        const json = await response.json();
        if (active && json.code === 200 && json.data) {
          setPrayerData(json.data);
        } else if (active) {
          throw new Error(json.data || 'Failed to fetch prayer data');
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to connect to prayer times service.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [selectedLocation, method]);

  // Handle Geolocation
  const handleMyLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setGeoLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setSelectedLocation({
          city: 'My Location',
          country: `Lat: ${lat.toFixed(2)}°, Lng: ${lng.toFixed(2)}°`,
          displayName: 'Current GPS Location',
          coords: { lat, lng }
        });
        setGeoLocating(false);
      },
      () => {
        setGeoLocating(false);
        setError('Location access was denied or timed out. Please allow location access or select a city.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Filtered City & Country Suggestions (supports 250+ countries)
  const filteredSuggestions = useMemo(() => {
    if (!searchQuery.trim()) {
      return allLocations.slice(0, 12);
    }
    const q = searchQuery.toLowerCase().trim();
    return allLocations.filter(
      item => item.city.toLowerCase().includes(q) || item.country.toLowerCase().includes(q)
    ).slice(0, 30);
  }, [searchQuery, allLocations]);

  // Execute Search for custom or selected city
  const handleSelectCity = (cityItem) => {
    setSelectedLocation({
      city: cityItem.city,
      country: cityItem.country,
      displayName: cityItem.city === cityItem.country ? cityItem.country : `${cityItem.city}, ${cityItem.country}`,
      coords: cityItem.coords || null
    });
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  const handleCustomSearchSubmit = (e) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setIsSearchFocused(false);
    setSearchQuery('');

    const qLower = query.toLowerCase();

    // Check if query matches any known country or capital
    const found = allLocations.find(
      c => c.city.toLowerCase() === qLower || c.country.toLowerCase() === qLower || `${c.city}, ${c.country}`.toLowerCase() === qLower
    );

    if (found) {
      setSelectedLocation({
        city: found.city,
        country: found.country,
        displayName: found.city === found.country ? found.country : `${found.city}, ${found.country}`,
        coords: found.coords || null
      });
      return;
    }

    if (query.includes(',')) {
      const parts = query.split(',').map(s => s.trim());
      setSelectedLocation({
        city: parts[0],
        country: parts[1] || '',
        displayName: query,
        coords: null
      });
    } else {
      setSelectedLocation({
        city: query,
        country: '',
        displayName: query,
        coords: null
      });
    }
  };

  // Convert "HH:MM" (e.g. "05:18") to 12-hour format
  const format12Hour = (timeStr) => {
    if (!timeStr) return '--:--';
    const clean = timeStr.trim().split(' ')[0];
    const [hStr, mStr] = clean.split(':');
    let h = parseInt(hStr, 10);
    const m = mStr || '00';
    if (isNaN(h)) return timeStr;
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h.toString().padStart(2, '0')}:${m} ${ampm}`;
  };

  // Calculate live local time for the city's timezone
  const timezone = prayerData?.meta?.timezone || 'UTC';
  
  const formattedLocalTime = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(currentTime);
    } catch {
      return currentTime.toLocaleTimeString();
    }
  }, [currentTime, timezone]);

  // Next Prayer & Countdown Calculations
  const nextPrayerInfo = useMemo(() => {
    if (!prayerData?.timings) {
      return { nextName: 'Fajr', hours: '00', minutes: '00', seconds: '00', totalSeconds: 0 };
    }

    try {
      let tzDate;
      try {
        const tzString = currentTime.toLocaleString('en-US', { timeZone: timezone });
        tzDate = new Date(tzString);
      } catch {
        tzDate = new Date();
      }

      const curHour = tzDate.getHours();
      const curMin = tzDate.getMinutes();
      const curSec = tzDate.getSeconds();
      const currentTotalSec = curHour * 3600 + curMin * 60 + curSec;

      const prayerKeys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
      const prayerSecondsList = prayerKeys.map(key => {
        const timeStr = prayerData.timings[key] || '00:00';
        const clean = timeStr.trim().split(' ')[0];
        const [h, m] = clean.split(':').map(Number);
        return {
          name: key,
          seconds: (h || 0) * 3600 + (m || 0) * 60
        };
      });

      let target = prayerSecondsList.find(p => p.seconds > currentTotalSec);
      let diffSec = 0;

      if (target) {
        diffSec = target.seconds - currentTotalSec;
      } else {
        target = prayerSecondsList[0];
        const secUntilMidnight = 86400 - currentTotalSec;
        diffSec = secUntilMidnight + target.seconds;
      }

      const h = Math.floor(diffSec / 3600);
      const m = Math.floor((diffSec % 3600) / 60);
      const s = diffSec % 60;

      return {
        nextName: target.name,
        hours: h.toString().padStart(2, '0'),
        minutes: m.toString().padStart(2, '0'),
        seconds: s.toString().padStart(2, '0'),
        totalSeconds: diffSec
      };
    } catch {
      return { nextName: 'Fajr', hours: '00', minutes: '00', seconds: '00', totalSeconds: 0 };
    }
  }, [prayerData, currentTime, timezone]);

  // Copy shareable link
  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  // Sign In Action
  const handleSignInSubmit = (e) => {
    if (e) e.preventDefault();
    const finalName = inputName.trim() || 'Brother';
    setUser({
      name: finalName,
      email: inputEmail.trim(),
      isLoggedIn: true,
      isGuest: false
    });
    setIsSignInModalOpen(false);
    setCurrentView('dashboard');
  };

  const handleContinueAsGuest = () => {
    setUser({
      name: 'Traveler',
      email: '',
      isLoggedIn: true,
      isGuest: true
    });
    setIsSignInModalOpen(false);
    setCurrentView('dashboard');
  };

  // Calculate approximate Qibla bearing from coordinates
  const qiblaAngle = useMemo(() => {
    const lat1 = (Number(prayerData?.meta?.latitude) || 21.4225) * (Math.PI / 180);
    const lon1 = (Number(prayerData?.meta?.longitude) || 39.8262) * (Math.PI / 180);
    const lat2 = 21.4225 * (Math.PI / 180); // Kaaba Latitude
    const lon2 = 39.8262 * (Math.PI / 180); // Kaaba Longitude

    const y = Math.sin(lon2 - lon1) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);
    let bearing = Math.atan2(y, x) * (180 / Math.PI);
    bearing = (bearing + 360) % 360;
    return Math.round(bearing);
  }, [prayerData]);

  // ==========================================
  // RENDER: LANDING PAGE VIEW
  // ==========================================
  if (currentView === 'landing') {
    return (
      <div className="min-h-screen bg-[#06281E] text-slate-100 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-900 relative overflow-x-hidden font-sans">
        {/* Floating Glass Navbar */}
        <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 transition-all">
          <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-amber-200/20 shadow-2xl">
            {/* Left: Brand */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-200 flex items-center justify-center text-[#06281E] shadow-lg shadow-amber-400/20">
                <Compass className="w-5 h-5 stroke-[2.4]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight font-serif text-white flex items-center gap-1.5">
                  Meeqat<span className="text-amber-400">.io</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-amber-200/70">
                  Spiritual Precision
                </span>
              </div>
            </div>

            {/* Center: Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-200">
              <a href="#hero" className="hover:text-amber-300 transition-colors">Home</a>
              <a href="#features" className="hover:text-amber-300 transition-colors">Features</a>
              <a href="#about" className="hover:text-amber-300 transition-colors">About</a>
              <button onClick={() => setIsQiblaModalOpen(true)} className="hover:text-amber-300 transition-colors flex items-center gap-1">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Qibla</span>
              </button>
              <button onClick={() => setIsDuaModalOpen(true)} className="hover:text-amber-300 transition-colors flex items-center gap-1">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Daily Duas</span>
              </button>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSignInModalOpen(true)}
                className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-amber-300 px-3 py-2 rounded-xl hover:bg-white/5 transition-all flex items-center gap-1.5"
              >
                <LogIn className="w-4 h-4 text-amber-400" />
                <span>Sign In</span>
              </button>

              <button
                onClick={() => setCurrentView('dashboard')}
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-[#06281E] text-xs sm:text-sm font-bold tracking-wide shadow-gold-glow hover:shadow-gold-hover transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <span>Launch App</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </header>

        {/* Cinematic Hero Section */}
        <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 pt-28 pb-16 overflow-hidden">
          {/* Looping ambient mosque video with Ken Burns slow-zoom and fallback image */}
          <div className="absolute inset-0 -z-20 overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=2000&q=85')` }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=2000&q=85"
              className="w-full h-full object-cover animate-ken-burns filter brightness-90 contrast-110"
            >
              <source
                src="https://assets.mixkit.co/videos/preview/mixkit-sunset-over-the-grand-mosque-42994-large.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          {/* Dark emerald-gold gradient tint overlay */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#06281E]/90 via-[#0A362A]/80 to-[#06281E]/95 backdrop-blur-[2px]" />

          {/* Floating golden dust particles */}
          <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-1/5 w-2 h-2 rounded-full bg-amber-400/60 blur-[1px] animate-float-particle" style={{ animationDelay: '0s' }} />
            <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-yellow-300/50 blur-[1px] animate-float-particle" style={{ animationDelay: '2s' }} />
            <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 rounded-full bg-amber-200/50 blur-[1px] animate-float-particle" style={{ animationDelay: '4s' }} />
            <div className="absolute top-2/3 right-1/5 w-1.5 h-1.5 rounded-full bg-amber-400/70 blur-[1px] animate-float-particle" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/6 left-2/3 w-2 h-2 rounded-full bg-yellow-200/60 blur-[1px] animate-float-particle" style={{ animationDelay: '3.5s' }} />
          </div>

          {/* Hero Content */}
          <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
            {/* Top Ornamental Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide mb-6 shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>THE MODERN MEQAT EXPERIENCE</span>
            </div>

            {/* Display Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-black tracking-tight text-white leading-[1.15] drop-shadow-md">
              Experience <br />
              <span className="text-gold-gradient italic font-serif">Spiritual Precision</span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-slate-200 max-w-2xl font-light leading-relaxed">
              Global prayer timings, directional Qibla alignment, and authentic daily guidance across 250+ countries crafted with astronomical precision and high-end aesthetic elegance.
            </p>

            {/* Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-[#06281E] font-bold text-sm sm:text-base tracking-wide shadow-gold-glow hover:shadow-gold-hover transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2.5"
              >
                <span>Launch Live Dashboard</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsSignInModalOpen(true)}
                className="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-amber-200/30 text-slate-100 font-semibold text-sm sm:text-base shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <User className="w-4 h-4 text-amber-300" />
                <span>Personalized Sign In</span>
              </button>
            </div>
          </div>

          {/* Bottom Hero Floating Feature Cards */}
          <div className="w-full max-w-6xl mx-auto mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
            {/* Card 1: Prayer Timings */}
            <div
              onClick={() => setCurrentView('dashboard')}
              className="p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-amber-200/20 hover:border-amber-400/50 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-gold-glow cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400/30 to-amber-200/10 border border-amber-300/30 flex items-center justify-center text-amber-300 mb-4 group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-serif text-white group-hover:text-amber-300 transition-colors">
                Prayer Timings
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed font-light">
                Accurate global Salah schedules, live ticking digital clocks, and dynamic countdowns covering all 250+ world countries and territories.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <span>Open Timings</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 2: Qibla Finder */}
            <div
              onClick={() => setIsQiblaModalOpen(true)}
              className="p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-amber-200/20 hover:border-amber-400/50 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-gold-glow cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-400/30 to-emerald-200/10 border border-emerald-300/30 flex items-center justify-center text-emerald-300 mb-4 group-hover:scale-110 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-serif text-white group-hover:text-amber-300 transition-colors">
                Qibla Finder
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed font-light">
                Instant directional bearing to the Holy Kaaba in Makkah calculated directly from any GPS coordinate.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <span>View Compass</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 3: Daily Duas */}
            <div
              onClick={() => setIsDuaModalOpen(true)}
              className="p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-amber-200/20 hover:border-amber-400/50 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-gold-glow cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-400/30 to-amber-200/10 border border-yellow-300/30 flex items-center justify-center text-yellow-300 mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-serif text-white group-hover:text-amber-300 transition-colors">
                Daily Duas
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed font-light">
                Authentic supplications with clear Arabic scripts, English transliteration, and spiritual benefits.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <span>Read Supplications</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              ENGINEERED FOR EXCELLENCE
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white mt-4">
              Astronomical Precision Meets Islamic Tradition
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base font-light">
              Meeqat.io leverages official astronomical calculation standards verified across major Islamic authorities worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
              <Layers className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 font-serif">5 Global Fiqhi Methods</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Seamlessly toggle between Umm al-Qura (Makkah), Karachi (Hanafi), ISNA (North America), Muslim World League, and Egyptian General Authority.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
              <Globe className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 font-serif">Worldwide 250+ Countries</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Instant autocomplete and timing calculations for all 250 countries and capitals via REST Countries and Aladhan APIs.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
              <Navigation className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 font-serif">Instant GPS Discovery</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                One-tap geolocation locks onto your coordinates wherever you travel across the globe without manual configuration.
              </p>
            </div>
          </div>
        </section>

        {/* About Section (Warm Ivory Contrast Background) */}
        <section id="about" className="bg-[#FAF7F0] text-slate-900 py-24 px-4 sm:px-6 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Stylized Islamic Arch Frame with Emerald & Gold Border */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] p-3 rounded-[3rem] bg-gradient-to-tr from-[#06281E] via-[#0A362A] to-amber-700/60 shadow-2xl">
                <div className="w-full h-full rounded-[2.5rem] bg-[#06281E] border-2 border-amber-400/40 p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-radial-gradient from-amber-400/10 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="mt-6">
                    <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 mx-auto mb-4">
                      <Compass className="w-8 h-8 stroke-[2.2]" />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-bold text-amber-300">
                      The Holy Sanctuary
                    </span>
                    <h3 className="text-2xl font-serif font-black text-white mt-1">
                      Makkah Al-Mukarramah
                    </h3>
                  </div>

                  <div className="py-6 border-y border-amber-300/20 w-full my-auto text-amber-100/90 text-sm font-light space-y-2">
                    <p className="font-serif italic text-lg text-amber-300">"Indeed, prayer has been decreed upon the believers at specified times."</p>
                    <p className="text-xs text-amber-200/60 font-sans tracking-wide">— Surah An-Nisa (4:103)</p>
                  </div>

                  <div className="mb-4">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400 text-[#06281E] text-xs font-extrabold tracking-wider">
                      PRIMARY MEQAT
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Vision & Overview */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06281E]/10 border border-[#06281E]/20 text-[#06281E] text-xs font-bold w-fit">
                <Award className="w-4 h-4 text-amber-600" />
                <span>ABOUT MEEQAT.IO</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#06281E] tracking-tight leading-tight">
                Designed for the Modern <br />
                <span className="text-amber-600">Global Muslim Ummah</span>
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                "Meeqat" (مِيْقَات) refers to the divine boundaries of time and location. Meeqat.io bridges century-old astronomical tradition with modern digital precision, giving you clean, distraction-free access to daily prayer timings wherever you are in the world.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-center">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#06281E] font-serif">250+</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Countries & Capitals</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#06281E] font-serif">5</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Fiqhi Jurisdictions</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#06281E] font-serif">100%</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Free & Privacy-First</div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="px-6 py-3.5 rounded-xl bg-[#06281E] hover:bg-[#0A362A] text-white font-bold text-sm tracking-wide shadow-lg transition-all flex items-center gap-2"
                >
                  <span>Explore Dashboard</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Landing Page Footer */}
        <footer className="w-full border-t border-white/10 py-10 bg-[#06281E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-400 text-[#06281E] flex items-center justify-center font-bold">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-serif font-bold text-white text-base">Meeqat.io</span>
              <span>• Spiritual Precision</span>
            </div>

            <p className="text-xs text-slate-400 flex items-center gap-1">
              Crafted by @Azka786-ui (QuantumLogicsLabs) for the global Muslim community • Powered by Aladhan & REST Countries APIs
            </p>

            <button
              onClick={() => setCurrentView('dashboard')}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200 underline"
            >
              Direct Dashboard Access →
            </button>
          </div>
        </footer>

        {/* ==================================================== */}
        {/* LUXURY GLASS SIGN-IN MODAL */}
        {/* ==================================================== */}
        {isSignInModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsSignInModalOpen(false);
            }}
          >
            <div className="w-full max-w-md rounded-3xl bg-[#06281E]/95 border border-amber-300/30 p-6 sm:p-8 shadow-2xl relative text-white">
              {/* Close Button */}
              <button
                onClick={() => setIsSignInModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 mx-auto mb-3">
                  <User className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">
                  Welcome to Meeqat.io
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Enter your name for a personalized prayer experience.
                </p>
              </div>

              <form onSubmit={handleSignInSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={inputName}
                    onChange={(e) => setInputName(e.target.value)}
                    placeholder="e.g., Tariq or Aisha"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={inputEmail}
                    onChange={(e) => setInputEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-[#06281E] font-bold text-sm tracking-wide shadow-gold-glow hover:shadow-gold-hover transition-all active:scale-98"
                >
                  Enter Dashboard
                </button>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-white/15"></div>
                  <span className="flex-shrink mx-3 text-[11px] text-slate-400 uppercase tracking-widest">Or</span>
                  <div className="flex-grow border-t border-white/15"></div>
                </div>

                <button
                  type="button"
                  onClick={handleContinueAsGuest}
                  className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 text-xs sm:text-sm font-semibold transition-all"
                >
                  Continue as Guest
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* INTERACTIVE QIBLA MODAL */}
        {/* ==================================================== */}
        {isQiblaModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsQiblaModalOpen(false);
            }}
          >
            <div className="w-full max-w-md rounded-3xl bg-[#06281E] border border-amber-300/30 p-6 sm:p-8 text-white relative text-center">
              <button
                onClick={() => setIsQiblaModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 mx-auto mb-3">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">Qibla Direction</h3>
              <p className="text-xs text-slate-300 mt-1">
                Direction to the Holy Kaaba from {selectedLocation.displayName || selectedLocation.city}
              </p>

              {/* Compass Graphic */}
              <div className="my-8 relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-2 border-amber-400/40 bg-white/5 shadow-inner">
                <div className="absolute top-2 text-xs font-bold text-amber-300">N</div>
                <div className="absolute bottom-2 text-xs font-bold text-slate-400">S</div>
                <div className="absolute left-2 text-xs font-bold text-slate-400">W</div>
                <div className="absolute right-2 text-xs font-bold text-slate-400">E</div>
                
                {/* Needle */}
                <div
                  className="w-1 h-36 bg-transparent relative flex flex-col justify-between items-center transition-transform duration-700 ease-out"
                  style={{ transform: `rotate(${qiblaAngle}deg)` }}
                >
                  <div className="w-3 h-14 bg-gradient-to-t from-amber-500 to-amber-300 rounded-full shadow-md shadow-amber-400/50" />
                  <div className="w-2.5 h-14 bg-slate-500 rounded-full opacity-60" />
                </div>
                <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-[#06281E] z-10" />
              </div>

              <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-xs text-slate-300">Calculated Bearing</p>
                <p className="text-2xl font-black text-amber-300 font-mono mt-0.5">{qiblaAngle}° from True North</p>
              </div>

              <button
                onClick={() => {
                  setIsQiblaModalOpen(false);
                  setCurrentView('dashboard');
                }}
                className="mt-6 w-full py-3 rounded-xl bg-amber-400 text-[#06281E] font-bold text-sm"
              >
                Go to Prayer Dashboard
              </button>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* INTERACTIVE DAILY DUAS MODAL */}
        {/* ==================================================== */}
        {isDuaModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsDuaModalOpen(false);
            }}
          >
            <div className="w-full max-w-lg rounded-3xl bg-[#06281E] border border-amber-300/30 p-6 sm:p-8 text-white relative">
              <button
                onClick={() => setIsDuaModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-white">Curated Daily Duas</h3>
                  <p className="text-xs text-slate-300">Essential supplications for peace & protection</p>
                </div>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-1">
                {CURATED_DUAS.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-2">
                      {item.title}
                    </span>
                    <p className="text-base text-right font-serif text-amber-100 font-bold leading-loose tracking-wide">
                      {item.arabic}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 font-light leading-relaxed">
                      "{item.translation}"
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setIsDuaModalOpen(false)}
                className="mt-6 w-full py-3 rounded-xl bg-amber-400 text-[#06281E] font-bold text-sm"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    );
  }

  // ==========================================
  // RENDER: MAIN PRAYER TIMINGS DASHBOARD VIEW
  // ==========================================
  return (
    <div className="min-h-screen text-slate-800 flex flex-col justify-between selection:bg-emerald-600 selection:text-white relative overflow-x-hidden font-sans">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl animate-pulse-gentle" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl animate-pulse-gentle" style={{ animationDelay: '1.2s' }} />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col gap-6">

        {/* 1. TOP NAVBAR */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
          {/* Logo Badge & Navigation */}
          <div className="flex items-center gap-3.5 group cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform duration-300">
              <Compass className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 bg-clip-text text-transparent font-serif">
                  Meeqat.io
                </span>
                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Dashboard
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 tracking-wide">
                {user.isLoggedIn ? (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-emerald-600 text-emerald-600 inline" />
                    Assalamu Alaikum, {user.name}
                  </span>
                ) : (
                  'Accurate Worldwide Islamic Prayer Timings'
                )}
              </p>
            </div>
          </div>

          {/* Action Tools: Back to Home, My Location, Fiqhi Selector, Qibla & Share */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-end">
            {/* Back to Home Button */}
            <button
              onClick={() => setCurrentView('landing')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold shadow-sm transition-all"
              title="Return to Landing Page"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Back to Home</span>
            </button>

            {/* Qibla Modal Button */}
            <button
              onClick={() => setIsQiblaModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold shadow-sm transition-all"
              title="Open Qibla Direction Compass"
            >
              <Compass className="w-4 h-4 text-amber-600" />
              <span className="hidden sm:inline">Qibla</span>
            </button>

            {/* Geolocation Button */}
            <button
              onClick={handleMyLocation}
              disabled={geoLocating}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-700 text-xs sm:text-sm font-semibold shadow-sm transition-all duration-200 active:scale-95 disabled:opacity-60"
              title="Detect prayer times via GPS coordinates"
            >
              {geoLocating ? (
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
              ) : (
                <Navigation className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
              )}
              <span>{geoLocating ? 'Locating...' : 'My Location'}</span>
            </button>

            {/* Fiqhi Method Selector */}
            <div className="relative group">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold shadow-sm hover:border-slate-300 transition-colors">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" />
                <span className="text-slate-500 text-xs hidden lg:inline">Method:</span>
                <select
                  value={method}
                  onChange={(e) => setMethod(Number(e.target.value))}
                  className="bg-transparent font-medium text-slate-800 text-xs sm:text-sm focus:outline-none cursor-pointer pr-1"
                >
                  {CALCULATION_METHODS.map(m => (
                    <option key={m.id} value={m.id} className="text-slate-800 py-1">
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Share link button */}
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white/90 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-800 shadow-sm transition-all"
              title="Share Meeqat.io"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* 2. SMART SEARCH BAR WITH AUTO-SUGGESTIONS (250+ COUNTRIES & CAPITALS) */}
        <section className="relative w-full z-30" ref={searchContainerRef}>
          <form onSubmit={handleCustomSearchSubmit} className="relative flex items-center">
            <div className="absolute left-4 text-slate-400 pointer-events-none flex items-center">
              <Search className="w-5 h-5 text-emerald-600/80" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search 250+ worldwide countries, capitals or any city (e.g. China, Brazil, Tokyo)..."
              className="w-full pl-12 pr-28 py-3.5 sm:py-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-emerald-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-slate-800 placeholder-slate-400 text-sm sm:text-base font-medium shadow-sm transition-all duration-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-24 p-1 text-slate-400 hover:text-slate-600 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-2.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-xs sm:text-sm shadow-sm hover:shadow transition-all duration-200 active:scale-95"
            >
              Search
            </button>
          </form>

          {/* Auto-Suggestions Dropdown */}
          {isSearchFocused && (
            <div className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-lg border border-slate-200 rounded-2xl shadow-xl overflow-hidden max-h-80 overflow-y-auto custom-scrollbar z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <span>{searchQuery ? `Matching Global Locations` : `Major Cities & Countries`}</span>
                <span>{filteredSuggestions.length} found</span>
              </div>
              {filteredSuggestions.length > 0 ? (
                <div className="py-1 divide-y divide-slate-100">
                  {filteredSuggestions.map((item, idx) => (
                    <button
                      key={`${item.city}-${item.country}-${idx}`}
                      type="button"
                      onClick={() => handleSelectCity(item)}
                      className="w-full px-4 py-2.5 text-left flex items-center justify-between hover:bg-emerald-50/70 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.flag}</span>
                        <div>
                          <p className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700">
                            {item.city === item.country ? item.country : `${item.city}, ${item.country}`}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.country} • <span className="text-slate-400">{item.city}</span>
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        Select →
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-slate-500 text-sm">
                  <p>Searching for "{searchQuery}"...</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Press <span className="font-semibold text-emerald-600">Enter</span> to query Aladhan Global Astronomical Database directly.
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Error Alert Display */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start justify-between gap-3 shadow-sm animate-in fade-in duration-300">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Notice: {error}</p>
                <p className="text-xs text-rose-600 mt-0.5">Showing reliable astronomical schedule or please choose a major city.</p>
              </div>
            </div>
            <button
              onClick={() => handleSelectCity(MAJOR_CITIES[0])}
              className="px-3 py-1 bg-white border border-rose-200 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-lg shrink-0"
            >
              Reset to Makkah
            </button>
          </div>
        )}

        {/* 3. HERO STATUS BANNER (3-COLUMN VIP GLASS CARD) */}
        <section className="bg-white/85 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-glass hover:shadow-glass-hover transition-all duration-300 relative overflow-hidden">
          {/* Subtle watermark badge */}
          <div className="absolute -right-8 -bottom-8 text-slate-100/60 pointer-events-none select-none">
            <Compass className="w-64 h-64 -rotate-12" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left Column: Location & Dates */}
            <div className="md:col-span-4 flex flex-col justify-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-200/80 text-emerald-800 text-xs font-bold w-fit">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>ACTIVE MEQAT</span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                  <span>{selectedLocation.displayName || selectedLocation.city}</span>
                </h1>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                  Timezone: <span className="font-semibold text-slate-700">{timezone}</span>
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold">
                    {prayerData?.date?.gregorian?.weekday?.en}, {prayerData?.date?.readable}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-amber-700 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    {prayerData?.date?.hijri?.day} {prayerData?.date?.hijri?.month?.en} {prayerData?.date?.hijri?.year} {prayerData?.date?.hijri?.designation?.abbreviated}
                    <span className="text-slate-400 text-xs ml-1 font-normal">
                      ({prayerData?.date?.hijri?.month?.ar})
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Center Column: Live Ticking Local Digital Clock */}
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center py-4 px-2 border-y md:border-y-0 md:border-x border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Current Local City Time</span>
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-mono">
                {formattedLocalTime}
              </div>
              <span className="mt-2 text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                Synchronized with {timezone}
              </span>
            </div>

            {/* Right Column: Rich Emerald-to-Teal Countdown to Next Prayer */}
            <div className="md:col-span-4">
              <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-2xl p-5 sm:p-6 shadow-lg shadow-emerald-600/25 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-white/10 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500" />
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-100/90 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    NEXT PRAYER
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/20 text-white text-xs font-bold tracking-wide">
                    {nextPrayerInfo.nextName}
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-white font-serif">
                      {nextPrayerInfo.nextName}
                    </h3>
                    <p className="text-xs text-emerald-100/80 mt-0.5">
                      Scheduled at {format12Hour(prayerData?.timings?.[nextPrayerInfo.nextName])}
                    </p>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-emerald-100 font-medium">Starts in:</span>
                  <div className="text-xl sm:text-2xl font-black font-mono text-amber-300 tracking-wider">
                    {nextPrayerInfo.hours}h {nextPrayerInfo.minutes}m {nextPrayerInfo.seconds}s
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 5 PRAYER CARDS GRID + SUNRISE CONNECTOR PILL */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span>Daily Prayer Timings</span>
                {loading && <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />}
              </h2>
              <p className="text-xs text-slate-500">
                Astronomically calculated based on the selected fiqh jurisdiction
              </p>
            </div>
          </div>

          {/* 5 Prayer Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PRAYER_DETAILS.map((prayer) => {
              const isNext = nextPrayerInfo.nextName === prayer.key;
              const IconComponent = prayer.icon;
              const rawTime = prayerData?.timings?.[prayer.key];
              const formattedTime = format12Hour(rawTime);

              return (
                <div
                  key={prayer.key}
                  className={`relative rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${
                    isNext
                      ? 'bg-gradient-to-b from-emerald-50/90 to-white border-2 border-emerald-500 shadow-glow-emerald ring-2 ring-emerald-400/30'
                      : 'bg-white/85 backdrop-blur-md border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Top-right Upcoming Badge */}
                  {isNext && (
                    <div className="absolute -top-3 right-4">
                      <span className="bg-amber-500 text-white font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        UPCOMING
                      </span>
                    </div>
                  )}

                  {/* Header: Name, Arabic title & Icon */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-base font-bold ${isNext ? 'text-emerald-900' : 'text-slate-800'}`}>
                          {prayer.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-600 block mt-0.5 font-sans">
                        {prayer.arabic}
                      </span>
                    </div>

                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                      isNext
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                        : 'bg-slate-100 text-slate-600 group-hover:text-emerald-600 group-hover:bg-emerald-50'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body: Formatted 12-hour Time */}
                  <div className="mt-6">
                    {loading ? (
                      <div className="h-8 bg-slate-200/70 animate-pulse rounded-lg w-28" />
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                          isNext ? 'text-emerald-700' : 'text-slate-900'
                        }`}>
                          {formattedTime.split(' ')[0]}
                        </span>
                        <span className={`text-xs font-bold uppercase ${
                          isNext ? 'text-emerald-600' : 'text-slate-500'
                        }`}>
                          {formattedTime.split(' ')[1]}
                        </span>
                      </div>
                    )}
                    <p className="text-[11px] text-slate-500 mt-1">
                      24h standard: <span className="font-mono font-medium text-slate-600">{rawTime || '--:--'}</span>
                    </p>
                  </div>

                  {/* Footer Description */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{prayer.description}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sunrise Pill Connector */}
          <div className="flex justify-center pt-2">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-50/90 border border-amber-200/90 text-amber-900 text-xs font-semibold shadow-sm hover:shadow transition-all">
              <Sunrise className="w-4 h-4 text-amber-600" />
              <span>
                Sunrise (Shuruq / الشروق):{' '}
                <strong className="text-amber-950 font-bold">
                  {format12Hour(prayerData?.timings?.Sunrise)}
                </strong>
              </span>
              <span className="text-[10px] text-amber-700/80 bg-amber-100/70 px-2 py-0.5 rounded-full">
                Solar Zenith Mark
              </span>
            </div>
          </div>
        </section>

        {/* 5. QUICK POPULAR CITIES BAR */}
        <section className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <span className="text-xs font-bold tracking-wider uppercase text-slate-500 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              Quick Select Popular Cities
            </span>
            <span className="text-[11px] text-slate-500">
              Instant one-click sync
            </span>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {POPULAR_CITIES.map((item) => {
              const isActive = selectedLocation.city.toLowerCase() === item.city.toLowerCase();
              return (
                <button
                  key={item.city}
                  type="button"
                  onClick={() => handleSelectCity(item)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm active:scale-95 ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-emerald-600/30 hover:bg-emerald-700'
                      : 'bg-white/90 border border-slate-200/90 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60'
                  }`}
                >
                  <span>{item.flag}</span>
                  <span>{item.city}</span>
                </button>
              );
            })}
          </div>
        </section>

      </div>

      {/* FOOTER */}
      <footer className="w-full border-t border-slate-200/80 py-6 mt-6 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-800">Meeqat.io</span>
            <span>• Global Islamic Prayer Engine</span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setIsQiblaModalOpen(true)} className="hover:text-emerald-700 font-medium">
              Qibla Compass
            </button>
            <button onClick={() => setIsDuaModalOpen(true)} className="hover:text-emerald-700 font-medium">
              Daily Duas
            </button>
            <button onClick={() => setCurrentView('landing')} className="hover:text-emerald-700 font-medium">
              Landing Page
            </button>
          </div>

          <p className="text-center sm:text-right">
            Calculated via Aladhan & REST Countries APIs • Verified against international fiqh standards
          </p>
        </div>
      </footer>

      {/* DASHBOARD MODAL OVERLAYS (Qibla Compass & Daily Duas) */}
      {isQiblaModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsQiblaModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-3xl bg-[#06281E] border border-amber-300/30 p-6 sm:p-8 text-white relative text-center">
            <button
              onClick={() => setIsQiblaModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 mx-auto mb-3">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">Qibla Direction</h3>
            <p className="text-xs text-slate-300 mt-1">
              Direction to the Holy Kaaba from {selectedLocation.displayName || selectedLocation.city}
            </p>

            {/* Compass Graphic */}
            <div className="my-8 relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-2 border-amber-400/40 bg-white/5 shadow-inner">
              <div className="absolute top-2 text-xs font-bold text-amber-300">N</div>
              <div className="absolute bottom-2 text-xs font-bold text-slate-400">S</div>
              <div className="absolute left-2 text-xs font-bold text-slate-400">W</div>
              <div className="absolute right-2 text-xs font-bold text-slate-400">E</div>
              
              <div
                className="w-1 h-36 bg-transparent relative flex flex-col justify-between items-center transition-transform duration-700 ease-out"
                style={{ transform: `rotate(${qiblaAngle}deg)` }}
              >
                <div className="w-3 h-14 bg-gradient-to-t from-amber-500 to-amber-300 rounded-full shadow-md shadow-amber-400/50" />
                <div className="w-2.5 h-14 bg-slate-500 rounded-full opacity-60" />
              </div>
              <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-[#06281E] z-10" />
            </div>

            <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
              <p className="text-xs text-slate-300">Calculated Bearing</p>
              <p className="text-2xl font-black text-amber-300 font-mono mt-0.5">{qiblaAngle}° from True North</p>
            </div>

            <button
              onClick={() => setIsQiblaModalOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-amber-400 text-[#06281E] font-bold text-sm"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {isDuaModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsDuaModalOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#06281E] border border-amber-300/30 p-6 sm:p-8 text-white relative">
            <button
              onClick={() => setIsDuaModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white">Curated Daily Duas</h3>
                <p className="text-xs text-slate-300">Essential supplications for peace & protection</p>
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-1">
              {CURATED_DUAS.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/10 border border-white/15">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-2">
                    {item.title}
                  </span>
                  <p className="text-base text-right font-serif text-amber-100 font-bold leading-loose tracking-wide">
                    {item.arabic}
                  </p>
                  <p className="text-xs text-slate-300 mt-2 font-light leading-relaxed">
                    "{item.translation}"
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsDuaModalOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-amber-400 text-[#06281E] font-bold text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
