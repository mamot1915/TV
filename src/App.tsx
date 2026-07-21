// @ts-nocheck
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Menu, Home, Heart, Star, X, Film, Moon, Sun, Coins, Plus, LayoutGrid, ChevronDown, User, Headset, ShieldCheck, Download, Play, Settings, History, Users, TrendingUp, Sparkles, Trophy, MessageSquareHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const OscarIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Base of the statue */}
    <path d="M7 21H17V22H7V21Z" fill="#ffb800" />
    <path d="M8 19H16V20H8V19Z" fill="#ffa000" />
    <path d="M9 16C9 16 9 18 10 18H14C15 18 15 16 15 16H9Z" fill="#ffb800" />
    {/* Pedestal connect */}
    <path d="M11 15H13V16H11V15Z" fill="#ffa000" />
    {/* Body / Torso & legs */}
    <path d="M10 8C10 7 11 6.5 12 6.5C13 6.5 14 7 14 8C14 11 13 14 12.5 15H11.5C11 14 10 11 10 8Z" fill="#ffd700" />
    {/* Crossed arms */}
    <path d="M11 7.5H13V8.5H11V7.5Z" fill="#ffa000" />
    <path d="M10.5 7.5C10.5 7.5 11 9 12 9C13 9 13.5 7.5 13.5 7.5" stroke="#ffd700" strokeWidth="0.8" strokeLinecap="round" />
    {/* Sword details (held in front) */}
    <line x1="12" y1="7.2" x2="12" y2="12.5" stroke="#ffa000" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="11.2" y1="7.5" x2="12.8" y2="7.5" stroke="#ffa000" strokeWidth="0.8" strokeLinecap="round" />
    {/* Head */}
    <circle cx="12" cy="5" r="1.5" fill="#ffd700" />
  </svg>
);

// Custom imports from modular files
import SpecialPage from './components/SpecialPage';
import ReelsPage from './components/ReelsPage';
import ArticlesPage from './components/ArticlesPage';
import WatchedPage from './components/WatchedPage';
import FavoritesPage from './components/FavoritesPage';
import ViewMorePage from './components/ViewMorePage';
import PersonDetailPage from './components/PersonDetailPage';
import ProfilePage from './components/ProfilePage';
import MediaDetailPage from './components/MediaDetailPage';
import ActorsDirectorsPage from './components/ActorsDirectorsPage';
import BoxOfficePage from './components/BoxOfficePage';
import UserSuggestionsPage from './components/UserSuggestionsPage';
import StudiosPage from './components/StudiosPage';

// Home rendering UI sections
import { 
  TypingText, 
  Section, 
  ComingSoonSection, 
  CollectionSection, 
  CountrySection, 
  ActorSection, 
  NetworkSection, 
  SearchCard, 
  NavItem 
} from './components/HomeSections';

// Modular Mock Data and Types
import { 
  heroData, 
  selectedTitles, 
  updatedSeries, 
  newMovies, 
  popularSeries, 
  updatedAnimations, 
  updatedAnimes, 
  reelsData,
  iranian, 
  documentaries, 
  nostalgic, 
  comingSoon, 
  indian, 
  korean, 
  turkish, 
  actionMovies, 
  collections, 
  countries, 
  actors, 
  networks, 
  movieGenres, 
  seriesGenres, 
  allSearchData 
} from './mockData';

import AuthPage from './pages/AuthPage';
import RulesPage from './pages/RulesPage';
import DownloadAppPage from './pages/DownloadAppPage';
import SettingsPage from './pages/SettingsPage';
import SupportPage from './pages/SupportPage';

const COUNTRIES_LIST = [
  "آرژانتین",
  "آلمان",
  "آمریکا",
  "اسپانیا",
  "استرالیا",
  "انگلستان",
  "ایتالیا",
  "ایران",
  "برزیل",
  "بلژیک",
  "ترکیه",
  "دانمارک",
  "روسیه",
  "ژاپن",
  "سوئد",
  "سوئیس",
  "فرانسه",
  "فنلاند",
  "کانادا",
  "کره جنوبی",
  "مصر",
  "مکزیک",
  "نروژ",
  "هلند",
  "هند"
].sort((a, b) => a.localeCompare(b, 'fa'));

const GENRES_LIST = [
  "اکشن",
  "انیمیشن",
  "انیمه",
  "بیوگرافی",
  "تاریخی",
  "ترسناک",
  "جنایی",
  "جنگی",
  "خانوادگی",
  "درام",
  "رازآلود",
  "روان‌شناختی",
  "رومنس-عاشقانه",
  "علمی تخیلی",
  "فانتزی",
  "کمدی",
  "ماجراجویی",
  "مستند",
  "موزیکال",
  "ورزشی",
  "هیجان انگیز"
].sort((a, b) => a.localeCompare(b, 'fa'));

const currentYear = new Date().getFullYear();

const isYearInvalid = (y: string) => {
  if (!y) return false;
  const num = parseInt(y);
  if (isNaN(num)) return true;
  const isValidGregorian = num >= 1900 && num <= currentYear;
  const isValidSolar = num >= 1300 && num <= 1450;
  return !isValidGregorian && !isValidSolar;
};

const animationHeroData = [
  {
    id: 24,
    title: 'درون و بیرون ۲',
    year: '2024',
    rating: '8.2',
    image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
    genres: 'انیمیشن / کمدی / خانوادگی',
    duration: '۱ ساعت و ۳۶ دقیقه',
    description: 'احساسات جدیدی به سراغ رایلی نوجوان میایند و کنترل ذهن او را به دست میگیرند.'
  },
  {
    id: 23,
    title: 'پاندای کونگ‌فوکار ۴',
    year: '2024',
    rating: '7.5',
    image: 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg',
    genres: 'انیمیشن / ماجراجویی / کمدی',
    duration: '۱ ساعت و ۳۴ دقیقه',
    description: 'پو قهرمان دوست داشتنی ما به ماجراجویی‌های جدیدی میرود تا نسل جدید پهلوان اژدها را هدایت کند.'
  },
  {
    id: 25,
    title: 'مرد عنکبوتی: در میان دنیای عنکبوتی',
    year: '2023',
    rating: '8.6',
    image: 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg',
    genres: 'انیمیشن / اکشن / علمی تخیلی',
    duration: '۲ ساعت و ۲۰ دقیقه',
    description: 'مایلز مورالز بار دیگر با سفر در جهان‌های موازی با گروهی از قهرمانان عنکبوتی روبرو میشود.'
  }
];

