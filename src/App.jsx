import { useState, useEffect, useRef, useMemo } from 'react';
import bundledCountries from './data/countries.json';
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
  ChevronRight,
  Heart,
  Scale,
  Building2,
  Menu
} from 'lucide-react';

// Curated Major Global Cities for quick default recommendations & visual showcase
const POPULAR_CITIES = [
  {
    city: 'Makkah',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    timezone: 'Asia/Riyadh',
    image: '/assets/city-makkah.jpg',
    landmark: 'Masjid al-Haram & The Holy Kaaba'
  },
  {
    city: 'Madinah',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    timezone: 'Asia/Riyadh',
    image: '/assets/city-madinah.jpg',
    landmark: 'Al-Masjid an-Nabawi & Green Dome'
  },
  {
    city: 'Islamabad',
    country: 'Pakistan',
    flag: '🇵🇰',
    timezone: 'Asia/Karachi',
    image: '/assets/city-islamabad.jpg',
    landmark: 'Faisal Mosque & Margalla Hills'
  },
  {
    city: 'London',
    country: 'United Kingdom',
    flag: '🇬🇧',
    timezone: 'Europe/London',
    image: '/assets/city-london.jpg',
    landmark: 'London Central Mosque & Regent\'s Park'
  },
  {
    city: 'Istanbul',
    country: 'Turkey',
    flag: '🇹🇷',
    timezone: 'Europe/Istanbul',
    image: '/assets/city-istanbul.jpg',
    landmark: 'Sultanahmet & Historic Minarets'
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    flag: '🇯🇵',
    timezone: 'Asia/Tokyo',
    image: '/assets/city-tokyo.jpg',
    landmark: 'Tokyo Camii Ottoman Heritage'
  },
];

// Calculation methods supported by Aladhan API
const CALCULATION_METHODS = [
  { id: 4, name: 'Umm al-Qura University, Makkah', short: 'Umm al-Qura' },
  { id: 1, name: 'Univ. of Islamic Sciences, Karachi', short: 'Karachi' },
  { id: 2, name: 'Islamic Society of North America (ISNA)', short: 'ISNA' },
  { id: 3, name: 'Muslim World League', short: 'Muslim World League' },
  { id: 5, name: 'Egyptian General Authority of Survey', short: 'Egyptian Authority' },
];

// Asr juristic school settings supported by Aladhan API
const ASR_SCHOOLS = [
  { id: 0, name: 'Shafi, Maliki, Hanbali (Standard 1x Shadow)', short: 'Shafi / Standard' },
  { id: 1, name: 'Hanafi (2x Shadow)', short: 'Hanafi' },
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

// Curated Duas for the interactive modal & landing section
const CURATED_DUAS = [
  {
    title: 'Dua Before Salah (Opening Thana)',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
    translation: 'Glory be to You, O Allah, and all praise is due to You, and blessed is Your name and high is Your majesty, and there is none worthy of worship but You.',
    category: 'Salah'
  },
  {
    title: 'Dua for Steadfast Faith & Heart Purity',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    translation: 'O Turner of the hearts, keep my heart firm upon Your religion.',
    category: 'Daily Guidance'
  },
  {
    title: 'Dua When Stepping Out of the Home',
    arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    translation: 'In the name of Allah, I place my trust in Allah; there is no power and no strength except with Allah.',
    category: 'Protection'
  }
];

// Default fallback data for Makkah in case network is offline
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
    readable: '25 Nov 2026',
    hijri: {
      day: '16',
      month: { en: 'Jumādá al-ākhirah', ar: 'جُمَادَى الآخِرَة' },
      year: '1448',
      designation: { abbreviated: 'AH' },
    },
    gregorian: {
      weekday: { en: 'Wednesday' },
      day: '25',
      month: { en: 'November' },
      year: '2026',
    }
  },
  meta: {
    timezone: 'Asia/Riyadh',
    method: { id: 4, name: 'Umm Al-Qura University, Makkah' },
    school: { id: 0, name: 'Shafi' },
    latitude: 21.4225,
    longitude: 39.8262
  }
};

// Helper: Convert ISO 2-letter country code into flag emoji
function getCountryFlagEmoji(code) {
  if (!code || code.length !== 2) return '🌍';
  const codePoints = code
    .toUpperCase()
    .split('')
    .map(c => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export default function App() {
  // Navigation & View Mode: 'landing' or 'dashboard'
  const [currentView, setCurrentView] = useState('landing');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Worldwide 250+ Countries Database (from REST Countries API & bundled verified dataset)
  const [countriesData, setCountriesData] = useState(bundledCountries);
  const [isCountriesLoaded, setIsCountriesLoaded] = useState(true);

  // Photon City Suggestions (from OpenStreetMap Photon API)
  const [photonSuggestions, setPhotonSuggestions] = useState([]);
  const [isSearchingCities, setIsSearchingCities] = useState(false);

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

  // Prayer Dashboard Location State
  const [selectedLocation, setSelectedLocation] = useState({
    city: 'Makkah',
    country: 'Saudi Arabia',
    displayName: 'Makkah, Saudi Arabia',
    coords: null,
    isCapitalNotice: false,
    representedCountry: ''
  });

  // Separate Fiqhi Calculation Method and Asr Juristic School
  const [method, setMethod] = useState(4);
  const [school, setSchool] = useState(0);

  const [prayerData, setPrayerData] = useState(DEFAULT_PRAYER_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [geoLocating, setGeoLocating] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const searchContainerRef = useRef(null);

  // Live ticking clock state
  const [currentTime, setCurrentTime] = useState(new Date());

  // 1. Fetch all 250+ countries from REST Countries API on initialization
  useEffect(() => {
    let isMounted = true;
    async function fetchCountries() {
      try {
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,cca2,flags,latlng');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && Array.isArray(data)) {
          const parsed = data
            .filter(c => c.name?.common)
            .map(c => {
              const countryName = c.name.common;
              const capitalName = (c.capital && c.capital.length > 0) ? c.capital[0] : '';
              const flagEmoji = c.cca2 ? getCountryFlagEmoji(c.cca2) : '🌍';
              const hasCoords = c.latlng && c.latlng.length >= 2;
              return {
                name: countryName,
                officialName: c.name?.official || countryName,
                capital: capitalName,
                cca2: c.cca2 || '',
                flag: flagEmoji,
                coords: hasCoords ? { lat: c.latlng[0], lng: c.latlng[1] } : null
              };
            })
            .sort((a, b) => a.name.localeCompare(b.name));

          setCountriesData(parsed);
          setIsCountriesLoaded(true);
        }
      } catch (err) {
        console.warn('REST Countries API unreachable; defaulting to built-in datasets:', err);
      }
    }

    fetchCountries();
    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Debounced City Autocomplete using OpenStreetMap Photon API
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q || q.length < 2) {
      return;
    }

    const controller = new AbortController();

    const debounceTimer = setTimeout(async () => {
      setIsSearchingCities(true);
      try {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&lang=en&limit=8`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          setIsSearchingCities(false);
          return;
        }
        const json = await res.json();
        if (json && Array.isArray(json.features)) {
          const seen = new Set();
          const list = [];

          for (const f of json.features) {
            const p = f.properties || {};
            const cityName = p.city || p.name || p.town || p.village || '';
            const countryName = p.country || '';
            const stateName = p.state || p.county || '';
            const key = `${cityName.toLowerCase()}|${countryName.toLowerCase()}`;

            if (cityName && !seen.has(key)) {
              seen.add(key);
              const [lng, lat] = f.geometry?.coordinates || [0, 0];
              list.push({
                city: cityName,
                country: countryName,
                state: stateName,
                flag: p.countrycode ? getCountryFlagEmoji(p.countrycode) : '📍',
                coords: { lat, lng },
                displayName: stateName ? `${cityName}, ${stateName}, ${countryName}` : `${cityName}, ${countryName}`,
                type: 'city'
              });
            }
          }
          setPhotonSuggestions(list);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.warn('Photon autocomplete error:', err);
        }
      } finally {
        setIsSearchingCities(false);
      }
    }, 350);

    return () => {
      clearTimeout(debounceTimer);
      controller.abort();
    };
  }, [searchQuery]);

  // 3. Merged Search Suggestions: Matches from REST Countries (Capitals) + Photon Cities
  const combinedSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return POPULAR_CITIES.map(c => ({
        city: c.city,
        country: c.country,
        flag: c.flag,
        displayName: `${c.city}, ${c.country}`,
        type: 'popular',
        isCapitalNotice: false
      }));
    }

    const results = [];
    const seen = new Set();

    // A. Country Matches from REST Countries (Country-only search defaults to capital)
    if (countriesData.length > 0) {
      const countryMatches = countriesData.filter(c =>
        c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q)
      ).slice(0, 5);

      for (const c of countryMatches) {
        const isCountryQuery = c.name.toLowerCase().includes(q);
        const cityToUse = c.capital || c.name;
        const key = `${cityToUse.toLowerCase()}|${c.name.toLowerCase()}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            city: cityToUse,
            country: c.name,
            flag: c.flag,
            coords: c.coords,
            displayName: c.capital ? `${c.capital}, ${c.name}` : c.name,
            sublabel: isCountryQuery && c.capital ? `Capital of ${c.name}` : c.name,
            isCapitalNotice: isCountryQuery && !!c.capital,
            representedCountry: c.name,
            type: 'country_capital'
          });
        }
      }
    }

    // B. City Matches from Photon OpenStreetMap API
    const activePhotonSuggestions = searchQuery.trim().length >= 2 ? photonSuggestions : [];
    for (const cityItem of activePhotonSuggestions) {
      const key = `${cityItem.city.toLowerCase()}|${cityItem.country.toLowerCase()}`;
      if (!seen.has(key)) {
        seen.add(key);
        results.push({
          city: cityItem.city,
          country: cityItem.country,
          flag: cityItem.flag,
          coords: cityItem.coords,
          displayName: cityItem.displayName,
          sublabel: cityItem.state ? `${cityItem.state}, ${cityItem.country}` : cityItem.country,
          isCapitalNotice: false,
          type: 'city'
        });
      }
    }

    return results;
  }, [searchQuery, countriesData, photonSuggestions]);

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

  // 4. Fetch Prayer Times from Aladhan API (with both method and school parameters)
  useEffect(() => {
    let active = true;

    async function loadData() {
      await Promise.resolve();
      if (!active) return;
      setLoading(true);
      setError(null);
      try {
        let url = '';

        if (selectedLocation.coords && selectedLocation.coords.lat && selectedLocation.coords.lng) {
          url = `https://api.aladhan.com/v1/timings?latitude=${selectedLocation.coords.lat}&longitude=${selectedLocation.coords.lng}&method=${method}&school=${school}`;
        } else if (selectedLocation.country && selectedLocation.country.trim()) {
          const cleanCity = encodeURIComponent(selectedLocation.city.trim());
          const cleanCountry = encodeURIComponent(selectedLocation.country.trim());
          url = `https://api.aladhan.com/v1/timingsByCity?city=${cleanCity}&country=${cleanCountry}&method=${method}&school=${school}`;
        } else {
          const cleanAddress = encodeURIComponent(selectedLocation.city.trim());
          url = `https://api.aladhan.com/v1/timingsByAddress?address=${cleanAddress}&method=${method}&school=${school}`;
        }

        let response = await fetch(url);

        if (!response.ok && selectedLocation.city) {
          const fallbackQuery = selectedLocation.country
            ? `${selectedLocation.city}, ${selectedLocation.country}`
            : selectedLocation.city;
          const fallbackUrl = `https://api.aladhan.com/v1/timingsByAddress?address=${encodeURIComponent(fallbackQuery)}&method=${method}&school=${school}`;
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
  }, [selectedLocation, method, school]);

  // Handle Geolocation (My Location)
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
          country: `GPS (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`,
          displayName: 'Current GPS Location',
          coords: { lat, lng },
          isCapitalNotice: false,
          representedCountry: ''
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

  // Handle selecting an autocomplete suggestion
  const handleSelectSuggestion = (item) => {
    setSelectedLocation({
      city: item.city,
      country: item.country,
      displayName: item.displayName || `${item.city}, ${item.country}`,
      coords: item.coords || null,
      isCapitalNotice: !!item.isCapitalNotice,
      representedCountry: item.representedCountry || item.country
    });
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  // Handle custom search submit (Enter key or Search button)
  const handleCustomSearchSubmit = (e) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setIsSearchFocused(false);
    setSearchQuery('');

    const qLower = query.toLowerCase();

    // 1. Check if user typed a Country Name directly (Country-only search)
    const countryMatch = countriesData.find(c =>
      c.name.toLowerCase() === qLower || c.officialName.toLowerCase() === qLower
    );

    if (countryMatch) {
      const capital = countryMatch.capital || countryMatch.name;
      setSelectedLocation({
        city: capital,
        country: countryMatch.name,
        displayName: `${capital}, ${countryMatch.name}`,
        coords: countryMatch.coords || null,
        isCapitalNotice: !!countryMatch.capital,
        representedCountry: countryMatch.name
      });
      return;
    }

    // 2. Check if user typed "City, Country" format
    if (query.includes(',')) {
      const parts = query.split(',').map(s => s.trim());
      setSelectedLocation({
        city: parts[0],
        country: parts[1] || '',
        displayName: query,
        coords: null,
        isCapitalNotice: false,
        representedCountry: ''
      });
      return;
    }

    // 3. Check Photon suggestions if available
    if (photonSuggestions.length > 0) {
      const topMatch = photonSuggestions[0];
      setSelectedLocation({
        city: topMatch.city,
        country: topMatch.country,
        displayName: topMatch.displayName,
        coords: topMatch.coords || null,
        isCapitalNotice: false,
        representedCountry: ''
      });
      return;
    }

    // 4. Custom standalone query (e.g., "Shanghai" or "Reykjavik")
    setSelectedLocation({
      city: query,
      country: '',
      displayName: query,
      coords: null,
      isCapitalNotice: false,
      representedCountry: ''
    });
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

  // Safe timezone extraction from Aladhan API response
  const timezone = prayerData?.meta?.timezone || 'UTC';

  // Live formatted local time for the selected city's IANA timezone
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

  // Live Next Prayer & Countdown Calculations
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
        // Roll over from Isha to tomorrow's Fajr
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
      <div className="min-h-screen bg-forest text-ivory-100 flex flex-col justify-between selection:bg-gold selection:text-forest relative overflow-x-hidden font-sans">

        {/* TOP FLOATING NAVIGATION */}
        <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 transition-all">
          <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-6 py-3.5 rounded-2xl bg-forest/85 backdrop-blur-md border border-gold/20 shadow-elevated">
            {/* Left: Brand Identity */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-xl bg-forest-900 border border-gold/40 flex items-center justify-center text-gold shadow-subtle group-hover:border-gold transition-colors">
                <Compass className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight font-serif text-ivory flex items-center gap-1">
                  Meeqat<span className="text-gold">.io</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-sage-light/80">
                  Global Islamic Timings
                </span>
              </div>
            </div>

            {/* Center: Editorial Navigation Links */}
            <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-ivory/80">
              <a href="#hero" className="hover:text-gold transition-colors">Home</a>
              <a href="#world-timings" className="hover:text-gold transition-colors">World Timings</a>
              <a href="#precision" className="hover:text-gold transition-colors">Precision & Fiqh</a>
              <a href="#qibla" className="hover:text-gold transition-colors">Qibla</a>
              <a href="#duas" className="hover:text-gold transition-colors">Daily Duas</a>
              <a href="#about" className="hover:text-gold transition-colors">About</a>
            </div>

            {/* Right: Action CTAs */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSignInModalOpen(true)}
                className="hidden sm:flex text-xs sm:text-sm font-semibold text-ivory/90 hover:text-gold px-3.5 py-2 rounded-xl hover:bg-white/5 transition-all items-center gap-1.5"
              >
                <LogIn className="w-4 h-4 text-gold" />
                <span>Sign In</span>
              </button>

              <button
                onClick={() => setCurrentView('dashboard')}
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-forest text-xs sm:text-sm font-bold tracking-wide shadow-gold-subtle transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center gap-2"
              >
                <span>Launch App</span>
                <ArrowRight className="w-4 h-4 text-forest" />
              </button>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="lg:hidden p-2 rounded-xl text-ivory hover:text-gold hover:bg-white/5"
                aria-label="Toggle navigation menu"
              >
                {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer Navigation */}
          {isMobileNavOpen && (
            <div className="lg:hidden max-w-7xl mx-auto mt-2 p-5 rounded-2xl bg-forest-900/95 border border-gold/20 backdrop-blur-xl shadow-2xl flex flex-col gap-3.5 text-sm animate-fade-in">
              <a href="#hero" onClick={() => setIsMobileNavOpen(false)} className="py-1.5 text-ivory/90 hover:text-gold">Home</a>
              <a href="#world-timings" onClick={() => setIsMobileNavOpen(false)} className="py-1.5 text-ivory/90 hover:text-gold">World Timings</a>
              <a href="#precision" onClick={() => setIsMobileNavOpen(false)} className="py-1.5 text-ivory/90 hover:text-gold">Precision & Fiqh</a>
              <a href="#qibla" onClick={() => setIsMobileNavOpen(false)} className="py-1.5 text-ivory/90 hover:text-gold">Qibla Direction</a>
              <a href="#duas" onClick={() => setIsMobileNavOpen(false)} className="py-1.5 text-ivory/90 hover:text-gold">Daily Duas</a>
              <a href="#about" onClick={() => setIsMobileNavOpen(false)} className="py-1.5 text-ivory/90 hover:text-gold">About Meeqat</a>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => {
                    setIsMobileNavOpen(false);
                    setIsSignInModalOpen(true);
                  }}
                  className="text-xs font-semibold text-gold py-1"
                >
                  Sign In / Personalized Access
                </button>
              </div>
            </div>
          )}
        </header>

        {/* ============================================================ */}
        {/* HERO SECTION: CINEMATIC ARCHITECTURAL COMPOSITION */}
        {/* ============================================================ */}
        <section id="hero" className="relative min-h-[94vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-32 pb-20 overflow-hidden bg-forest-900">
          {/* High-Resolution Islamic Architectural Backdrop with Subtle Motion */}
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center filter brightness-95 animate-ken-burns transition-transform duration-1000"
            style={{
              backgroundImage: `url('/assets/hero-architecture.jpg')`,
            }}
          />

          {/* Calm, Dignified Emerald Gradient Overlay */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-900/80 to-forest-950/85 backdrop-blur-[1px]" />

          {/* Subtle Golden Ambient Floating Dust Particles */}
          <div className="absolute inset-0 -z-10 bg-islamic-pattern opacity-15 pointer-events-none" />

          {/* Hero Main Content */}
          <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
            {/* Architectural Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-800/80 backdrop-blur-md border border-gold/30 text-gold text-xs sm:text-sm font-semibold tracking-wide mb-8 shadow-subtle">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>SPATIAL & CELESTIAL SALAH INTELLIGENCE</span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-black tracking-tight text-ivory leading-[1.12]">
              Every Prayer. Every Place. <br />
              <span className="text-gold-gradient italic font-serif">One Meeqat.</span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="mt-6 text-base sm:text-xl text-ivory/85 max-w-2xl font-light leading-relaxed">
              Your global companion for prayer times, Qibla direction and meaningful daily moments.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="px-8 py-4 rounded-2xl bg-gold hover:bg-gold-light text-forest font-bold text-sm sm:text-base tracking-wide shadow-gold-subtle transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2.5 active:scale-95"
              >
                <span>Open Prayer Times</span>
                <ArrowRight className="w-5 h-5 text-forest" />
              </button>

              <a
                href="#world-timings"
                className="px-7 py-4 rounded-2xl bg-forest-800/85 hover:bg-forest-700/90 border border-gold/25 text-ivory font-semibold text-sm sm:text-base shadow-subtle transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Globe className="w-4 h-4 text-gold" />
                <span>Explore Global Cities</span>
              </a>
            </div>
          </div>

          {/* Hero Feature Trio (Dignified Architectural Cards) */}
          <div className="w-full max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {/* Card 1 */}
            <div
              onClick={() => setCurrentView('dashboard')}
              className="p-7 rounded-3xl bg-forest-800/80 backdrop-blur-md border border-gold/20 hover:border-gold/50 shadow-elevated transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-forest-900 border border-gold/30 flex items-center justify-center text-gold mb-4 group-hover:scale-105 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-ivory group-hover:text-gold transition-colors">
                250+ Sovereign Nations
              </h3>
              <p className="mt-2 text-sm text-ivory/70 leading-relaxed font-light">
                Connected directly to REST Countries v3.1 and OpenStreetMap Photon for instant city and capital resolution.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-gold">
                <span>View Coverage</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 2 */}
            <div
              onClick={() => {
                setMethod(4);
                setCurrentView('dashboard');
              }}
              className="p-7 rounded-3xl bg-forest-800/80 backdrop-blur-md border border-gold/20 hover:border-gold/50 shadow-elevated transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-forest-900 border border-gold/30 flex items-center justify-center text-gold mb-4 group-hover:scale-105 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-ivory group-hover:text-gold transition-colors">
                Split-Second Precision
              </h3>
              <p className="mt-2 text-sm text-ivory/70 leading-relaxed font-light">
                5 international calculation conventions with independent Asr juristic school selection (Shafi vs. Hanafi).
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-gold">
                <span>Configure Fiqh</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 3 */}
            <div
              onClick={() => setIsQiblaModalOpen(true)}
              className="p-7 rounded-3xl bg-forest-800/80 backdrop-blur-md border border-gold/20 hover:border-gold/50 shadow-elevated transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-forest-900 border border-gold/30 flex items-center justify-center text-gold mb-4 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-ivory group-hover:text-gold transition-colors">
                Great-Circle Qibla
              </h3>
              <p className="mt-2 text-sm text-ivory/70 leading-relaxed font-light">
                Trigonometric bearing accurately computed from your latitude and longitude to the Holy Kaaba in Makkah.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-gold">
                <span>Open Compass</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION: WORLD PRAYER TIMINGS (GLOBAL PHOTOGRAPHY SHOWCASE) */}
        {/* ============================================================ */}
        <section id="world-timings" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-gold bg-gold/10 px-3.5 py-1 rounded-full border border-gold/25">
                GLOBAL PHOTOGRAPHIC SHOWCASE
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ivory mt-4">
                Prayer Times Around the World
              </h2>
              <p className="mt-2 text-ivory/70 text-sm sm:text-base font-light max-w-xl">
                Experience instantaneous prayer calculations across diverse IANA timezones and sacred architectural landmarks.
              </p>
            </div>

            <button
              onClick={() => setCurrentView('dashboard')}
              className="px-5 py-2.5 rounded-xl border border-gold/30 hover:bg-gold/10 text-gold text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 self-start md:self-auto"
            >
              <span>Explore All 250+ Countries</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 6 High-End Photographic City Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAR_CITIES.map((item) => {
              // Calculate current local time in that timezone
              let cityTimeStr;
              try {
                cityTimeStr = new Intl.DateTimeFormat('en-US', {
                  timeZone: item.timezone,
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                }).format(currentTime);
              } catch {
                cityTimeStr = currentTime.toLocaleTimeString();
              }

              return (
                <div
                  key={item.city}
                  className="group relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-white/15 hover:border-gold/60 shadow-elevated transition-all duration-500 flex flex-col justify-between p-6 sm:p-7"
                >
                  {/* High-Resolution City/Landmark Background with Zoom on Hover */}
                  <img
                    src={item.image}
                    alt={`${item.city}, ${item.country} - ${item.landmark}`}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Cinematic Gradient Scrim Overlay for Crystal Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-900/75 to-forest-900/30 group-hover:via-forest-900/65 transition-colors duration-500" />

                  {/* Card Top: Country Flag, Country & Timezone Clock */}
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-900/80 backdrop-blur-md border border-white/15 text-xs">
                      <span className="text-lg">{item.flag}</span>
                      <span className="text-ivory font-medium">{item.country}</span>
                    </div>

                    <div className="px-3 py-1 rounded-xl bg-forest-900/85 backdrop-blur-md border border-gold/30 text-right">
                      <span className="text-xs text-gold font-mono font-bold block">{cityTimeStr}</span>
                      <span className="text-[9px] text-sage tracking-widest uppercase block">Live Local</span>
                    </div>
                  </div>

                  {/* Card Bottom: Landmark, City Name, Action Button */}
                  <div className="relative z-10 pt-6">
                    <span className="text-[11px] font-semibold text-gold tracking-wide uppercase block mb-1">
                      {item.landmark}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ivory tracking-tight">
                      {item.city}
                    </h3>

                    <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between">
                      <span className="text-xs text-ivory/60 font-mono">{item.timezone}</span>
                      <button
                        onClick={() => {
                          setSelectedLocation({
                            city: item.city,
                            country: item.country,
                            displayName: `${item.city}, ${item.country}`,
                            coords: null,
                            isCapitalNotice: false,
                            representedCountry: item.country
                          });
                          setCurrentView('dashboard');
                        }}
                        className="px-4 py-2 rounded-xl bg-gold/90 hover:bg-gold text-forest text-xs font-bold transition-all flex items-center gap-1.5 shadow-gold-subtle group-hover:translate-x-0.5"
                      >
                        <span>View Timings</span>
                        <ChevronRight className="w-3.5 h-3.5 text-forest" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION: PRECISION & FIQH METHODOLOGIES (EDITORIAL SPREAD) */}
        {/* ============================================================ */}
        <section id="precision" className="py-24 px-4 sm:px-6 bg-forest-900 border-y border-white/10 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: High-Resolution Photographic Showcase (Astrolabe & Geometry) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden border-2 border-gold/30 shadow-elevated group">
                <img
                  src="/assets/precision-astrolabe.jpg"
                  alt="Traditional Islamic brass astrolabe on an observatory parapet overlooking the solar horizon at sunset"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-900/40 to-transparent" />

                {/* Floating Architectural Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-forest-900/90 backdrop-blur-md border border-gold/30 text-ivory">
                  <div className="flex items-center gap-2 text-gold text-xs font-bold tracking-widest uppercase mb-1">
                    <Compass className="w-3.5 h-3.5" />
                    <span>CELESTIAL TRIGONOMETRY</span>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-ivory">Solar Horizon Calculations</h4>
                  <p className="text-xs text-ivory/75 mt-1 leading-relaxed">
                    Centuries of Islamic astronomical scholarship calculate twilight angles (18° & 19.5°) and seasonal shadow projections.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Explanatory Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-widest uppercase text-gold bg-gold/10 px-3.5 py-1 rounded-full border border-gold/25">
                ASTRONOMICAL SCIENCE & FIQH
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ivory leading-tight">
                Harmonizing Celestial Mechanics with Sacred Jurisprudence
              </h2>
              <p className="text-ivory/80 text-base leading-relaxed font-light">
                Unlike generic prayer clocks that confuse solar angle conventions with shadow-ratio rulings, Meeqat.io treats <strong>Calculation Methodologies</strong> and <strong>Asr Juristic Schools</strong> as strictly independent, mathematically validated parameters.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-5 rounded-2xl bg-forest-800/80 border border-white/10 hover:border-gold/30 transition-all">
                  <div className="flex items-center gap-2.5 text-gold font-semibold text-sm">
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>5 International Solar Conventions</span>
                  </div>
                  <p className="text-xs text-ivory/70 mt-1 leading-relaxed">
                    Umm al-Qura University (Makkah), University of Karachi, ISNA (North America), Muslim World League (MWL), and Egyptian General Authority of Survey.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-forest-800/80 border border-white/10 hover:border-gold/30 transition-all">
                  <div className="flex items-center gap-2.5 text-gold font-semibold text-sm">
                    <Scale className="w-4 h-4" />
                    <span>Independent Asr Shadow Rules</span>
                  </div>
                  <p className="text-xs text-ivory/70 mt-1 leading-relaxed">
                    Toggle freely between Shafi/Maliki/Hanbali standard (1x shadow length) and Hanafi ruling (2x shadow length) with real-time recalculation.
                  </p>
                </div>

                {/* 5-Prayer Astronomical Cycle Mini Widget */}
                <div className="p-5 rounded-2xl bg-forest-800/50 border border-gold/20">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                    <span className="text-xs font-bold text-gold uppercase tracking-wider">FIVE APPOINTED INTERVALS</span>
                    <span className="text-[10px] font-mono text-sage">Aladhan v1 Core</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 text-center">
                    {PRAYER_DETAILS.map(p => {
                      const IconComp = p.icon;
                      return (
                        <div key={p.key} className="p-2.5 rounded-xl bg-forest-900/70 border border-white/5 flex flex-col items-center">
                          <IconComp className="w-4 h-4 text-gold mb-1" />
                          <span className="text-xs font-bold text-ivory">{p.name}</span>
                          <span className="text-[10px] text-sage mt-0.5">{p.arabic}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION: QIBLA & SACRED DIRECTION (PHOTOGRAPHIC EXPERIENCE) */}
        {/* ============================================================ */}
        <section id="qibla" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Photographic Frame with Real Calculated Bearing */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-gold/40 shadow-elevated group">
                {/* High-Resolution Kaaba Background */}
                <img
                  src="/assets/qibla-kaaba.jpg"
                  alt="The Holy Kaaba in Makkah al-Mukarramah"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-900/60 to-forest-900/30" />

                {/* Compass & Bearing Glass Card Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between items-center text-center relative z-10">
                  <div className="mt-2">
                    <span className="text-[11px] uppercase tracking-widest font-bold text-gold px-3 py-1 rounded-full bg-forest-900/80 backdrop-blur-md border border-gold/30 inline-block">
                      Sacred Orientation
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-ivory mt-2">Direct to the Kaaba</h3>
                    <p className="text-[11px] text-ivory/70 font-mono mt-0.5">21.4225° N, 39.8262° E</p>
                  </div>

                  {/* Compass Display */}
                  <div className="relative w-44 h-44 flex items-center justify-center rounded-full border-2 border-gold/40 bg-forest-900/85 backdrop-blur-md shadow-2xl">
                    <div className="absolute top-2 text-[11px] font-bold text-gold">N</div>
                    <div className="absolute bottom-2 text-[11px] font-bold text-ivory/50">S</div>
                    <div className="absolute left-2 text-[11px] font-bold text-ivory/50">W</div>
                    <div className="absolute right-2 text-[11px] font-bold text-ivory/50">E</div>

                    <div
                      className="w-1.5 h-32 bg-transparent relative flex flex-col justify-between items-center transition-transform duration-700 ease-out"
                      style={{ transform: `rotate(${qiblaAngle}deg)` }}
                    >
                      <div className="w-3 h-14 bg-gradient-to-t from-gold-dark to-gold rounded-full shadow-lg shadow-gold/50" />
                      <div className="w-2.5 h-14 bg-sage rounded-full opacity-60" />
                    </div>
                    <div className="w-4 h-4 rounded-full bg-gold border-2 border-forest-900 z-10" />
                  </div>

                  <div className="mb-2 px-4 py-2 rounded-xl bg-forest-900/85 backdrop-blur-md border border-white/10 w-full">
                    <span className="text-xs text-ivory/70 block">Bearing from {selectedLocation.city}:</span>
                    <p className="text-xl font-bold font-mono text-gold mt-0.5">{qiblaAngle}° True North</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Description */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-widest uppercase text-gold bg-gold/10 px-3.5 py-1 rounded-full border border-gold/25">
                DIRECTIONAL PRECISION
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ivory leading-tight">
                Align with the Sacred Center Anywhere on Earth
              </h2>
              <p className="text-ivory/80 text-base leading-relaxed font-light">
                Whether standing in Reykjavik, Jakarta, or Toronto, Meeqat.io solves the Great-Circle forward azimuth equation from your exact geographic coordinates to the Holy Kaaba in Makkah (21.4225° N, 39.8262° E).
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => setIsQiblaModalOpen(true)}
                  className="px-7 py-3.5 rounded-2xl bg-gold hover:bg-gold-light text-forest font-bold text-sm tracking-wide shadow-gold-subtle transition-all flex items-center gap-2"
                >
                  <Compass className="w-4 h-4 text-forest" />
                  <span>Open Full Qibla Tool</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION: DAILY DUAS & SACRED REMINDERS (EDITORIAL SANCTUARY) */}
        {/* ============================================================ */}
        <section id="duas" className="py-24 px-4 sm:px-6 bg-forest-900 border-t border-white/10 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            {/* Illuminated Quran Banner */}
            <div className="relative rounded-3xl overflow-hidden mb-16 border border-gold/30 shadow-elevated">
              <img
                src="/assets/duas-quran.jpg"
                alt="Holy Quran Manuscript with Gold Leaf Calligraphy"
                className="w-full h-56 sm:h-72 object-cover object-center filter brightness-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-900/80 to-transparent flex flex-col justify-center p-6 sm:p-12">
                <span className="text-xs font-bold tracking-widest uppercase text-gold mb-2 block">
                  SACRED INVOCATION
                </span>
                <h3 className="text-2xl sm:text-4xl font-serif font-bold text-ivory max-w-xl leading-tight">
                  "And your Lord says: Call upon Me, I will respond to you."
                </h3>
                <p className="text-xs sm:text-sm text-sage mt-2 font-sans tracking-wide">
                  — Surah Ghafir (40:60)
                </p>
              </div>
            </div>

            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold tracking-widest uppercase text-gold bg-gold/10 px-3.5 py-1 rounded-full border border-gold/25">
                SPIRITUAL MINDFULNESS
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ivory mt-4">
                Authentic Daily Duas
              </h2>
              <p className="mt-2 text-ivory/70 text-sm sm:text-base font-light">
                Elevate your daily routine with curated prophetic supplications presented with clear Arabic script and translation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CURATED_DUAS.map((dua, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-forest-800/80 border border-white/10 hover:border-gold/40 shadow-subtle flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold text-gold uppercase tracking-wider">
                        {dua.title}
                      </span>
                      <span className="text-[10px] text-sage px-2.5 py-0.5 rounded-full bg-forest-900 border border-white/10">
                        {dua.category}
                      </span>
                    </div>
                    <p className="text-xl text-right font-serif font-bold text-ivory leading-loose mb-5">
                      {dua.arabic}
                    </p>
                  </div>
                  <p className="text-xs text-ivory/75 font-light leading-relaxed pt-4 border-t border-white/10">
                    "{dua.translation}"
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => setIsDuaModalOpen(true)}
                className="px-7 py-3.5 rounded-xl border border-gold/30 hover:bg-gold/10 text-gold text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 shadow-subtle"
              >
                <BookOpen className="w-4 h-4" />
                <span>View Full Duas Library</span>
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION: ABOUT MEEQAT (EDITORIAL ARCHITECTURAL MAGAZINE) */}
        {/* ============================================================ */}
        <section id="about" className="bg-ivory text-forest py-24 px-4 sm:px-6 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Vision Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-bold w-fit">
                <Award className="w-4 h-4 text-gold-dark" />
                <span>ORGANIZATION & VISION</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-forest tracking-tight leading-tight">
                Designed for the Modern <br />
                <span className="text-emeraldDark">Global Muslim Community</span>
              </h2>

              <p className="text-forest/80 text-base sm:text-lg leading-relaxed font-normal">
                Developed under <strong>QuantumLogicsLabs</strong> by <strong>@Azka786-ui</strong>, Meeqat.io was built to deliver enterprise-grade performance and exquisite aesthetic beauty for a sacred daily practice.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-forest/15 text-center">
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-forest font-serif">250+</div>
                  <div className="text-xs text-forest/70 font-medium mt-1">Countries Supported</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-forest font-serif">5</div>
                  <div className="text-xs text-forest/70 font-medium mt-1">Fiqhi Standards</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-forest font-serif">100%</div>
                  <div className="text-xs text-forest/70 font-medium mt-1">Open & Free</div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="px-7 py-3.5 rounded-2xl bg-forest hover:bg-forest-700 text-ivory font-bold text-sm tracking-wide shadow-elevated transition-all flex items-center gap-2"
                >
                  <span>Open Live App</span>
                  <ArrowRight className="w-4 h-4 text-gold" />
                </button>
              </div>
            </div>

            {/* Right: Architectural Photographic Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] rounded-[2.5rem] overflow-hidden border-2 border-forest/20 shadow-2xl group">
                <img
                  src="/assets/about-arches.jpg"
                  alt="Classical Islamic Arches with Natural Light and Shadow"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-900/40 to-transparent" />

                <div className="absolute inset-0 p-8 flex flex-col justify-between text-ivory relative z-10">
                  <div className="mt-2">
                    <div className="w-12 h-12 rounded-2xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold mb-3">
                      <Compass className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-bold text-gold">The Ordained Boundary</span>
                    <h3 className="text-2xl font-serif font-bold text-ivory mt-1">The Essence of Meeqat</h3>
                  </div>

                  <div className="py-4 border-t border-white/20 text-ivory/90 text-sm space-y-2">
                    <p className="font-serif italic text-base text-gold">
                      "Indeed, prayer has been decreed upon the believers at specified times."
                    </p>
                    <p className="text-xs text-ivory/60 font-sans tracking-wide">— Surah An-Nisa (4:103)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FOOTER */}
        {/* ============================================================ */}
        <footer className="w-full border-t border-white/10 py-10 bg-forest-900 text-ivory/60 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gold text-forest flex items-center justify-center font-bold">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-serif font-bold text-ivory text-base">Meeqat.io</span>
              <span>• Luxury Islamic Technology Experience</span>
            </div>

            <p className="text-center md:text-right">
              Crafted by <strong>@Azka786-ui</strong> under <strong>QuantumLogicsLabs</strong> • Powered by Aladhan, REST Countries & OpenStreetMap Photon APIs
            </p>

            <button
              onClick={() => setCurrentView('dashboard')}
              className="text-gold hover:underline font-semibold"
            >
              Go to Dashboard →
            </button>
          </div>
        </footer>

        {/* ============================================================ */}
        {/* REDESIGNED SIGN-IN MODAL: LUXURY SPLIT-SCREEN LAYOUT */}
        {/* ============================================================ */}
        {isSignInModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/80 backdrop-blur-md animate-fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsSignInModalOpen(false);
            }}
          >
            <div className="w-full max-w-3xl rounded-[2rem] bg-forest-900 border border-gold/30 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative text-ivory">
              {/* Close Button */}
              <button
                onClick={() => setIsSignInModalOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full text-ivory/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close sign in modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Architectural Imagery & Sacred Reminder */}
              <div className="hidden md:flex md:col-span-5 relative flex-col justify-between p-8 bg-cover bg-center overflow-hidden"
                style={{
                  backgroundImage: `url('/assets/about-arches.jpg')`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest/80 to-forest-900/90 -z-10" />
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gold text-forest flex items-center justify-center mb-4">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-ivory">Meeqat.io</h3>
                  <p className="text-xs text-gold mt-0.5">Spiritual Precision</p>
                </div>

                <div className="py-4 border-t border-white/15">
                  <p className="text-xs text-ivory/85 italic font-serif leading-relaxed">
                    "Establish prayer at the decline of the sun until the darkness of the night."
                  </p>
                  <p className="text-[10px] text-sage-light mt-1.5 font-sans">— Surah Al-Isra (17:78)</p>
                </div>
              </div>

              {/* Right Side: Clean Sign-In Form */}
              <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-forest-800/90">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold mb-2">
                    <User className="w-3.5 h-3.5" />
                    <span>PERSONALIZED ACCESS</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-ivory">Welcome In</h3>
                  <p className="text-xs text-ivory/70 mt-1">
                    Enter your name for personalized greetings across your prayer dashboard.
                  </p>
                </div>

                <form onSubmit={handleSignInSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={inputName}
                      onChange={(e) => setInputName(e.target.value)}
                      placeholder="e.g., Tariq or Aisha"
                      className="w-full px-4 py-3 rounded-xl bg-forest-900 border border-white/15 text-ivory placeholder-ivory/40 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-ivory/40 font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      type="email"
                      value={inputEmail}
                      onChange={(e) => setInputEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-forest-900 border border-white/15 text-ivory placeholder-ivory/40 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-forest font-bold text-sm tracking-wide shadow-gold-subtle transition-all active:scale-98 mt-2"
                  >
                    Enter Dashboard
                  </button>

                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-white/10"></div>
                    <span className="flex-shrink mx-3 text-[11px] text-ivory/40 uppercase tracking-widest">Or</span>
                    <div className="flex-grow border-t border-white/10"></div>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinueAsGuest}
                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-ivory text-xs sm:text-sm font-semibold transition-all"
                  >
                    Continue as Guest
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* QIBLA MODAL */}
        {isQiblaModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/80 backdrop-blur-md animate-fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsQiblaModalOpen(false);
            }}
          >
            <div className="w-full max-w-md rounded-3xl bg-forest-900 border border-gold/30 p-6 sm:p-8 text-ivory relative text-center shadow-2xl">
              <button
                onClick={() => setIsQiblaModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-ivory/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-3">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-ivory">Qibla Direction</h3>
              <p className="text-xs text-ivory/70 mt-1">
                Direction to the Holy Kaaba from {selectedLocation.displayName || selectedLocation.city}
              </p>

              {/* Compass Graphic */}
              <div className="my-8 relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-2 border-gold/30 bg-forest-800/60 shadow-inner">
                <div className="absolute top-2 text-xs font-bold text-gold">N</div>
                <div className="absolute bottom-2 text-xs font-bold text-ivory/40">S</div>
                <div className="absolute left-2 text-xs font-bold text-ivory/40">W</div>
                <div className="absolute right-2 text-xs font-bold text-ivory/40">E</div>
                
                <div
                  className="w-1 h-36 bg-transparent relative flex flex-col justify-between items-center transition-transform duration-700 ease-out"
                  style={{ transform: `rotate(${qiblaAngle}deg)` }}
                >
                  <div className="w-3 h-14 bg-gradient-to-t from-gold-dark to-gold rounded-full shadow-md shadow-gold/50" />
                  <div className="w-2.5 h-14 bg-sage rounded-full opacity-60" />
                </div>
                <div className="w-4 h-4 rounded-full bg-gold border-2 border-forest-900 z-10" />
              </div>

              <div className="p-3.5 rounded-2xl bg-forest-800 border border-white/10">
                <p className="text-xs text-ivory/60">Calculated Azimuth</p>
                <p className="text-2xl font-black text-gold font-mono mt-0.5">{qiblaAngle}° from True North</p>
              </div>

              <button
                onClick={() => {
                  setIsQiblaModalOpen(false);
                  setCurrentView('dashboard');
                }}
                className="mt-6 w-full py-3 rounded-xl bg-gold text-forest font-bold text-sm"
              >
                Go to Prayer Dashboard
              </button>
            </div>
          </div>
        )}

        {/* DAILY DUAS MODAL */}
        {isDuaModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/80 backdrop-blur-md animate-fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsDuaModalOpen(false);
            }}
          >
            <div className="w-full max-w-lg rounded-3xl bg-forest-900 border border-gold/30 p-6 sm:p-8 text-ivory relative shadow-2xl">
              <button
                onClick={() => setIsDuaModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-ivory/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-ivory">Curated Daily Duas</h3>
                  <p className="text-xs text-ivory/70">Essential supplications for peace & guidance</p>
                </div>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-1">
                {CURATED_DUAS.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-forest-800 border border-white/10">
                    <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-2">
                      {item.title}
                    </span>
                    <p className="text-base text-right font-serif text-ivory font-bold leading-loose tracking-wide">
                      {item.arabic}
                    </p>
                    <p className="text-xs text-ivory/75 mt-2 font-light leading-relaxed">
                      "{item.translation}"
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setIsDuaModalOpen(false)}
                className="mt-6 w-full py-3 rounded-xl bg-gold text-forest font-bold text-sm"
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
    <div className="min-h-screen text-forest bg-ivory flex flex-col justify-between selection:bg-gold selection:text-forest relative overflow-x-hidden font-sans">

      {/* Main Dashboard Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col gap-6">

        {/* 1. TOP DASHBOARD NAVBAR */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-forest/10">
          {/* Logo Badge & Navigation */}
          <div className="flex items-center gap-3.5 group cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-12 h-12 rounded-2xl bg-forest text-gold flex items-center justify-center shadow-subtle group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tight font-serif text-forest">
                  Meeqat.io
                </span>
                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-forest text-gold border border-gold/30">
                  Dashboard
                </span>
              </div>
              <p className="text-xs font-medium text-forest/70 tracking-wide">
                {user.isLoggedIn ? (
                  <span className="text-emeraldDark font-semibold flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-emeraldDark text-emeraldDark inline" />
                    Assalamu Alaikum, {user.name}
                  </span>
                ) : (
                  'Global Islamic Prayer Engine'
                )}
              </p>
            </div>
          </div>

          {/* Action Tools: Back to Home, My Location, Fiqhi Method, Asr School, Qibla & Share */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-end">
            {/* Back to Home Button */}
            <button
              onClick={() => setCurrentView('landing')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-ivory-50 border border-forest/15 text-forest text-xs sm:text-sm font-semibold shadow-subtle transition-all"
              title="Return to Landing Page"
            >
              <ArrowLeft className="w-4 h-4 text-forest/70" />
              <span>Back to Home</span>
            </button>

            {/* Qibla Modal Button */}
            <button
              onClick={() => setIsQiblaModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-forest text-gold hover:bg-forest-700 text-xs sm:text-sm font-semibold shadow-subtle transition-all"
              title="Open Qibla Direction Compass"
            >
              <Compass className="w-4 h-4 text-gold" />
              <span className="hidden sm:inline">Qibla</span>
            </button>

            {/* Geolocation Button */}
            <button
              onClick={handleMyLocation}
              disabled={geoLocating}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-ivory-50 border border-forest/15 text-forest text-xs sm:text-sm font-semibold shadow-subtle transition-all active:scale-95 disabled:opacity-60"
              title="Detect prayer times via GPS coordinates"
            >
              {geoLocating ? (
                <RefreshCw className="w-4 h-4 animate-spin text-emeraldDark" />
              ) : (
                <Navigation className="w-4 h-4 text-emeraldDark" />
              )}
              <span>{geoLocating ? 'Locating...' : 'My Location'}</span>
            </button>

            {/* Calculation Method Selector */}
            <div className="relative group">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-forest/15 text-forest text-xs sm:text-sm font-semibold shadow-subtle">
                <SlidersHorizontal className="w-3.5 h-3.5 text-forest/60 hidden sm:inline" />
                <span className="text-forest/60 text-xs hidden lg:inline">Method:</span>
                <select
                  value={method}
                  onChange={(e) => setMethod(Number(e.target.value))}
                  className="bg-transparent font-medium text-forest text-xs sm:text-sm focus:outline-none cursor-pointer pr-1"
                >
                  {CALCULATION_METHODS.map(m => (
                    <option key={m.id} value={m.id} className="text-forest py-1">
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Asr Juristic School Selector */}
            <div className="relative group">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-forest/15 text-forest text-xs sm:text-sm font-semibold shadow-subtle">
                <Scale className="w-3.5 h-3.5 text-forest/60 hidden sm:inline" />
                <span className="text-forest/60 text-xs hidden lg:inline">Asr:</span>
                <select
                  value={school}
                  onChange={(e) => setSchool(Number(e.target.value))}
                  className="bg-transparent font-medium text-forest text-xs sm:text-sm focus:outline-none cursor-pointer pr-1"
                >
                  {ASR_SCHOOLS.map(s => (
                    <option key={s.id} value={s.id} className="text-forest py-1">
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Share link button */}
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white hover:bg-ivory-50 border border-forest/15 text-forest shadow-subtle transition-all"
              title="Share Meeqat.io"
            >
              {isCopied ? <Check className="w-4 h-4 text-emeraldDark" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* 2. SMART SEARCH BAR (WITH 250+ COUNTRIES, CAPITALS & PHOTON AUTOCOMPLETE) */}
        <section className="relative w-full z-30" ref={searchContainerRef}>
          <form onSubmit={handleCustomSearchSubmit} className="relative flex items-center">
            <div className="absolute left-4 text-forest/50 pointer-events-none flex items-center">
              <Search className="w-5 h-5 text-forest" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search 250+ countries, capitals or any city worldwide (e.g. China, Beijing, São Paulo)..."
              className="w-full pl-12 pr-28 py-3.5 sm:py-4 rounded-2xl bg-white border border-forest/15 hover:border-forest/40 focus:border-forest focus:ring-4 focus:ring-forest/5 text-forest placeholder-forest/40 text-sm sm:text-base font-medium shadow-subtle transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-24 p-1 text-forest/40 hover:text-forest rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-2.5 px-4 py-2 rounded-xl bg-forest hover:bg-forest-700 text-gold font-semibold text-xs sm:text-sm shadow-subtle transition-all active:scale-95"
            >
              Search
            </button>
          </form>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && (
            <div className="absolute left-0 right-0 mt-2 bg-white border border-forest/15 rounded-2xl shadow-elevated overflow-hidden max-h-80 overflow-y-auto custom-scrollbar z-50 animate-fade-in">
              <div className="p-2.5 border-b border-forest/10 flex items-center justify-between bg-ivory-50 text-[11px] font-semibold uppercase tracking-wider text-forest/60">
                <span className="flex items-center gap-1.5">
                  {isSearchingCities ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin text-forest" />
                      Searching worldwide locations...
                    </>
                  ) : searchQuery ? (
                    'Matching Countries & Cities'
                  ) : (
                    'Quick Selection: Popular Cities'
                  )}
                </span>
                <span>{combinedSuggestions.length} available</span>
              </div>

              {combinedSuggestions.length > 0 ? (
                <div className="py-1 divide-y divide-forest/5">
                  {combinedSuggestions.map((item, idx) => (
                    <button
                      key={`${item.city}-${item.country}-${idx}`}
                      type="button"
                      onClick={() => handleSelectSuggestion(item)}
                      className="w-full px-4 py-2.5 text-left flex items-center justify-between hover:bg-ivory-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl shrink-0">{item.flag || '📍'}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-forest group-hover:text-emeraldDark">
                              {item.displayName || `${item.city}, ${item.country}`}
                            </p>
                            {item.isCapitalNotice && (
                              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-forest/10 text-forest border border-forest/20">
                                Capital
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-forest/60">
                            {item.sublabel || `${item.country}`}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-emeraldDark opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        Select →
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-forest/60 text-sm">
                  <p>Searching for "{searchQuery}"...</p>
                  <p className="text-xs text-forest/40 mt-1">
                    Press <span className="font-semibold text-forest">Enter</span> to query Aladhan Astronomical API directly for this location.
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Informational Banner: Country Capital Representation Notice */}
        {selectedLocation.isCapitalNotice && (
          <div className="px-4 py-2.5 rounded-2xl bg-white border border-forest/15 text-forest text-xs flex items-center justify-between gap-3 shadow-subtle animate-fade-in">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-gold-dark shrink-0" />
              <span>
                <strong>Country-level search:</strong> Timings are calculated for capital city <strong>{selectedLocation.city}</strong> representing {selectedLocation.representedCountry || selectedLocation.country}. For other regions (e.g. Shanghai, Lahore), search the specific city name.
              </span>
            </div>
            <button
              onClick={() => setSelectedLocation(prev => ({ ...prev, isCapitalNotice: false }))}
              className="text-forest/60 hover:text-forest font-bold p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Error Alert Display */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start justify-between gap-3 shadow-subtle animate-fade-in">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Notice: {error}</p>
                <p className="text-xs text-rose-600 mt-0.5">Showing reliable astronomical schedule or please select a major city.</p>
              </div>
            </div>
            <button
              onClick={() => handleSelectSuggestion(POPULAR_CITIES[0])}
              className="px-3 py-1 bg-white border border-rose-200 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-lg shrink-0"
            >
              Reset to Makkah
            </button>
          </div>
        )}

        {/* 3. HERO STATUS BANNER (3-COLUMN LUXURY EDITORIAL CARD) */}
        <section className="bg-white border border-forest/15 rounded-3xl p-6 sm:p-8 shadow-elevated transition-all relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left Column: Location & Dates */}
            <div className="md:col-span-4 flex flex-col justify-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-bold w-fit">
                <MapPin className="w-3.5 h-3.5 text-emeraldDark" />
                <span>ACTIVE MEQAT</span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold font-serif text-forest tracking-tight flex items-center gap-2">
                  <span>{selectedLocation.displayName || selectedLocation.city}</span>
                </h1>
                <p className="text-xs sm:text-sm font-medium text-forest/60 mt-0.5">
                  Timezone: <span className="font-semibold text-forest">{timezone}</span>
                </p>
              </div>

              <div className="pt-2 border-t border-forest/10 flex flex-col gap-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-forest/80">
                  <Calendar className="w-4 h-4 text-emeraldDark" />
                  <span className="font-semibold">
                    {prayerData?.date?.gregorian?.weekday?.en}, {prayerData?.date?.readable}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gold-dark font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>
                    {prayerData?.date?.hijri?.day} {prayerData?.date?.hijri?.month?.en} {prayerData?.date?.hijri?.year} {prayerData?.date?.hijri?.designation?.abbreviated}
                    <span className="text-forest/40 text-xs ml-1 font-normal">
                      ({prayerData?.date?.hijri?.month?.ar})
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Center Column: Live Ticking Local Digital Clock */}
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center py-4 px-2 border-y md:border-y-0 md:border-x border-forest/10">
              <div className="flex items-center gap-1.5 text-forest/60 text-xs font-semibold uppercase tracking-wider mb-2">
                <Clock className="w-4 h-4 text-emeraldDark" />
                <span>Current Local City Time</span>
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-forest font-mono">
                {formattedLocalTime}
              </div>
              <span className="mt-2 text-[11px] font-medium text-forest/70 bg-ivory px-2.5 py-0.5 rounded-full border border-forest/15">
                Synchronized with {timezone}
              </span>
            </div>

            {/* Right Column: Deep Forest Green Countdown to Next Prayer */}
            <div className="md:col-span-4">
              <div className="bg-forest text-ivory rounded-2xl p-5 sm:p-6 shadow-elevated border border-gold/30 relative overflow-hidden group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-gold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
                    NEXT PRAYER
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/10 text-ivory text-xs font-bold tracking-wide">
                    {nextPrayerInfo.nextName}
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-ivory font-serif">
                      {nextPrayerInfo.nextName}
                    </h3>
                    <p className="text-xs text-ivory/70 mt-0.5">
                      Scheduled at {format12Hour(prayerData?.timings?.[nextPrayerInfo.nextName])}
                    </p>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-ivory/70 font-medium">Starts in:</span>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-gold tracking-wider">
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
              <h2 className="text-lg font-bold font-serif text-forest flex items-center gap-2">
                <span>Daily Prayer Timings</span>
                {loading && <RefreshCw className="w-4 h-4 animate-spin text-forest" />}
              </h2>
              <p className="text-xs text-forest/60">
                Astronomically calculated via Aladhan API • Asr school: <strong>{school === 1 ? 'Hanafi' : 'Shafi / Standard'}</strong>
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
                  className={`relative rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                    isNext
                      ? 'bg-white border-2 border-forest shadow-elevated ring-2 ring-forest/10'
                      : 'bg-white border border-forest/15 hover:border-forest/30 shadow-subtle'
                  }`}
                >
                  {/* Top-right Upcoming Badge */}
                  {isNext && (
                    <div className="absolute -top-3 right-4">
                      <span className="bg-forest text-gold font-bold text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow-subtle border border-gold/40 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                        UPCOMING
                      </span>
                    </div>
                  )}

                  {/* Header: Name, Arabic title & Icon */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-base font-bold font-serif ${isNext ? 'text-forest' : 'text-forest/90'}`}>
                          {prayer.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-forest/70 block mt-0.5 font-sans">
                        {prayer.arabic}
                      </span>
                    </div>

                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                      isNext
                        ? 'bg-forest text-gold shadow-subtle'
                        : 'bg-ivory text-forest/70 group-hover:text-forest'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body: Formatted 12-hour Time */}
                  <div className="mt-6">
                    {loading ? (
                      <div className="h-8 bg-ivory animate-pulse rounded-lg w-28" />
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                          isNext ? 'text-forest' : 'text-forest'
                        }`}>
                          {formattedTime.split(' ')[0]}
                        </span>
                        <span className={`text-xs font-bold uppercase ${
                          isNext ? 'text-gold-dark' : 'text-forest/60'
                        }`}>
                          {formattedTime.split(' ')[1]}
                        </span>
                      </div>
                    )}
                    <p className="text-[11px] text-forest/60 mt-1">
                      24h standard: <span className="font-mono font-medium text-forest/80">{rawTime || '--:--'}</span>
                    </p>
                  </div>

                  {/* Footer Description */}
                  <div className="mt-4 pt-3 border-t border-forest/10 flex items-center justify-between text-[11px] text-forest/60">
                    <span>{prayer.description}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sunrise Pill Connector */}
          <div className="flex justify-center pt-2">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-forest/15 text-forest text-xs font-semibold shadow-subtle">
              <Sunrise className="w-4 h-4 text-gold-dark" />
              <span>
                Sunrise (Shuruq / الشروق):{' '}
                <strong className="text-forest font-bold">
                  {format12Hour(prayerData?.timings?.Sunrise)}
                </strong>
              </span>
              <span className="text-[10px] text-forest/70 bg-ivory px-2 py-0.5 rounded-full border border-forest/10">
                Solar Zenith Mark
              </span>
            </div>
          </div>
        </section>

        {/* 5. QUICK POPULAR CITIES BAR */}
        <section className="bg-white border border-forest/15 rounded-2xl p-4 sm:p-5 shadow-subtle">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <span className="text-xs font-bold tracking-wider uppercase text-forest/70 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-forest" />
              Quick Select Popular Cities
            </span>
            <span className="text-[11px] text-forest/60">
              {isCountriesLoaded ? `Global database active (250+ countries loaded)` : `Worldwide database`}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {POPULAR_CITIES.map((item) => {
              const isActive = selectedLocation.city.toLowerCase() === item.city.toLowerCase();
              return (
                <button
                  key={item.city}
                  type="button"
                  onClick={() => handleSelectSuggestion(item)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-subtle active:scale-95 ${
                    isActive
                      ? 'bg-forest text-gold shadow-elevated'
                      : 'bg-ivory border border-forest/15 text-forest hover:border-forest/40'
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
      <footer className="w-full border-t border-forest/15 py-6 mt-6 bg-white text-xs text-forest/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-6 h-6 rounded-lg bg-forest text-gold flex items-center justify-center">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-forest font-serif">Meeqat.io</span>
            <span>• Global Islamic Prayer Engine</span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setIsQiblaModalOpen(true)} className="hover:text-forest font-medium">
              Qibla Compass
            </button>
            <button onClick={() => setIsDuaModalOpen(true)} className="hover:text-forest font-medium">
              Daily Duas
            </button>
            <button onClick={() => setCurrentView('landing')} className="hover:text-forest font-medium">
              Landing Page
            </button>
          </div>

          <p className="text-center sm:text-right">
            Calculated via Aladhan, REST Countries & OpenStreetMap Photon APIs
          </p>
        </div>
      </footer>

      {/* DASHBOARD MODAL OVERLAYS (Qibla Compass & Daily Duas) */}
      {isQiblaModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/80 backdrop-blur-md animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsQiblaModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-3xl bg-forest-900 border border-gold/30 p-6 sm:p-8 text-ivory relative text-center shadow-2xl">
            <button
              onClick={() => setIsQiblaModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-ivory/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-3">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-ivory">Qibla Direction</h3>
            <p className="text-xs text-ivory/70 mt-1">
              Direction to the Holy Kaaba from {selectedLocation.displayName || selectedLocation.city}
            </p>

            {/* Compass Graphic */}
            <div className="my-8 relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-2 border-gold/30 bg-forest-800/60 shadow-inner">
              <div className="absolute top-2 text-xs font-bold text-gold">N</div>
              <div className="absolute bottom-2 text-xs font-bold text-ivory/40">S</div>
              <div className="absolute left-2 text-xs font-bold text-ivory/40">W</div>
              <div className="absolute right-2 text-xs font-bold text-ivory/40">E</div>
              
              <div
                className="w-1 h-36 bg-transparent relative flex flex-col justify-between items-center transition-transform duration-700 ease-out"
                style={{ transform: `rotate(${qiblaAngle}deg)` }}
              >
                <div className="w-3 h-14 bg-gradient-to-t from-gold-dark to-gold rounded-full shadow-md shadow-gold/50" />
                <div className="w-2.5 h-14 bg-sage rounded-full opacity-60" />
              </div>
              <div className="w-4 h-4 rounded-full bg-gold border-2 border-forest-900 z-10" />
            </div>

            <div className="p-3.5 rounded-2xl bg-forest-800 border border-white/10">
              <p className="text-xs text-ivory/60">Calculated Azimuth</p>
              <p className="text-2xl font-black text-gold font-mono mt-0.5">{qiblaAngle}° from True North</p>
            </div>

            <button
              onClick={() => setIsQiblaModalOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-gold text-forest font-bold text-sm"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {isDuaModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/80 backdrop-blur-md animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsDuaModalOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-3xl bg-forest-900 border border-gold/30 p-6 sm:p-8 text-ivory relative shadow-2xl">
            <button
              onClick={() => setIsDuaModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-ivory/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-ivory">Curated Daily Duas</h3>
                <p className="text-xs text-ivory/70">Essential supplications for peace & protection</p>
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-1">
              {CURATED_DUAS.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-forest-800 border border-white/10">
                  <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-2">
                    {item.title}
                  </span>
                  <p className="text-base text-right font-serif text-ivory font-bold leading-loose tracking-wide">
                    {item.arabic}
                  </p>
                  <p className="text-xs text-ivory/75 mt-2 font-light leading-relaxed">
                    "{item.translation}"
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsDuaModalOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-gold text-forest font-bold text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