export default function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    type: 'all', // all, movie, series
    genre: 'all',
    fromYear: '',
    toYear: '',
    country: 'all',
    ratingFrom: '1',
    ratingTo: '10',
    dubbed: 'all',
    sort: 'newest' // newest, oldest, rating, lowest_rating
  });
  const [tempFilters, setTempFilters] = useState({
    type: 'all',
    genre: 'all',
    fromYear: '',
    toYear: '',
    country: 'all',
    ratingFrom: '1',
    ratingTo: '10',
    dubbed: 'all',
    sort: 'newest'
  });

  useEffect(() => {
    if (isSearchOpen) {
      setTempFilters(advancedFilters);
    } else {
      setIsSearchFocused(false);
      setIsAdvancedSearchOpen(false);
      const defaultFilters = {
        type: 'all',
        genre: 'all',
        fromYear: '',
        toYear: '',
        country: 'all',
        ratingFrom: '1',
        ratingTo: '10',
        dubbed: 'all',
        sort: 'newest'
      };
      setAdvancedFilters(defaultFilters);
      setTempFilters(defaultFilters);
    }
  }, [isSearchOpen]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showDownloadApp, setShowDownloadApp] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSupport, setShowSupport] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('userRegistered') === 'true');
  const [userCoins, setUserCoins] = useState(() => {
    const saved = localStorage.getItem('userCoins');
    return saved ? parseInt(saved, 10) : 100;
  });

  useEffect(() => {
    const handleCoinsUpdate = () => {
      const saved = localStorage.getItem('userCoins');
      setUserCoins(saved ? parseInt(saved, 10) : 100);
    };
    window.addEventListener('coinsUpdated', handleCoinsUpdate);
    return () => window.removeEventListener('coinsUpdated', handleCoinsUpdate);
  }, []);

  const handleSetIsLoggedIn = (val: boolean) => {
    setIsLoggedIn(val);
    if (val) {
      localStorage.setItem('userRegistered', 'true');
    } else {
      localStorage.removeItem('userRegistered');
    }
  };
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const lastScrolledElementRef = useRef<any>(null);
  const lastScrollYRef = useRef<number>(0);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [openSubCategory, setOpenSubCategory] = useState<string | null>(null);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [currentAnimationHeroIndex, setCurrentAnimationHeroIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedMedia, setSelectedMedia] = useState<any | null>(null);
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);

  useEffect(() => {
    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent;
      setIsDownloadPopupOpen(!!customEvent.detail?.isOpen);
    };
    window.addEventListener('downloadPopupToggle', handleToggle);
    return () => window.removeEventListener('downloadPopupToggle', handleToggle);
  }, []);

  const [viewMoreData, setViewMoreData] = useState<{ title: string, items: any[], previous?: any } | null>(null);

  const navigateToViewMore = (title: string, items: any[], pushToHistory = false) => {
    if (pushToHistory && viewMoreData) {
      setViewMoreData({
        title,
        items,
        previous: {
          title: viewMoreData.title,
          items: viewMoreData.items,
          previous: viewMoreData.previous
        }
      });
    } else {
      setViewMoreData({ title, items, previous: null });
    }
  };

  useEffect(() => {
    setViewMoreData(null);
  }, [activeTab]);

  const [favorites, setFavorites] = useState<any[]>([]);
  const [watched, setWatched] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('user_watched_media');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('user_watched_media', JSON.stringify(watched));
  }, [watched]);
  const [likes, setLikes] = useState<Record<string, { count: number, liked: boolean }>>({});
  const [dislikes, setDislikes] = useState<Record<string, { count: number, disliked: boolean }>>({});
  const [selectedPerson, setSelectedPerson] = useState<any | null>(null);
  const [showActorsDirectors, setShowActorsDirectors] = useState(false);
  const [showBoxOffice, setShowBoxOffice] = useState(false);
  const [showUserSuggestions, setShowUserSuggestions] = useState(false);
  const [showStudios, setShowStudios] = useState(false);

  // Central Router Navigation History State & Global Listener
  const [navStack, setNavStack] = useState<string[]>([]);
  const isBackingRef = useRef(false);

  useEffect(() => {
    if (isBackingRef.current) return;

    let activeOverlay: string | null = null;
    if (showAuth) activeOverlay = 'auth';
    else if (showRules) activeOverlay = 'rules';
    else if (showDownloadApp) activeOverlay = 'download';
    else if (showSettings) activeOverlay = 'settings';
    else if (showSupport) activeOverlay = 'support';
    else if (selectedMedia) activeOverlay = `media-${selectedMedia.id}`;
    else if (selectedPerson) activeOverlay = `person-${selectedPerson.id}`;
    else if (showActorsDirectors) activeOverlay = 'actors';
    else if (showBoxOffice) activeOverlay = 'box-office';
    else if (showUserSuggestions) activeOverlay = 'user-suggestions';
    else if (showStudios) activeOverlay = 'studios';
    else if (viewMoreData) activeOverlay = 'view-more';
    else if (isSearchOpen) activeOverlay = 'search';

    if (activeOverlay) {
      setNavStack(prev => {
        if (prev.includes(activeOverlay!)) {
          const idx = prev.indexOf(activeOverlay!);
          return prev.slice(0, idx + 1);
        }
        if (prev[prev.length - 1] !== activeOverlay) {
          window.history.pushState({ overlay: activeOverlay }, '', window.location.href);
        }
        return [...prev, activeOverlay!];
      });
    } else {
      setNavStack([]);
    }
  }, [
    showAuth,
    showRules,
    showDownloadApp,
    showSettings,
    showSupport,
    selectedMedia,
    selectedPerson,
    showActorsDirectors,
    showBoxOffice,
    showUserSuggestions,
    showStudios,
    viewMoreData,
    isSearchOpen
  ]);

  useEffect(() => {
    const handleGlobalPopState = (e: PopStateEvent) => {
      isBackingRef.current = true;
      
      setNavStack(prev => {
        if (prev.length <= 1) {
          setShowActorsDirectors(false);
          setSelectedPerson(null);
          setSelectedMedia(null);
          setShowAuth(false);
          setShowRules(false);
          setShowDownloadApp(false);
          setShowSettings(false);
          setShowSupport(false);
          setShowBoxOffice(false);
          setShowUserSuggestions(false);
          setShowStudios(false);
          setViewMoreData(null);
          setIsSearchOpen(false);
          
          isBackingRef.current = false;
          return [];
        }
        
        const nextStack = [...prev];
        const popped = nextStack.pop();
        const currentTop = nextStack[nextStack.length - 1];
        
        if (popped === 'auth') setShowAuth(false);
        else if (popped === 'rules') setShowRules(false);
        else if (popped === 'download') setShowDownloadApp(false);
        else if (popped === 'settings') setShowSettings(false);
        else if (popped === 'support') setShowSupport(false);
        else if (popped?.startsWith('media-')) setSelectedMedia(null);
        else if (popped?.startsWith('person-')) setSelectedPerson(null);
        else if (popped === 'actors') setShowActorsDirectors(false);
        else if (popped === 'box-office') setShowBoxOffice(false);
        else if (popped === 'user-suggestions') setShowUserSuggestions(false);
        else if (popped === 'studios') setShowStudios(false);
        else if (popped === 'view-more') setViewMoreData(null);
        else if (popped === 'search') setIsSearchOpen(false);
        
        if (currentTop === 'actors') {
          setShowActorsDirectors(true);
        } else if (currentTop?.startsWith('person-')) {
          setShowActorsDirectors(true);
        }
        
        isBackingRef.current = false;
        return nextStack;
      });
    };
    
    window.addEventListener('popstate', handleGlobalPopState);
    return () => {
      window.removeEventListener('popstate', handleGlobalPopState);
    };
  }, []);

  const handleTabClick = (tabId: string) => {
    isBackingRef.current = true;
    setActiveTab(tabId);
    
    setShowActorsDirectors(false);
    setSelectedPerson(null);
    setSelectedMedia(null);
    setShowAuth(false);
    setShowRules(false);
    setShowDownloadApp(false);
    setShowSettings(false);
    setShowSupport(false);
    setShowBoxOffice(false);
    setShowUserSuggestions(false);
    setShowStudios(false);
    setViewMoreData(null);
    
    setNavStack([]);
    isBackingRef.current = false;
  };

  const toggleFavorite = (item: any) => {
    setFavorites(prev => {
      const isFav = prev.some(f => f.id === item.id);
      if (isFav) {
        return prev.filter(f => f.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const addToWatched = (item: any) => {
    setWatched(prev => {
      if (!prev.some(w => w.id === item.id)) {
        return [item, ...prev];
      }
      return prev;
    });
  };

  const toggleLike = (id: string | number, defaultCount: number = 2500) => {
    const key = String(id);
    setLikes(prev => {
      const current = prev[key] || { count: defaultCount, liked: false };
      return {
        ...prev,
        [key]: {
          count: current.liked ? current.count - 1 : current.count + 1,
          liked: !current.liked
        }
      };
    });
    setDislikes(prev => {
      const current = prev[key] || { count: 120, disliked: false };
      if (current.disliked) {
        return {
          ...prev,
          [key]: {
            count: current.count - 1,
            disliked: false
          }
        };
      }
      return prev;
    });
  };

  const toggleDislike = (id: string | number, defaultCount: number = 120) => {
    const key = String(id);
    setDislikes(prev => {
      const current = prev[key] || { count: defaultCount, disliked: false };
      return {
        ...prev,
        [key]: {
          count: current.disliked ? current.count - 1 : current.count + 1,
          disliked: !current.disliked
        }
      };
    });
    setLikes(prev => {
      const current = prev[key] || { count: 2500, liked: false };
      if (current.liked) {
        return {
          ...prev,
          [key]: {
            count: current.count - 1,
            liked: false
          }
        };
      }
      return prev;
    });
  };

  useEffect(() => {
    if (isMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen, isSearchOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      setIsCategoryOpen(false);
      setOpenSubCategory(null);
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target && !target.closest('#sidebar-menu-container') && !target.closest('.menu-toggle-btn')) {
        setIsMenuOpen(false);
      }
    };

    const handleScrollOrTouchOutside = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target && !target.closest('#sidebar-menu-container')) {
        setIsMenuOpen(false);
      }
    };

    // Store original body styles
    const originalOverflow = document.body.style.overflow;
    const originalOverscroll = document.body.style.overscrollBehavior;

    // Apply strict scroll lock to body to prevent background scroll and refresh on scroll boundary
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'contain';

    // Event listeners
    document.addEventListener('mousedown', handleClickOutside, { capture: true });
    document.addEventListener('touchstart', handleClickOutside, { capture: true });
    window.addEventListener('scroll', handleScrollOrTouchOutside, { passive: true, capture: true });
    window.addEventListener('touchmove', handleScrollOrTouchOutside, { passive: true, capture: true });
    window.addEventListener('wheel', handleScrollOrTouchOutside, { passive: true, capture: true });

    return () => {
      // Revert body styles when menu closes
      document.body.style.overflow = originalOverflow;
      document.body.style.overscrollBehavior = originalOverscroll;

      document.removeEventListener('mousedown', handleClickOutside, { capture: true });
      document.removeEventListener('touchstart', handleClickOutside, { capture: true });
      window.removeEventListener('scroll', handleScrollOrTouchOutside, { capture: true });
      window.removeEventListener('touchmove', handleScrollOrTouchOutside, { capture: true });
      window.removeEventListener('wheel', handleScrollOrTouchOutside, { capture: true });
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement | Document;
      if (!target) return;
      
      let currentScrollY = 0;
      let targetElement: any = null;
      if (target === document || target instanceof Document) {
        currentScrollY = window.scrollY;
        targetElement = 'window';
      } else if (target instanceof HTMLElement) {
        // If the element is a horizontal scroll container, ignore it
        if (target.scrollWidth > target.clientWidth && target.scrollHeight <= target.clientHeight) {
          return;
        }
        currentScrollY = target.scrollTop;
        targetElement = target;
      } else {
        return;
      }

      if (lastScrolledElementRef.current !== targetElement) {
        lastScrolledElementRef.current = targetElement;
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const lastScrollYVal = lastScrollYRef.current;
      const diff = currentScrollY - lastScrollYVal;

      if (Math.abs(diff) > 2) {
        if (currentScrollY > lastScrollYVal && currentScrollY > 50) {
          setShowNav(false);
        } else if (currentScrollY < lastScrollYVal) {
          setShowNav(true);
        }
        lastScrollYRef.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', handleScroll, { capture: true });
  }, []);

  // Auto-scroll hero section
  useEffect(() => {
    if (isDragging) return;
    const timeout = setTimeout(() => {
      setCurrentHeroIndex((prevIndex) => (prevIndex + 1) % heroData.length);
    }, 5000);
    return () => clearTimeout(timeout);
  }, [currentHeroIndex, isDragging]);

  // Auto-scroll animation hero section
  useEffect(() => {
    if (isDragging || activeTab !== 'animation') return;
    const timeout = setTimeout(() => {
      setCurrentAnimationHeroIndex((prevIndex) => (prevIndex + 1) % animationHeroData.length);
    }, 5000);
    return () => clearTimeout(timeout);
  }, [currentAnimationHeroIndex, isDragging, activeTab]);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true);
    if ('touches' in e) {
      setTouchStart(e.touches[0].clientX);
    } else {
      setTouchStart((e as React.MouseEvent).clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(false);
    let touchEnd = 0;
    if ('changedTouches' in e) {
      touchEnd = e.changedTouches[0].clientX;
    } else {
      touchEnd = (e as React.MouseEvent).clientX;
    }
    const diff = touchStart - touchEnd;
    if (diff > 50) {
      setCurrentHeroIndex((prev) => (prev - 1 + heroData.length) % heroData.length);
    } else if (diff < -50) {
      setCurrentHeroIndex((prev) => (prev + 1) % heroData.length);
    }
  };

  const handleAnimationTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(false);
    let touchEnd = 0;
    if ('changedTouches' in e) {
      touchEnd = e.changedTouches[0].clientX;
    } else {
      touchEnd = (e as React.MouseEvent).clientX;
    }
    const diff = touchStart - touchEnd;
    if (diff > 50) {
      setCurrentAnimationHeroIndex((prev) => (prev - 1 + animationHeroData.length) % animationHeroData.length);
    } else if (diff < -50) {
      setCurrentAnimationHeroIndex((prev) => (prev + 1) % animationHeroData.length);
    }
  };

  const filteredResults = useMemo(() => {
    let results = allSearchData;
    
    const hasActiveFilters = 
      advancedFilters.type !== 'all' ||
      advancedFilters.genre !== 'all' ||
      advancedFilters.country !== 'all' ||
      advancedFilters.dubbed !== 'all' ||
      advancedFilters.fromYear !== '' ||
      advancedFilters.toYear !== '' ||
      (advancedFilters.ratingFrom !== '1' && advancedFilters.ratingFrom !== 'all') ||
      (advancedFilters.ratingTo !== '10' && advancedFilters.ratingTo !== 'all') ||
      advancedFilters.sort !== 'newest';

    if (searchQuery.trim()) {
      const cleanQ = searchQuery.trim().toLowerCase();
      
      if (hasActiveFilters) {
        // Advanced filters are active -> keep matching query without limits
        results = results.filter(item => 
          item.title.toLowerCase().includes(cleanQ) ||
          item.englishTitle?.toLowerCase().includes(cleanQ)
        );
      } else {
        // Normal search -> smart matching & ranking, maximum 30 results
        const words = cleanQ.split(/\s+/).filter(w => w.length > 0);
        const scoredItems = results.map(item => {
          let score = 0;
          const titleLower = item.title.toLowerCase();
          const engTitleLower = item.englishTitle?.toLowerCase() || '';

          if (titleLower === cleanQ || engTitleLower === cleanQ) {
            score += 1000;
          } else if (titleLower.startsWith(cleanQ) || engTitleLower.startsWith(cleanQ)) {
            score += 500;
          } else if (titleLower.includes(cleanQ) || engTitleLower.includes(cleanQ)) {
            score += 200;
          }

          words.forEach(word => {
            if (word.length >= 2) {
              if (titleLower.includes(word) || engTitleLower.includes(word)) {
                score += 50;
              }
            } else if (word.length === 1) {
              if (titleLower.includes(word) || engTitleLower.includes(word)) {
                score += 10;
              }
            }
          });

          return { item, score };
        });

        results = scoredItems
          .filter(entry => entry.score > 0)
          .sort((a, b) => b.score - a.score)
          .map(entry => entry.item)
          .slice(0, 30);
        return results;
      }
    } else if (!hasActiveFilters) {
      return [];
    }

    if (advancedFilters.type !== 'all') {
      results = results.filter(item => 
        advancedFilters.type === 'series' ? item.isSeries : !item.isSeries
      );
    }

    if (advancedFilters.genre !== 'all') {
      results = results.filter(item => item.genres?.includes(advancedFilters.genre));
    }

    if (advancedFilters.fromYear) {
      const fromY = parseInt(advancedFilters.fromYear);
      if (!isNaN(fromY)) {
        results = results.filter(item => {
          const itemY = parseInt(item.year || "0");
          return !isNaN(itemY) && itemY >= fromY;
        });
      }
    }

    if (advancedFilters.toYear) {
      const toY = parseInt(advancedFilters.toYear);
      if (!isNaN(toY)) {
        results = results.filter(item => {
          const itemY = parseInt(item.year || "0");
          return !isNaN(itemY) && itemY <= toY;
        });
      }
    }

    if (advancedFilters.country !== 'all') {
      results = results.filter(item => {
        const itemCountry = iranian.some(x => x.id === item.id) ? 'ایران' :
                            indian.some(x => x.id === item.id) ? 'هند' :
                            korean.some(x => x.id === item.id) ? 'کره جنوبی' :
                            turkish.some(x => x.id === item.id) ? 'ترکیه' : 'آمریکا';
        return itemCountry === advancedFilters.country;
      });
    }

    if (advancedFilters.ratingFrom !== 'all') {
      const minRating = parseFloat(advancedFilters.ratingFrom);
      results = results.filter(item => {
        const itemRate = parseFloat(item.rating || "0");
        return itemRate >= minRating;
      });
    }

    if (advancedFilters.ratingTo !== 'all') {
      const maxRating = parseFloat(advancedFilters.ratingTo);
      results = results.filter(item => {
        const itemRate = parseFloat(item.rating || "0");
        return itemRate <= maxRating;
      });
    }

    if (advancedFilters.dubbed !== 'all') {
      if (advancedFilters.dubbed === 'dubbed') {
         results = results.filter(item => item.dubbed === true);
      } else if (advancedFilters.dubbed === 'subbed') {
         results = results.filter(item => item.dubbed === false || item.dubbed === undefined);
      }
    }

    // Sort
    if (advancedFilters.sort === 'newest') {
      results = [...results].sort((a, b) => parseInt(b.year || '0') - parseInt(a.year || '0'));
    } else if (advancedFilters.sort === 'oldest') {
      results = [...results].sort((a, b) => parseInt(a.year || '0') - parseInt(b.year || '0'));
    } else if (advancedFilters.sort === 'rating') {
      results = [...results].sort((a, b) => parseFloat(b.rating || '0') - parseFloat(a.rating || '0'));
    } else if (advancedFilters.sort === 'lowest_rating') {
      results = [...results].sort((a, b) => parseFloat(a.rating || '0') - parseFloat(b.rating || '0'));
    }

    return results;
  }, [searchQuery, advancedFilters]);

  const hasActiveSearchFilters = useMemo(() => {
    return advancedFilters.type !== 'all' ||
      advancedFilters.genre !== 'all' ||
      advancedFilters.country !== 'all' ||
      advancedFilters.dubbed !== 'all' ||
      advancedFilters.fromYear !== '' ||
      advancedFilters.toYear !== '' ||
      (advancedFilters.ratingFrom !== '1' && advancedFilters.ratingFrom !== 'all') ||
      (advancedFilters.ratingTo !== '10' && advancedFilters.ratingTo !== 'all') ||
      advancedFilters.sort !== 'newest';
  }, [advancedFilters]);

  const handleSubCategoryClick = (category: string) => {
    setOpenSubCategory(openSubCategory === category ? null : category);
  };

  return (
    <div className={`w-full min-h-screen font-vazirmatn mx-auto max-w-md relative shadow-2xl overflow-hidden ${isDarkMode ? 'bg-black/80 text-white' : 'bg-[#f0f2f5] text-gray-900'}`}>
      
      {/* Main Content */}
      <div className={`transition-opacity duration-300 ${(isSearchOpen || showBoxOffice || selectedPerson) ? 'hidden opacity-0 pointer-events-none' : 'opacity-100'} ${isMenuOpen ? 'pointer-events-none' : ''}`}>
        
        {/* Top Navigation (Fixed) */}
        {(activeTab === 'home' || activeTab === 'animation') && (
          <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
            <button onClick={() => setIsMenuOpen(true)} className="menu-toggle-btn p-2 text-white hover:text-gray-300 transition-colors">
              <svg viewBox="0 0 24 24" className="w-6 h-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <line x1="9" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="14" y1="18" x2="20" y2="18" />
              </svg>
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
              <Play className="w-5 h-5 text-[#ffb800] fill-[#ffb800]" />
              <span className="text-white font-black text-xl tracking-wider font-sans">BEST FILM</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setIsSearchOpen(true)} className="p-2 text-white hover:text-gray-300 transition-colors">
                <Search className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        )}

        {/* Top Fade for Nav */}
        {(activeTab === 'home' || activeTab === 'animation') && (
          <div className="absolute top-0 left-0 right-0 h-28 z-10 pointer-events-none bg-gradient-to-b from-black/60 via-black/35 to-transparent"></div>
        )}

        {activeTab === 'home' && (
          <div className="pb-6 pt-0">
            {/* Hero Section (Single Focus) */}
            <div className="w-full mb-3.5 relative">
              <div 
                className="relative w-full aspect-[3/3.15] rounded-b-2xl overflow-hidden shadow-2xl bg-gray-900 cursor-pointer"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleTouchStart}
                onMouseUp={handleTouchEnd}
                onClick={() => setSelectedMedia(heroData[currentHeroIndex])}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentHeroIndex}
                    initial={{ opacity: 0, x: -80 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 80 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                     <img 
                       src={heroData[currentHeroIndex]?.image} 
                       alt={heroData[currentHeroIndex]?.title} 
                       className="w-full h-full object-cover movie-poster" 
                       referrerPolicy="no-referrer"
                     />
                     
                     {/* Bottom shadow overlay for play button and indicator dots legibility */}
                     {isDarkMode ? (
                        <div className="absolute inset-x-0 bottom-0 h-[37px] bg-gradient-to-t from-black/98 via-black/45 to-transparent pointer-events-none"></div>
                     ) : (
                        <div className="absolute inset-x-0 bottom-0 h-[37px] bg-gradient-to-t from-[#f0f2f5]/98 via-[#f0f2f5]/45 to-transparent pointer-events-none"></div>
                     )}
                     
                     {/* Content (Symmetric, button inside, NO title anymore!) */}
                     <div className="absolute bottom-[17px] left-0 right-0 px-4 z-10 flex flex-col items-center justify-center text-center" dir="rtl">
                        <button className="w-full max-w-[190px] bg-[#ffb800] hover:bg-yellow-500 text-black text-sm font-bold py-2.5 rounded-[12px] flex justify-center items-center gap-2 transition-colors shadow-lg shadow-black/40">
                           <Play className="w-4 h-4 fill-black" />
                           تماشا کنید
                        </button>
                     </div>
                  </motion.div>
                </AnimatePresence>

                {/* Dots placed inside the poster card, at the bottom */}
                <div className="absolute bottom-[1px] left-0 right-0 flex justify-center items-center gap-1.5 z-20 pointer-events-none">
                   {heroData.map((_, idx) => (
                      <div key={idx} className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${idx === currentHeroIndex ? 'bg-white scale-125' : 'bg-white/40'}`}></div>
                   ))}
                </div>
              </div>
            </div>

            {/* Sections */}
            <div className="py-2">
              <Section title="فیلم‌های بروز شده" items={newMovies} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("فیلم‌های بروز شده", newMovies)} />
              <Section title="سریال‌های بروز شده" items={updatedSeries} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("سریال‌های بروز شده", updatedSeries)} />
              <Section title="انیمیشن‌های بروز شده" items={updatedAnimations} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("انیمیشن‌های بروز شده", updatedAnimations)} />
              
              {/* Collections Section */}
              <CollectionSection 
                title="کالکشن ها" 
                items={collections} 
                isDarkMode={isDarkMode} 
                onItemClick={(item) => navigateToViewMore(item.title, item.items || [])}
                onViewMore={() => navigateToViewMore("کالکشن ها", collections)} 
              />
              
              <Section title="هندی" items={indian} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("هندی", indian)} />
              <Section title="مستند" items={documentaries} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("مستند", documentaries)} />
              <Section title="نوستالژیک" items={nostalgic} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("نوستالژیک", nostalgic)} />
              <ComingSoonSection title="بزودی" items={comingSoon} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("بزودی", comingSoon)} />
              <Section title="انیمه ها" items={updatedAnimes} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("انیمه ها", updatedAnimes)} />
              <Section title="سریال های شرقی" items={korean} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("سریال های شرقی", korean)} />
              <Section title="اکشن" items={actionMovies} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("اکشن", actionMovies)} />
            </div>
          </div>
        )}

        {activeTab === 'articles' && (
          <ArticlesPage 
            isDarkMode={isDarkMode} 
            likes={likes}
            toggleLike={toggleLike}
            dislikes={dislikes}
            toggleDislike={toggleDislike}
            onOpenAuth={() => setShowAuth(true)}
          />
        )}

        {activeTab === 'animation' && (
          <div className="pb-6 pt-0">
            {/* Hero Section (Single Focus) */}
            <div className="w-full mb-3.5 relative">
              <div 
                className="relative w-full aspect-[3/3.15] rounded-b-2xl overflow-hidden shadow-2xl bg-gray-900 cursor-pointer"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleAnimationTouchEnd}
                onMouseDown={handleTouchStart}
                onMouseUp={handleAnimationTouchEnd}
                onClick={() => setSelectedMedia(animationHeroData[currentAnimationHeroIndex])}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentAnimationHeroIndex}
                    initial={{ opacity: 0, x: -80 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 80 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                     <img 
                       src={animationHeroData[currentAnimationHeroIndex]?.image} 
                       alt={animationHeroData[currentAnimationHeroIndex]?.title} 
                       className="w-full h-full object-cover movie-poster" 
                       referrerPolicy="no-referrer"
                     />
                     
                     {/* Bottom shadow overlay for play button and indicator dots legibility */}
                     {isDarkMode ? (
                        <div className="absolute inset-x-0 bottom-0 h-[37px] bg-gradient-to-t from-black/98 via-black/45 to-transparent pointer-events-none"></div>
                     ) : (
                        <div className="absolute inset-x-0 bottom-0 h-[37px] bg-gradient-to-t from-[#f0f2f5]/98 via-[#f0f2f5]/45 to-transparent pointer-events-none"></div>
                     )}
                     
                     {/* Content (Symmetric, button inside, NO title anymore!) */}
                     <div className="absolute bottom-[17px] left-0 right-0 px-4 z-10 flex flex-col items-center justify-center text-center" dir="rtl">
                        <button className="w-full max-w-[190px] bg-[#ffb800] hover:bg-yellow-500 text-black text-sm font-bold py-2.5 rounded-[12px] flex justify-center items-center gap-2 transition-colors shadow-lg shadow-black/40">
                           <Play className="w-4 h-4 fill-black" />
                           تماشا کنید
                        </button>
                     </div>
                  </motion.div>
                </AnimatePresence>

                {/* Dots placed inside the poster card, at the bottom */}
                <div className="absolute bottom-[1px] left-0 right-0 flex justify-center items-center gap-1.5 z-20 pointer-events-none">
                   {animationHeroData.map((_, idx) => (
                      <div key={idx} className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${idx === currentAnimationHeroIndex ? 'bg-white scale-125' : 'bg-white/40'}`}></div>
                   ))}
                </div>
              </div>
            </div>

            {/* Sections */}
            <div className="py-2">
              {(() => {
                const animAction = allSearchData.filter(item => 
                  item.title.includes('عنکبوتی') || 
                  item.title.includes('تایتان') || 
                  item.title.includes('جوجوتسو') || 
                  item.title.includes('شیطان کش') || 
                  item.title.includes('ماتریکس') || 
                  item.title.includes('مکس دیوانه') || 
                  item.title.includes('انتقام') ||
                  item.title.includes('جان ویک')
                );
                
                const animAdventure = allSearchData.filter(item => 
                  item.title.includes('پاندا') || 
                  item.title.includes('درون و بیرون') || 
                  item.title.includes('المنتال') || 
                  item.title.includes('وان پیچ') || 
                  item.title.includes('ستاره') ||
                  item.title.includes('آواتار')
                );

                const animMystery = allSearchData.filter(item => 
                  item.title.includes('کارآگاه') || 
                  item.title.includes('شرقی') || 
                  item.title.includes('شیادان') || 
                  item.title.includes('چرنوبیل') || 
                  item.title.includes('مرکب')
                );

                const animSciFi = allSearchData.filter(item => 
                  item.title.includes('ماتریکس') || 
                  item.title.includes('میان‌ستاره‌ای') || 
                  item.title.includes('تلقین') || 
                  item.title.includes('عنکبوتی') || 
                  item.title.includes('آواتار')
                );

                const animHorror = allSearchData.filter(item => 
                  item.title.includes('لبخند') || 
                  item.title.includes('قطار بوسان') || 
                  item.title.includes('چرنوبیل') || 
                  item.title.includes('شیطان کش')
                );

                const animFantasy = allSearchData.filter(item => 
                  item.title.includes('درون و بیرون') || 
                  item.title.includes('المنتال') || 
                  item.title.includes('خاندان اژدها') || 
                  item.title.includes('هری پاتر') || 
                  item.title.includes('حمله به تایتان')
                );

                return (
                  <>
                    <Section title="انیمیشن های بروز شده" items={updatedAnimations} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("انیمیشن های بروز شده", updatedAnimations)} />
                    <Section title="انیمه های بروز شده" items={updatedAnimes} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("انیمه های بروز شده", updatedAnimes)} />
                    <Section title="سریال های بروز شده" items={updatedSeries} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("سریال های بروز شده", updatedSeries)} />
                    
                    <CollectionSection 
                      title="کالکشن ها" 
                      items={collections.filter(c => c.title === 'ماشین ها')} 
                      isDarkMode={isDarkMode} 
                      onItemClick={(item) => navigateToViewMore(item.title, item.items || [])}
                      onViewMore={() => navigateToViewMore("کالکشن ها", collections.filter(c => c.title === 'ماشین ها'))} 
                    />

                    <Section title="اکشن" items={animAction} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("اکشن", animAction)} />
                    <Section title="ماجراجویی" items={animAdventure} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("ماجراجویی", animAdventure)} />
                    <Section title="معمایی" items={animMystery} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("معمایی", animMystery)} />
                    <ComingSoonSection title="بزودی" items={comingSoon} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("بزودی", comingSoon)} />
                    <Section title="تخیلی" items={animSciFi} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("تخیلی", animSciFi)} />
                    <Section title="ترسناک" items={animHorror} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("ترسناک", animHorror)} />
                    <Section title="فانتزی" items={animFantasy} isDarkMode={isDarkMode} onItemClick={setSelectedMedia} onViewMore={() => navigateToViewMore("فانتزی", animFantasy)} />
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {activeTab === 'reels' && (
          <ReelsPage 
            reels={reelsData}
            isDarkMode={isDarkMode} 
            likes={likes}
            toggleLike={toggleLike}
            dislikes={dislikes}
            toggleDislike={toggleDislike}
            onItemClick={setSelectedMedia}
          />
        )}

        {activeTab === 'watched' && (
          <WatchedPage 
            isDarkMode={isDarkMode} 
            watched={watched} 
            onItemClick={setSelectedMedia} 
          />
        )}

        {activeTab === 'favorites' && (
          <FavoritesPage 
            isDarkMode={isDarkMode} 
            favorites={favorites} 
            onItemClick={setSelectedMedia} 
          />
        )}

        {activeTab === 'profile' && (
          <ProfilePage 
            isDarkMode={isDarkMode} 
            setIsDarkMode={setIsDarkMode}
            favoritesCount={favorites.length}
            watchedCount={watched.length}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={handleSetIsLoggedIn}
            onLoginClick={() => setShowAuth(true)}
            onSupportClick={() => setShowSupport(true)}
            onRulesClick={() => setShowRules(true)}
            onDownloadAppClick={() => setShowDownloadApp(true)}
            onWatchedClick={() => setActiveTab('watched')}
          />
        )}
      </div>

      {/* Person Detail Page */}
      <AnimatePresence>
        {selectedPerson && (
          <PersonDetailPage 
            person={selectedPerson} 
            onClose={() => window.history.back()} 
            isDarkMode={isDarkMode} 
            onItemClick={setSelectedMedia}
          />
        )}
      </AnimatePresence>

      {/* Actors & Directors Page */}
      <AnimatePresence>
        {showActorsDirectors && (
          <ActorsDirectorsPage 
            onClose={() => window.history.back()}
            isDarkMode={isDarkMode}
            onPersonSelect={(p) => {
              setSelectedPerson(p);
            }}
          />
        )}
      </AnimatePresence>

      {/* Box Office Page */}
      <AnimatePresence>
        {showBoxOffice && (
          <BoxOfficePage 
            onClose={() => window.history.back()}
            isDarkMode={isDarkMode}
            onMovieClick={(title) => {
              const matched = allSearchData.find(item => 
                item.title?.toLowerCase().includes(title.toLowerCase()) || 
                (item.farsiTitle && item.farsiTitle.includes(title))
              );
              if (matched) {
                setSelectedMedia(matched);
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* User Suggestions Page */}
      <AnimatePresence>
        {showUserSuggestions && (
          <UserSuggestionsPage 
            onClose={() => window.history.back()}
            isDarkMode={isDarkMode}
            onItemClick={(item) => {
              setSelectedMedia(item);
            }}
          />
        )}
      </AnimatePresence>

      {/* Studios Page */}
      <AnimatePresence>
        {showStudios && (
          <StudiosPage 
            onClose={() => window.history.back()}
            isDarkMode={isDarkMode}
            onItemClick={(item) => {
              setSelectedMedia(item);
            }}
          />
        )}
      </AnimatePresence>

      {/* View More Page */}
      <AnimatePresence mode="wait">
        {viewMoreData && (
          <motion.div
            key="view-more-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 z-40 overflow-y-auto overscroll-y-contain ${isDarkMode ? 'bg-[#0b0c10]' : 'bg-[#f4f6fa]'}`}
          >
            <ViewMorePage 
              isDarkMode={isDarkMode} 
              data={viewMoreData} 
              onBack={() => {
                if (viewMoreData.previous) {
                  setViewMoreData(viewMoreData.previous);
                } else {
                  setViewMoreData(null);
                }
              }} 
              onItemClick={(item) => {
                const isInsideCollectionsGrid = viewMoreData.title === "کالکشن ها";
                if (isInsideCollectionsGrid) {
                  navigateToViewMore(item.title, item.items || [], true);
                } else {
                  setSelectedMedia(item);
                }
              }} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Media Detail Page */}
      <AnimatePresence mode="wait">
        {selectedMedia && (
          <MediaDetailPage 
            key={selectedMedia.id}
            item={selectedMedia} 
            onClose={() => window.history.back()} 
            onOpenMenu={() => setIsMenuOpen(true)}
            isDarkMode={isDarkMode} 
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            likes={likes}
            toggleLike={toggleLike}
            dislikes={dislikes}
            toggleDislike={toggleDislike}
            onPersonClick={setSelectedPerson}
            onItemClick={setSelectedMedia}
            onGenreClick={(genre) => {
              setSelectedMedia(null);
              setSearchQuery('');
              setAdvancedFilters(prev => ({ ...prev, genre }));
              setViewMoreData({ title: `ژانر: ${genre}`, items: allSearchData.sort(() => 0.5 - Math.random()).slice(0, 12) });
            }}
            onCountryClick={(country) => {
              setSelectedMedia(null);
              setSearchQuery('');
              setAdvancedFilters(prev => ({ ...prev, country }));
              setViewMoreData({ title: `کشور: ${country}`, items: allSearchData.sort(() => 0.5 - Math.random()).slice(0, 12) });
            }}
            advancedFilters={advancedFilters}
            addToWatched={addToWatched}
            onScroll={(e) => {
              const currentScrollY = e.currentTarget.scrollTop;
              if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setShowNav(false);
              } else if (currentScrollY < lastScrollY) {
                setShowNav(true);
              }
              setLastScrollY(currentScrollY);
            }}
          />
        )}
      </AnimatePresence>

      {/* New Pages */}
      <AnimatePresence mode="wait">
        {showAuth && (
          <motion.div
            key="auth-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-inherit"
          >
            <AuthPage 
              isDarkMode={isDarkMode} 
              onBack={() => window.history.back()} 
              onLoginSuccess={() => handleSetIsLoggedIn(true)} 
            />
          </motion.div>
        )}
        {showRules && (
          <motion.div
            key="rules-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-inherit"
          >
            <RulesPage isDarkMode={isDarkMode} onBack={() => window.history.back()} />
          </motion.div>
        )}
        {showDownloadApp && (
          <motion.div
            key="download-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-inherit"
          >
            <DownloadAppPage isDarkMode={isDarkMode} onBack={() => window.history.back()} />
          </motion.div>
        )}
        {showSettings && (
          <motion.div
            key="settings-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-inherit"
          >
            <SettingsPage isDarkMode={isDarkMode} onBack={() => window.history.back()} toggleTheme={() => setIsDarkMode(!isDarkMode)} />
          </motion.div>
        )}
        {showSupport && (
          <motion.div
            key="support-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-inherit"
          >
            <SupportPage 
              isDarkMode={isDarkMode} 
              onBack={() => window.history.back()} 
              isLoggedIn={isLoggedIn}
              onLoginClick={() => {
                setShowSupport(false);
                setShowAuth(true);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <div className={`fixed bottom-0 left-0 right-0 z-[60] flex justify-center pointer-events-none transition-transform duration-300 ease-in-out ${(!showNav || isSearchOpen || isMenuOpen || isDownloadPopupOpen) ? 'translate-y-[200%]' : 'translate-y-0'}`}>
        <div className={`pointer-events-auto w-full max-w-md relative ${isDarkMode ? 'bg-[#0f0f10] text-white' : 'bg-white text-gray-900'} px-2 py-2 shadow-[0_-8px_30px_rgba(0,0,0,0.3)]`}>
          {/* Elegant razor-thin glow line with a soft halo of light */}
          <div className={`absolute top-0 left-0 right-0 h-[1.2px] ${isDarkMode ? 'bg-gradient-to-r from-transparent via-white/15 to-transparent' : 'bg-gradient-to-r from-transparent via-black/10 to-transparent'}`} />
          <div className={`absolute top-[-1px] left-0 right-0 h-[3px] opacity-40 blur-[1px] ${isDarkMode ? 'bg-gradient-to-r from-transparent via-white/20 to-transparent' : 'bg-gradient-to-r from-transparent via-black/5 to-transparent'}`} />
          
          <div className="flex justify-around items-center" dir="rtl">
            <NavItem icon={<Home className="w-5 h-5" />} label="خانه" active={activeTab === 'home'} isDarkMode={isDarkMode} onClick={() => handleTabClick('home')} />
            <NavItem 
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  {/* Crescent Moon cradling from the bottom-left */}
                  <path 
                    d="M17.5 5.5 A 7.5 7.5 0 0 0 7.5 17 A 7 7 0 0 1 17.5 5.5" 
                    fill="currentColor" 
                  />
                  
                  {/* The Star */}
                  <polygon 
                    points="18.5,4.0 19.0,5.0 20.1,5.0 19.2,5.7 19.5,6.8 18.5,6.1 17.5,6.8 17.8,5.7 16.9,5.0 18.0,5.0" 
                    fill="currentColor" 
                  />

                  {/* Kid Group */}
                  <g>
                    {/* Cape blowing backwards to the left */}
                    <path 
                      d="M13.3 10.2 C11.0 10.8 9.5 11.2 9.2 12.5 C10.1 13.5 10.8 13.2 11.2 14.0 C12.2 13.2 12.8 12.2 13.5 11.2 Z" 
                      fill="currentColor" 
                    />
                    
                    {/* Body / Clothes */}
                    <path 
                      d="M13.4 10.5 L14.7 14.8 C14.0 15.2 13.0 14.8 12.5 14.0 Z" 
                      fill="currentColor" 
                    />
                    
                    {/* Head - beautiful profile looking up and right */}
                    <path 
                      d="M13.0 9.2 C13.0 7.8 14.2 7.0 15.4 7.2 C16.0 7.3 16.4 7.7 16.6 8.3 C17.0 8.4 17.3 8.6 17.5 8.9 C17.3 9.3 17.0 9.4 16.7 9.4 C16.5 10.0 16.1 10.4 15.4 10.5 C14.4 10.6 13.0 10.2 13.0 9.2 Z" 
                      fill="currentColor" 
                    />
                    
                    {/* Reaching Arm */}
                    <path 
                      d="M14.6 9.4 L17.8 6.5 C18.1 6.2 18.3 6.4 18.1 6.8 L15.2 10.2 Z" 
                      fill="currentColor" 
                    />
                    
                    {/* Left Leg (bent) */}
                    <path 
                      d="M12.8 14.5 L11.8 16.8 C11.6 17.2 11.2 17.2 11.1 16.8 L12.1 14.5 Z" 
                      fill="currentColor" 
                    />
                    
                    {/* Right Leg (straight / floating) */}
                    <path 
                      d="M13.8 14.6 L13.0 17.8 C12.8 18.2 12.4 18.2 12.3 17.8 L13.1 14.6 Z" 
                      fill="currentColor" 
                    />
                  </g>
                </svg>
              } 
              label="انیمیشن" 
              active={activeTab === 'animation'}
              isDarkMode={isDarkMode}
              onClick={() => handleTabClick('animation')}
            />
            <NavItem 
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="4" width="12" height="16" rx="3" />
                  <path d="M2 8v8" />
                  <path d="M22 8v8" />
                  <polygon points="10 10 14 12 10 14 10 10" />
                </svg>
              } 
              label="کوتاه" 
              active={activeTab === 'reels'}
              isDarkMode={isDarkMode}
              onClick={() => handleTabClick('reels')}
            />
            <NavItem 
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
              } 
              label="بلاگ" 
              active={activeTab === 'articles'}
              isDarkMode={isDarkMode}
              onClick={() => handleTabClick('articles')}
            />
            <NavItem icon={<Heart className="w-5 h-5" />} label="پسندیده ها" active={activeTab === 'favorites'} isDarkMode={isDarkMode} onClick={() => handleTabClick('favorites')} />
            <NavItem icon={<User className="w-5 h-5" />} label="پروفایل" active={activeTab === 'profile'} isDarkMode={isDarkMode} onClick={() => handleTabClick('profile')} />
          </div>
        </div>
      </div>

      {/* Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/15 backdrop-blur-[2px] z-40"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Sidebar */}
            <motion.div 
              id="sidebar-menu-container"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 bottom-0 w-[75%] max-w-[320px] z-50 flex flex-col shadow-2xl overscroll-contain ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-white'}`}
              dir="rtl"
            >
              <div className="p-5 flex flex-col h-full">
                {/* Header: Close & Brand */}
                <div className={`relative flex items-center justify-center mb-8 w-full border-b ${isDarkMode ? 'border-white/10' : 'border-black/5'} pb-4`}>
                  {/* Logo and Brand - perfectly centered */}
                  <div className="flex items-center gap-2">
                    <Play className="w-5 h-5 text-[#ffb800] fill-[#ffb800]" />
                    <span className={`font-black text-lg tracking-wider font-sans ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>BEST FILM</span>
                  </div>
                  {/* Close Button - absolutely positioned on the left side of the header */}
                  <button onClick={() => setIsMenuOpen(false)} className={`absolute left-0 p-1 rounded-full transition-colors ${isDarkMode ? 'text-white hover:bg-white/10' : 'text-gray-900 hover:bg-black/5'}`}>
                    <X className="w-7 h-7" />
                  </button>
                </div>

                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto hide-scrollbar overscroll-contain">
                  <div className="space-y-4 pt-2">
                    {/* Category Accordion */}
                    <div className="flex flex-col">
                      <button 
                        onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                        className={`flex items-center p-4 rounded-2xl transition-colors w-full border ${isDarkMode ? 'bg-[#222222]/50 border-white/5 hover:bg-[#2c2c2c]/50 text-white' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-900'} shadow-sm`}
                      >
                        <LayoutGrid className="w-5 h-5 text-[#ff3333] stroke-[2.5px] ml-3" />
                        <span className="font-bold ml-1">دسته بندی</span>
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 mr-auto ${isCategoryOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      <AnimatePresence>
                        {isCategoryOpen && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pr-11 py-2">
                              <button 
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  setSelectedMedia(null);
                                  setSearchQuery('');
                                  const movies = allSearchData
                                    .filter(item => !item.isSeries)
                                    .reduce((acc, item) => {
                                      if (!acc.some(i => i.id === item.id)) acc.push(item);
                                      return acc;
                                    }, [] as typeof allSearchData)
                                    .sort((a, b) => parseFloat(b.rating || '0') - parseFloat(a.rating || '0'));
                                  setViewMoreData({ title: '250 فیلم برتر', items: movies });
                                }}
                                className={`text-right py-2 text-sm font-medium transition-colors ${isDarkMode ? 'text-gray-400 hover:text-[#ff3333]' : 'text-gray-600 hover:text-[#ff3333]'}`}
                              >
                                250 فیلم برتر
                              </button>
                              <button 
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  setSelectedMedia(null);
                                  setSearchQuery('');
                                  const seriesList = allSearchData
                                    .filter(item => item.isSeries)
                                    .reduce((acc, item) => {
                                      if (!acc.some(i => i.id === item.id)) acc.push(item);
                                      return acc;
                                    }, [] as typeof allSearchData)
                                    .sort((a, b) => parseFloat(b.rating || '0') - parseFloat(a.rating || '0'));
                                  setViewMoreData({ title: '250 سریال برتر', items: seriesList });
                                }}
                                className={`text-right py-2 text-sm font-medium transition-colors ${isDarkMode ? 'text-gray-400 hover:text-[#ff3333]' : 'text-gray-600 hover:text-[#ff3333]'}`}
                              >
                                250 سریال برتر
                              </button>
                              
                              {/* Movies Subcategory */}
                              <div className="flex flex-col">
                                <button 
                                  onClick={() => handleSubCategoryClick('movies')}
                                  className={`flex items-center justify-between text-right py-2 text-sm font-medium transition-colors ${openSubCategory === 'movies' ? 'text-[#ff3333]' : (isDarkMode ? 'text-gray-400 hover:text-[#ff3333]' : 'text-gray-600 hover:text-[#ff3333]')}`}
                                >
                                  <span className="ml-1">فیلم</span>
                                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubCategory === 'movies' ? 'rotate-180 text-[#ff3333]' : 'text-gray-400'}`} />
                                </button>
                                <AnimatePresence>
                                  {openSubCategory === 'movies' && (
                                    <motion.div 
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="flex flex-col gap-1 pr-4 py-1 border-r border-gray-700/50 mr-2">
                                        {movieGenres.map(genre => (
                                          <button 
                                            key={genre} 
                                            onClick={(e) => {
                                              const el = e.currentTarget;
                                              el.style.color = '#ff3333';
                                              setTimeout(() => {
                                                el.style.color = '';
                                                setIsMenuOpen(false);
                                                setAdvancedFilters(prev => ({ ...prev, type: 'movie', genre }));
                                                setViewMoreData({ title: `فیلم‌های ${genre}`, items: allSearchData.filter(item => !item.isSeries).sort(() => 0.5 - Math.random()).slice(0, 12) });
                                              }, 500);
                                            }}
                                            className={`text-right py-1.5 text-xs font-medium transition-colors ${isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
                                          >
                                            {genre}
                                          </button>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>

                              {/* Series Subcategory */}
                              <div className="flex flex-col">
                                <button 
                                  onClick={() => handleSubCategoryClick('series')}
                                  className={`flex items-center justify-between text-right py-2 text-sm font-medium transition-colors ${openSubCategory === 'series' ? 'text-[#ff3333]' : (isDarkMode ? 'text-gray-400 hover:text-[#ff3333]' : 'text-gray-600 hover:text-[#ff3333]')}`}
                                >
                                  <span className="ml-1">سریال</span>
                                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubCategory === 'series' ? 'rotate-180 text-[#ff3333]' : 'text-gray-400'}`} />
                                </button>
                                <AnimatePresence>
                                  {openSubCategory === 'series' && (
                                    <motion.div 
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="flex flex-col gap-1 pr-4 py-1 border-r border-gray-700/50 mr-2">
                                        {seriesGenres.map(genre => (
                                          <button 
                                            key={genre} 
                                            onClick={(e) => {
                                              const el = e.currentTarget;
                                              el.style.color = '#ff3333';
                                              setTimeout(() => {
                                                el.style.color = '';
                                                setIsMenuOpen(false);
                                                setAdvancedFilters(prev => ({ ...prev, type: 'series', genre }));
                                                setViewMoreData({ title: `سریال‌های ${genre}`, items: allSearchData.filter(item => item.isSeries).sort(() => 0.5 - Math.random()).slice(0, 12) });
                                              }, 500);
                                            }}
                                            className={`text-right py-1.5 text-xs font-medium transition-colors ${isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
                                          >
                                            {genre}
                                          </button>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>

                              {/* Countries Subcategory */}
                              <div className="flex flex-col">
                                <button 
                                  onClick={() => handleSubCategoryClick('countries')}
                                  className={`flex items-center justify-between text-right py-2 text-sm font-medium transition-colors ${openSubCategory === 'countries' ? 'text-[#ff3333]' : (isDarkMode ? 'text-gray-400 hover:text-[#ff3333]' : 'text-gray-600 hover:text-[#ff3333]')}`}
                                >
                                  <span className="ml-1">کشور</span>
                                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubCategory === 'countries' ? 'rotate-180 text-[#ff3333]' : 'text-gray-400'}`} />
                                </button>
                                <AnimatePresence>
                                  {openSubCategory === 'countries' && (
                                    <motion.div 
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="flex flex-col gap-1 pr-4 py-1 border-r border-gray-700/50 mr-2 max-h-48 overflow-y-auto scrollbar-thin">
                                        {COUNTRIES_LIST.map(country => (
                                          <button 
                                            key={country} 
                                            onClick={(e) => {
                                              const el = e.currentTarget;
                                              el.style.color = '#ff3333';
                                              setTimeout(() => {
                                                el.style.color = '';
                                                setIsMenuOpen(false);
                                                setSelectedMedia(null);
                                                setSearchQuery('');
                                                setAdvancedFilters(prev => ({ ...prev, country }));
                                                setViewMoreData({ title: `کشور: ${country}`, items: allSearchData.sort(() => 0.5 - Math.random()).slice(0, 12) });
                                              }, 500);
                                            }}
                                            className={`text-right py-1.5 text-xs font-medium transition-colors ${isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
                                          >
                                            {country}
                                          </button>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Studios option */}
                    <button 
                      onClick={() => { setIsMenuOpen(false); setShowStudios(true); }}
                      className={`flex items-center p-4 rounded-2xl transition-colors w-full border ${isDarkMode ? 'bg-[#222222]/50 border-white/5 hover:bg-[#2c2c2c]/50 text-white' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-900'} shadow-sm`}
                    >
                      <Film className="w-5.5 h-5.5 text-yellow-500 ml-3" />
                      <span className="font-bold ml-1">استودیوها</span>
                    </button>

                    {/* Actors / Directors option */}
                    <button 
                      onClick={() => { setIsMenuOpen(false); setShowActorsDirectors(true); }}
                      className={`flex items-center p-4 rounded-2xl transition-colors w-full border ${isDarkMode ? 'bg-[#222222]/50 border-white/5 hover:bg-[#2c2c2c]/50 text-white' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-900'} shadow-sm`}
                    >
                      <OscarIcon className="w-6.5 h-6.5 ml-3" />
                      <span className="font-bold ml-1">هنرمندان</span>
                    </button>

                    {/* User Suggestions option */}
                    <button 
                      onClick={() => { setIsMenuOpen(false); setShowUserSuggestions(true); }}
                      className={`flex items-center p-4 rounded-2xl transition-colors w-full border ${isDarkMode ? 'bg-[#222222]/50 border-white/5 hover:bg-[#2c2c2c]/50 text-white' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-900'} shadow-sm`}
                    >
                      <Star className="w-5.5 h-5.5 text-blue-500 fill-blue-500 ml-3" />
                      <span className="font-bold ml-1">پیشنهاد کاربران</span>
                    </button>

                    {/* Box Office option */}
                    <button 
                      onClick={() => { setIsMenuOpen(false); setShowBoxOffice(true); }}
                      className={`flex items-center p-4 rounded-2xl transition-colors w-full border ${isDarkMode ? 'bg-[#222222]/50 border-white/5 hover:bg-[#2c2c2c]/50 text-white' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-900'} shadow-sm`}
                    >
                      <TrendingUp className="w-5 h-5 text-[#10b981] stroke-[2.5px] ml-3" />
                      <span className="font-bold ml-1">باکس آفیس</span>
                    </button>

                    {/* New Menu Items */}
                    <button 
                      onClick={() => { setIsMenuOpen(false); setShowDownloadApp(true); }}
                      className={`flex items-center p-4 rounded-2xl transition-colors w-full border ${isDarkMode ? 'bg-[#222222]/50 border-white/5 hover:bg-[#2c2c2c]/50 text-white' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-900'} shadow-sm`}
                    >
                      <Download className="w-5 h-5 text-[#ff9100] stroke-[2.5px] ml-3" />
                      <span className="font-bold ml-1">دانلود برنامه</span>
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ type: "tween", ease: "easeOut", duration: 0.18 }}
            className="absolute inset-0 z-50 flex flex-col bg-black text-white will-change-transform"
          >
            {/* Search Header */}
            <div className="flex items-center gap-2.5 p-4 pt-6 w-full max-w-full box-border" dir="rtl">
              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  setIsAdvancedSearchOpen(false);
                  if (document.activeElement instanceof HTMLElement) {
                    document.activeElement.blur();
                  }
                }}
                className={`flex-1 min-w-0 h-[48px] flex items-center rounded-2xl px-3 bg-white/10 border transition-all ${
                  isSearchFocused 
                    ? 'border-[#ffb800] ring-2 ring-[#ffb800]/20' 
                    : 'border-white/10'
                } shadow-sm`}
                dir="rtl"
              >
                {/* Search icon at the right end of the bar in RTL */}
                <button 
                  type="submit"
                  className="p-1 transition-colors text-white hover:text-[#ffb800] focus:outline-none flex items-center justify-center shrink-0 ml-1"
                >
                  <Search className="w-5 h-5 text-white stroke-[3.5px]" />
                </button>

                {/* Input in the middle */}
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    setIsSearchFocused(true);
                    setIsAdvancedSearchOpen(false);
                  }}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="جستجو کنید"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  className="flex-1 min-w-0 bg-transparent px-2 outline-none text-right text-sm text-white placeholder-zinc-400"
                  dir="rtl"
                />

                {/* Close/Back button at the left end of the bar in RTL */}
                <button 
                  type="button"
                  onClick={() => { 
                    if (navStack.includes('search')) {
                      window.history.back();
                    } else {
                      setIsSearchOpen(false); 
                      setIsAdvancedSearchOpen(false); 
                    }
                  }} 
                  className="p-1 transition-colors text-white hover:text-[#ffb800] focus:outline-none flex items-center justify-center shrink-0 mr-1"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </form>
              <button 
                onClick={() => {
                  const targetState = !isAdvancedSearchOpen;
                  setIsAdvancedSearchOpen(targetState);
                  if (targetState) {
                    setIsSearchFocused(false);
                    searchInputRef.current?.blur();
                  }
                }}
                className={`w-[48px] h-[48px] shrink-0 rounded-2xl flex items-center justify-center bg-white/10 border transition-all duration-200 outline-none focus:outline-none focus:ring-0 active:outline-none focus-visible:outline-none ${
                  isAdvancedSearchOpen 
                    ? 'border-[#ffb800] ring-2 ring-[#ffb800]/20 text-[#ffb800]' 
                    : 'border-white/10 text-white hover:text-[#ffb800]'
                } shadow-sm`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-100">
                  <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a2 2 0 0 1-.6 1.4l-4.8 4.8a2 2 0 0 0-.6 1.4v3.4a2 2 0 0 1-1.1 1.8l-2 1a2 2 0 0 1-2.9-1.8v-4.4a2 2 0 0 0-.6-1.4L4.6 8.9A2 2 0 0 1 4 7.5V6z" />
                </svg>
              </button>
            </div>

            {/* Advanced Search Panel */}
            <AnimatePresence>
              {isAdvancedSearchOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden px-4 pb-4 bg-black"
                >
                  <div className="p-4 rounded-2xl grid grid-cols-2 gap-3.5 bg-white/10 border border-white/10 shadow-sm" dir="rtl">
                    {/* Type Filter */}
                    <div className="flex flex-col gap-1 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">نوع محتوا</label>
                      <select 
                        value={tempFilters.type}
                        onChange={(e) => setTempFilters({...tempFilters, type: e.target.value})}
                        className="text-sm p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                        dir="rtl"
                      >
                        <option value="all" className="bg-zinc-900">همه</option>
                        <option value="movie" className="bg-zinc-900">فیلم</option>
                        <option value="series" className="bg-zinc-900">سریال</option>
                      </select>
                    </div>

                    {/* Sort Filter */}
                    <div className="flex flex-col gap-1 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">مرتب‌سازی</label>
                      <select 
                        value={tempFilters.sort}
                        onChange={(e) => setTempFilters({...tempFilters, sort: e.target.value})}
                        className="text-sm p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                        dir="rtl"
                      >
                        <option value="newest" className="bg-zinc-900">جدیدترین</option>
                        <option value="oldest" className="bg-zinc-900">قدیمی‌ترین</option>
                        <option value="rating" className="bg-zinc-900">بیشترین امتیاز</option>
                        <option value="lowest_rating" className="bg-zinc-900">کمترین امتیاز</option>
                      </select>
                    </div>

                    {/* Genre Filter */}
                    <div className="flex flex-col gap-1 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">ژانر</label>
                      <select 
                        value={tempFilters.genre}
                        onChange={(e) => setTempFilters({...tempFilters, genre: e.target.value})}
                        className="text-sm p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                        dir="rtl"
                      >
                        <option value="all" className="bg-zinc-900">همه</option>
                        {GENRES_LIST.map(g => (
                          <option key={g} value={g} className="bg-zinc-900">{g}</option>
                        ))}
                      </select>
                    </div>

                    {/* Dubbed/Subbed Filter */}
                    <div className="flex flex-col gap-1 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">دوبله/زیرنویس</label>
                      <select 
                        value={tempFilters.dubbed}
                        onChange={(e) => setTempFilters({...tempFilters, dubbed: e.target.value})}
                        className="text-sm p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                        dir="rtl"
                      >
                        <option value="all" className="bg-zinc-900">همه</option>
                        <option value="dubbed" className="bg-zinc-900">دوبله</option>
                        <option value="subbed" className="bg-zinc-900">زیرنویس</option>
                      </select>
                    </div>

                    {/* Country Filter */}
                    <div className="flex flex-col gap-1 col-span-2 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">کشور سازنده</label>
                      <select 
                        value={tempFilters.country}
                        onChange={(e) => setTempFilters({...tempFilters, country: e.target.value})}
                        className="text-sm p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                        dir="rtl"
                      >
                        <option value="all" className="bg-zinc-900">همه</option>
                        {COUNTRIES_LIST.map(c => (
                          <option key={c} value={c} className="bg-zinc-900">{c}</option>
                        ))}
                      </select>
                    </div>

                    {/* Year Filter */}
                    <div className="flex flex-col gap-1 col-span-2 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">سال انتشار</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-medium min-w-[32px] text-zinc-400">از سال:</span>
                          <input 
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="1900"
                            value={tempFilters.fromYear}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (/^[0-9]*$/.test(val)) {
                                setTempFilters({...tempFilters, fromYear: val});
                              }
                            }}
                            className="w-full text-xs p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                            dir="rtl"
                          />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-medium min-w-[32px] text-zinc-400">تا سال:</span>
                          <input 
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder={currentYear.toString()}
                            value={tempFilters.toYear}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (/^[0-9]*$/.test(val)) {
                                setTempFilters({...tempFilters, toYear: val});
                              }
                            }}
                            className="w-full text-xs p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                            dir="rtl"
                          />
                        </div>
                      </div>
                      {(isYearInvalid(tempFilters.fromYear) || isYearInvalid(tempFilters.toYear)) && (
                        <span className="text-[11px] font-medium text-red-400 mt-1">نامعتبر</span>
                      )}
                    </div>

                    {/* Rating Filter */}
                    <div className="flex flex-col gap-1 col-span-2 font-vazirmatn">
                      <label className="text-xs font-bold text-zinc-300">امتیاز</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-medium min-w-[32px] text-zinc-400">از:</span>
                          <select 
                            value={tempFilters.ratingFrom}
                            onChange={(e) => setTempFilters({...tempFilters, ratingFrom: e.target.value})}
                            className="w-full text-xs p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                            dir="rtl"
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
                              <option key={num} value={num.toString()} className="bg-zinc-900">{num}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-medium min-w-[32px] text-zinc-400">تا:</span>
                          <select 
                            value={tempFilters.ratingTo}
                            onChange={(e) => setTempFilters({...tempFilters, ratingTo: e.target.value})}
                            className="w-full text-xs p-2 rounded-xl border outline-none bg-white/5 border-white/10 text-white"
                            dir="rtl"
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
                              <option key={num} value={num.toString()} className="bg-zinc-900">{num}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Advanced Filter Action Search Button */}
                    <div className="col-span-2 pt-2">
                      <button 
                        onClick={() => {
                          const hasError = isYearInvalid(tempFilters.fromYear) || isYearInvalid(tempFilters.toYear);
                          if (!hasError) {
                            setAdvancedFilters(tempFilters);
                            setIsAdvancedSearchOpen(false);
                            if (document.activeElement instanceof HTMLElement) {
                              document.activeElement.blur();
                            }
                          }
                        }}
                        className={`w-full text-black transition-colors py-3 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg ${
                          isYearInvalid(tempFilters.fromYear) || isYearInvalid(tempFilters.toYear)
                            ? 'bg-zinc-500 cursor-not-allowed text-zinc-300'
                            : 'bg-[#ffb800] hover:bg-[#e0a200] shadow-[#ffb800]/10'
                        }`}
                        disabled={isYearInvalid(tempFilters.fromYear) || isYearInvalid(tempFilters.toYear)}
                      >
                        <Search className="w-4 h-4 text-black stroke-[2.5px]" />
                        جستجو
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results Grid */}
            <div className="flex-1 overflow-y-auto px-4 pb-48 text-white" dir="rtl">
              {(!searchQuery.trim() && !hasActiveSearchFilters) ? (
                <div className="flex flex-col items-center justify-center h-[55vh] text-zinc-400 gap-4">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg 
                      width="88" 
                      height="88" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      className="text-white opacity-70"
                    >
                      <defs>
                        <clipPath id="lens-clip-white">
                          <circle cx="10.5" cy="10.5" r="5.5" />
                        </clipPath>
                      </defs>

                      {/* Pure White Line Style Lens Circle */}
                      <motion.circle 
                        cx="10.5" 
                        cy="10.5" 
                        r="6.5" 
                        stroke="white" 
                        strokeWidth="1.8" 
                        strokeLinecap="round"
                        animate={{
                          scale: [1, 1.05, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{
                          duration: 3.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      
                      {/* Glass reflection accent (elegant static curve) */}
                      <path 
                        d="M8.5 7.5 C9 7, 10 7, 11 7.2" 
                        stroke="white" 
                        strokeWidth="0.8" 
                        strokeLinecap="round" 
                        opacity="0.3" 
                      />

                      {/* Pure White Line Style Handle */}
                      <motion.line 
                        x1="15.5" 
                        y1="15.5" 
                        x2="20.5" 
                        y2="20.5" 
                        stroke="white" 
                        strokeWidth="1.8" 
                        strokeLinecap="round"
                        animate={{
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{
                          duration: 3.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />

                      {/* Pure White Animated Sweep Line inside the Lens */}
                      <g clipPath="url(#lens-clip-white)">
                        <motion.line
                          x1="4"
                          y1="10.5"
                          x2="17"
                          y2="10.5"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          opacity="0.5"
                          animate={{
                            y: [-5, 5, -5]
                          }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      </g>
                    </svg>
                  </div>
                </div>
              ) : (
                <>
                  {searchQuery.trim() ? (
                    <div className="mt-4 mb-2 text-right">
                      <h3 className="text-sm font-bold text-zinc-300">نتایج جستجو برای "{searchQuery}"</h3>
                    </div>
                  ) : (
                    <div className="mt-4 mb-2 text-right">
                      <h3 className="text-sm font-bold text-zinc-300">نتایج جستجوی پیشرفته</h3>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3 mt-2">
                    {filteredResults.map((item) => (
                      <SearchCard 
                        key={item.id} 
                        item={item} 
                        isDarkMode={true} 
                        onClick={() => {
                          setSelectedMedia(item);
                        }} 
                      />
                    ))}
                  </div>
                </>
              )}
              <div className="h-28" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
