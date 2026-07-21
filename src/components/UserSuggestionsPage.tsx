import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Search, Sparkles, MessageSquareHeart, CheckCircle, User, Star, Clapperboard, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MediaItem } from '../types';
import { allSearchData } from '../mockData';
import UserMedal from './UserMedal';

import { getUserMedalTier } from '../utils/medal';

interface UserSuggestion {
  id: string;
  movie: MediaItem;
  reason: string;
  userName: string;
  userAvatar?: string;
  userMedal?: 'gold' | 'silver' | 'bronze' | 'none';
  date: string;
}

const AVAILABLE_GENRES = ['همه', 'اکشن', 'درام', 'علمی تخیلی', 'معمایی', 'جنایی', 'کمدی'];
const AVAILABLE_TYPES = [
  { id: 'all', label: 'همه' },
  { id: 'movie', label: 'فقط فیلم‌ها' },
  { id: 'series', label: 'فقط سریال‌ها' }
];

const FIRST_NAMES = ['امیررضا', 'سارا', 'علی', 'مهدی', 'فاطمه', 'محمد', 'زهرا', 'حسین', 'نیلوفر', 'آرمین', 'شایان', 'رها', 'بهرام', 'سهراب', 'فرشته', 'بابک', 'مریم', 'سامان', 'نگار', 'پیمان', 'شیرین', 'رضا', 'الهام', 'کامران', 'وحید'];
const LAST_NAMES = ['احمدی', 'فرهمند', 'حسینی', 'رضایی', 'کریمی', 'موسوی', 'نوری', 'عباسی', 'زارع', 'نیکزاد', 'صادقی', 'طاهری', 'شجاعی', 'باقری', 'مرادی', 'علیپور', 'راد', 'رحیمی', 'طهماسبی', 'صالحی'];
const AVATARS = ['🦁', '🦅', '🥷', '🐺', '🐲', '🧑‍🚀', '🐯', '🐼', '🦊', '🐨', '🐙', '🦖', '🦄', '🐝'];
const MEDALS: ('gold' | 'silver' | 'bronze' | 'none')[] = ['gold', 'silver', 'bronze', 'none'];
const REASONS = [
  "یکی از بهترین فیلم‌های درامی که تا به حال دیده‌ام. داستان فوق‌العاده قوی و تاثیرگذار با بازیگران بی‌نظیر که تا آخرین لحظه شما را با خود همراه می‌کند.",
  "جلوه‌های بصری خیره‌کننده، داستانی عمیق و پرکشش که شما را غرق در هیجان و تفکر می‌کند. حتما پیشنهاد می‌کنم تماشا کنید.",
  "موسیقی متن شاهکار به همراه کارگردانی خلاقانه این اثر را به یکی از ماندگارترین تجربه‌های سینمایی تبدیل کرده است.",
  "یک سریال فوق‌العاده با شخصیت‌پردازی‌های عمیق و پیچش‌های داستانی غیرمنتظره که ارزش وقت گذاشتن دارد.",
  "طراحی صحنه و لباس بی‌نظیر و فضاسازی بسیار قوی و چشم‌نواز که اتمسفری منحصر به فرد ایجاد کرده است.",
  "نگاهی عمیق به جامعه و روابط پیچیده انسانی با پایانی شگفت‌انگیز که تا مدت‌ها ذهن شما را درگیر خودش خواهد کرد.",
  "پر از هیجان، تعلیق و ریتم تند. برای کسانی که عاشق کارهای اکشن و معمایی هستند یک انتخاب بی‌نظیر و عالی است.",
  "این اثر به زیباترین شکل ممکن احساسات پاک انسانی را به تصویر می‌کشد. حتما ارزش دیدن دارد و پیشنهاد می‌کنم.",
  "بازی بازیگران فراتر از حد انتظار بود. دیالوگ‌های ماندگار و عمیق همراه با کارگردانی بسیار جسورانه و حرفه‌ای.",
  "یکی از خلاقانه‌ترین سناریوهای چند سال اخیر که ذهن مخاطب را به بهترین شکل ممکن به چالش و بازی می‌کشد."
];

const preSeededBase: UserSuggestion[] = [
  {
    id: 'pre-1',
    movie: allSearchData.find(m => m.title.includes('شوالیه تاریکی') || m.title.toLowerCase().includes('dark knight')) || allSearchData[0],
    reason: 'بازی شگفت‌انگیز هیث لجر و داستان فوق‌العاده عمیق و پرکشش کریستوفر نولان که مرزهای جدیدی برای فیلم‌های سینمایی تعریف کرد. حتماً با کیفیت بالا ببینید!',
    userName: 'امیررضا',
    userAvatar: '🧑‍🚀',
    userMedal: 'silver',
    date: '۱ ساعت پیش'
  },
  {
    id: 'pre-2',
    movie: allSearchData.find(m => m.title.includes('فروشنده') || m.title.includes('Inception') || m.title.toLowerCase().includes('inception')) || allSearchData[2] || allSearchData[1],
    reason: 'یک سناریوی بی‌نظیر که مفهوم خواب در خواب رو مطرح می‌کنه. جلوه‌های بصری و موسیقی هانس زیمر شما رو غرق در هیجان و تفکر می‌کنه.',
    userName: 'سارا احمدی',
    userAvatar: '🦁',
    userMedal: 'gold',
    date: '۳ ساعت پیش'
  },
  {
    id: 'pre-3',
    movie: allSearchData.find(m => m.title.includes('میان‌ستاره‌ای') || m.title.toLowerCase().includes('interstellar')) || allSearchData[1] || allSearchData[0],
    reason: 'شاهکار علمی تخیلی درباره سفر در فضا-زمان و عشق پدر و دختری که قوانین فیزیک را می‌شکند. بعد از این فیلم دید شما به زندگی تغییر می‌کنه.',
    userName: 'علی فرهمند',
    userAvatar: '🐺',
    userMedal: 'bronze',
    date: 'دیروز'
  }
];

const extraSuggestions: UserSuggestion[] = Array.from({ length: 42 }).map((_, index) => {
  const idNum = index + 4;
  const movieIndex = (index + 3) % allSearchData.length;
  const movie = allSearchData[movieIndex];
  
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[index % LAST_NAMES.length];
  const userName = `${firstName} ${lastName}`;
  const userAvatar = AVATARS[index % AVATARS.length];
  const userMedal = MEDALS[index % MEDALS.length];
  const reason = `${REASONS[index % REASONS.length]} تماشای این اثر را به همه دوستان صمیمی‌ام پیشنهاد می‌کنم.`;
  const date = `${(index % 5) + 2} روز پیش`;

  return {
    id: `pre-${idNum}`,
    movie,
    reason,
    userName,
    userAvatar,
    userMedal,
    date
  };
});

const PRE_SEEDED_SUGGESTIONS: UserSuggestion[] = [...preSeededBase, ...extraSuggestions];

const toPersianDigits = (str: string | number): string => {
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(str).replace(/[0-9]/g, (w) => farsiDigits[parseInt(w, 10)]);
};

const formatPersianDate = (dateStr: string, id: string): string => {
  if (id && id.startsWith('user-')) {
    const timestampStr = id.replace('user-', '');
    const timestamp = parseInt(timestampStr, 10);
    if (!isNaN(timestamp)) {
      const now = Date.now();
      const diffMs = now - timestamp;
      const diffMins = Math.max(0, Math.floor(diffMs / 60000));
      
      if (diffMins < 1) return 'لحظاتی پیش';
      if (diffMins < 60) return `${toPersianDigits(diffMins)} دقیقه پیش`;
      
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${toPersianDigits(diffHours)} ساعت پیش`;
      
      const diffDays = Math.floor(diffHours / 24);
      return `${toPersianDigits(diffDays)} روز پیش`;
    }
  }
  return toPersianDigits(dateStr);
};

const AVATARS_LIST = [
  { id: 'lion', emoji: '🦁', color: 'from-amber-500 to-orange-600 text-white' },
  { id: 'eagle', emoji: '🦅', color: 'from-blue-500 to-indigo-600 text-white' },
  { id: 'ninja', emoji: '🥷', color: 'from-zinc-700 to-slate-900 text-white' },
  { id: 'wolf', emoji: '🐺', color: 'from-slate-500 to-slate-700 text-white' },
  { id: 'dragon', emoji: '🐲', color: 'from-red-600 to-rose-700 text-white' },
  { id: 'astronaut', emoji: '🧑‍🚀', color: 'from-cyan-500 to-blue-600 text-white' }
];

const getLoggedUserAvatar = () => {
  const avatarId = localStorage.getItem('user_selected_avatar') || 'lion';
  return AVATARS_LIST.find(a => a.id === avatarId) || AVATARS_LIST[0];
};

const getAvatarUrl = (name: string): string => {
  if (name.includes('زهرا') || name.includes('نرگس') || name.includes('سارا') || name.includes('موسوی') || name.includes('محمدی')) {
    return 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80';
  }
  if (name.includes('امیر') || name.includes('رضا') || name.includes('احمد') || name.includes('علی') || name.includes('عباسی') || name.includes('علیزاده') || name.includes('کریمی') || name.includes('مهدی')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80';
  }
  return 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80';
};

export default function UserSuggestionsPage({
  onClose,
  isDarkMode,
  onItemClick
}: {
  onClose: () => void;
  isDarkMode: boolean;
  onItemClick: (item: MediaItem) => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MediaItem[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<MediaItem | null>(null);
  const [reason, setReason] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [suggestions, setSuggestions] = useState<UserSuggestion[]>([]);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [isFocused, setIsFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [showGenreMenu, setShowGenreMenu] = useState(false);
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const genreContainerRef = useRef<HTMLDivElement>(null);
  const typeContainerRef = useRef<HTMLDivElement>(null);

  // Filter index states
  const [genreIndex, setGenreIndex] = useState(0);
  const [typeIndex, setTypeIndex] = useState(0);

  // Pagination state (shows 30 items initially, then loads 30 more)
  const [visibleCount, setVisibleCount] = useState(30);

  // Reset pagination when filter options change
  useEffect(() => {
    setVisibleCount(30);
  }, [genreIndex, typeIndex]);

  // Load suggestions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('user_movie_suggestions');
    if (saved) {
      try {
        setSuggestions(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing saved suggestions", e);
        setSuggestions([]);
      }
    }
  }, []);

  // Filter movies based on search query
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = allSearchData.filter(movie => {
        const titleMatch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
        const englishMatch = movie.englishTitle?.toLowerCase().includes(searchQuery.toLowerCase());
        const genreMatch = movie.genres?.toLowerCase().includes(searchQuery.toLowerCase());
        return titleMatch || englishMatch || genreMatch;
      }).slice(0, 5);
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Click outside listener to dismiss search results
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdowns on click outside or scroll
  useEffect(() => {
    if (!showGenreMenu && !showTypeMenu) return;

    const closeDropdowns = () => {
      setShowGenreMenu(false);
      setShowTypeMenu(false);
    };

    const handleOutsideClickAndScroll = (e: Event) => {
      if (e.type === 'scroll' || e.type === 'touchmove' || e.type === 'wheel') {
        closeDropdowns();
        return;
      }

      const target = e.target as HTMLElement;
      if (!target) return;

      const clickedGenre = genreContainerRef.current?.contains(target);
      const clickedType = typeContainerRef.current?.contains(target);

      if (!clickedGenre && showGenreMenu) {
        setShowGenreMenu(false);
      }
      if (!clickedType && showTypeMenu) {
        setShowTypeMenu(false);
      }
    };

    window.addEventListener('pointerdown', handleOutsideClickAndScroll, { capture: true });
    window.addEventListener('touchstart', handleOutsideClickAndScroll, { capture: true });
    window.addEventListener('scroll', handleOutsideClickAndScroll, { passive: true, capture: true });
    window.addEventListener('touchmove', handleOutsideClickAndScroll, { passive: true, capture: true });
    window.addEventListener('wheel', handleOutsideClickAndScroll, { passive: true, capture: true });

    const pageEl = document.getElementById('user-suggestions-page');
    if (pageEl) {
      pageEl.addEventListener('scroll', handleOutsideClickAndScroll, { passive: true });
      pageEl.addEventListener('touchmove', handleOutsideClickAndScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('pointerdown', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('touchstart', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('scroll', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('touchmove', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('wheel', handleOutsideClickAndScroll, { capture: true });
      if (pageEl) {
        pageEl.removeEventListener('scroll', handleOutsideClickAndScroll);
        pageEl.removeEventListener('touchmove', handleOutsideClickAndScroll);
      }
    };
  }, [showGenreMenu, showTypeMenu]);

  const handleSelectMovie = (movie: MediaItem) => {
    setSelectedMovie(movie);
    setSearchQuery('');
    setSearchResults([]);
    setIsFocused(false);
  };

  const handleRemoveSelection = () => {
    setSelectedMovie(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMovie || !reason.trim()) return;

    // Get current logged-in profile name and avatar automatically
    const savedName = localStorage.getItem('user_profile_name') || 'کاربر عزیز';
    const avatarId = localStorage.getItem('user_selected_avatar') || 'lion';
    const avatarMap: Record<string, string> = {
      lion: '🦁',
      eagle: '🦅',
      ninja: '🥷',
      wolf: '🐺',
      dragon: '🐲',
      astronaut: '🧑‍🚀'
    };
    const emoji = avatarMap[avatarId] || '🦁';

    const cleanReason = reason.replace(/\n\s*\n/g, '\n').trim();

    const newSuggestion: UserSuggestion = {
      id: `user-${Date.now()}`,
      movie: selectedMovie,
      reason: cleanReason,
      userName: savedName,
      userAvatar: emoji,
      date: 'لحظاتی پیش'
    };

    const updated = [newSuggestion, ...suggestions];
    setSuggestions(updated);
    localStorage.setItem('user_movie_suggestions', JSON.stringify(updated));

    // Reset filters so the new suggestion is guaranteed to show at the top of the feed immediately
    setGenreIndex(0);
    setTypeIndex(0);

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedMovie(null);
      setReason('');
      setShowForm(false);
    }, 2500);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const currentGenre = AVAILABLE_GENRES[genreIndex];
  const currentType = AVAILABLE_TYPES[typeIndex].id;

  const allVisibleSuggestions = [...suggestions, ...PRE_SEEDED_SUGGESTIONS];

  // Filter suggestions dynamically
  const filteredSuggestions = allVisibleSuggestions.filter(item => {
    if (currentType === 'movie' && item.movie.isSeries) return false;
    if (currentType === 'series' && !item.movie.isSeries) return false;

    if (currentGenre !== 'همه') {
      const g = item.movie.genres || '';
      const t = item.movie.title || '';
      const et = item.movie.englishTitle || '';
      const matchesGenre = g.toLowerCase().includes(currentGenre.toLowerCase()) || 
                           (currentGenre === 'علمی تخیلی' && (g.includes('علمی') || t.includes('پیشنهاد') || t.toLowerCase().includes('interstellar') || t.toLowerCase().includes('inception') || et.toLowerCase().includes('interstellar') || et.toLowerCase().includes('inception'))) ||
                           (currentGenre === 'اکشن' && (g.includes('اکشن') || t.toLowerCase().includes('dark knight') || et.toLowerCase().includes('dark knight'))) ||
                           (currentGenre === 'درام' && (g.includes('درام') || t.includes('فراری') || t.includes('فروشنده')));
      if (!matchesGenre) return false;
    }
    return true;
  });

  return (
    <motion.div
      id="user-suggestions-page"
      initial={{ opacity: 0, x: -25 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -25 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`fixed inset-0 z-50 overflow-y-auto overscroll-y-contain flex flex-col ${
        isDarkMode ? 'bg-[#0b0c10] text-white' : 'bg-[#f4f6fa] text-zinc-900'
      } w-full max-w-md mx-auto`}
      dir="rtl"
    >
      <AnimatePresence mode="wait">
        {!showForm ? (
          <motion.div
            key="feed-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col flex-1"
          >
            {/* Sticky Header matching app aesthetic */}
            <div 
              id="uspf-header" 
              className={`sticky top-0 z-20 flex items-center justify-between p-4 border-b backdrop-blur-md h-14 relative ${
                isDarkMode 
                  ? 'bg-[#0b0c10]/95 border-white/20' 
                  : 'bg-[#f4f6fa]/95 border-zinc-200'
              }`}
            >
              <button 
                onClick={onClose}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 ${
                  isDarkMode ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-black/5 hover:bg-black/10 text-zinc-800'
                }`}
              >
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                <span className="font-black text-sm">پیشنهاد کاربران</span>
              </div>

              <div className="w-8 h-8 pointer-events-none" />
            </div>

            {/* Main Container */}
            <div className="p-4 flex-1 pb-24 space-y-4">

              {/* Action box looking like profile box background with no arrow */}
              <button
                onClick={() => setShowForm(true)}
                className={`w-full p-4 rounded-xl border border-[#ffb800] relative overflow-hidden transition-all active:scale-95 text-right flex items-center justify-start ${
                  isDarkMode 
                    ? 'bg-[#121318] text-white hover:bg-[#121318]/90' 
                    : 'bg-white text-zinc-900 shadow-sm hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ffb800] text-black flex items-center justify-center font-black text-xl shrink-0 shadow shadow-yellow-500/20">
                    +
                  </div>
                  <div>
                    <h3 className={`text-xs font-black ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>ثبت پیشنهاد</h3>
                    <p className={`text-[10px] opacity-75 mt-0.5 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      فیلم یا سریال مورد علاقت رو معرفی کن
                    </p>
                  </div>
                </div>
              </button>

              {/* Selector / Filter options under the main box */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                {/* Genre Filter Box */}
                <div className="relative flex-1" ref={genreContainerRef}>
                  <span className={`absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[9px] font-black pointer-events-none z-20 text-[#ffb800] ${isDarkMode ? 'bg-[#0b0c10]' : 'bg-[#f4f6fa]'}`}>
                    ژانر
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowGenreMenu(!showGenreMenu);
                      setShowTypeMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-black transition-all border border-[#ffb800] bg-transparent active:scale-95 ${
                      isDarkMode ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    <span className="truncate">{AVAILABLE_GENRES[genreIndex]}</span>
                    {showGenreMenu ? (
                      <ChevronUp className="w-3.5 h-3.5 mr-2 opacity-70 shrink-0 text-[#ffb800]" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 mr-2 opacity-70 shrink-0 text-[#ffb800]" />
                    )}
                  </button>

                  <AnimatePresence>
                    {showGenreMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className={`absolute right-0 left-0 mt-1.5 z-30 rounded-xl border shadow-xl max-h-48 overflow-y-auto ${
                          isDarkMode ? 'bg-[#181920] border-white/10' : 'bg-white border-zinc-200'
                        }`}
                      >
                        {AVAILABLE_GENRES.map((genre, idx) => (
                          <button
                            type="button"
                            key={genre}
                            onClick={() => {
                              setGenreIndex(idx);
                              setShowGenreMenu(false);
                            }}
                            className={`w-full text-right px-3 py-2 text-[10.5px] font-semibold transition-colors ${
                              idx === genreIndex 
                                ? (isDarkMode ? 'bg-white/10 text-white' : 'bg-zinc-100 text-zinc-900')
                                : (isDarkMode ? 'hover:bg-white/5 text-zinc-300' : 'hover:bg-zinc-50 text-zinc-700')
                            }`}
                          >
                            {genre}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Content Type Filter Box */}
                <div className="relative flex-1" ref={typeContainerRef}>
                  <span className={`absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[9px] font-black pointer-events-none z-20 text-[#ffb800] ${isDarkMode ? 'bg-[#0b0c10]' : 'bg-[#f4f6fa]'}`}>
                    نوع محتوا
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowTypeMenu(!showTypeMenu);
                      setShowGenreMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-black transition-all border border-[#ffb800] bg-transparent active:scale-95 ${
                      isDarkMode ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    <span className="truncate">{AVAILABLE_TYPES[typeIndex].label}</span>
                    {showTypeMenu ? (
                      <ChevronUp className="w-3.5 h-3.5 mr-2 opacity-70 shrink-0 text-[#ffb800]" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 mr-2 opacity-70 shrink-0 text-[#ffb800]" />
                    )}
                  </button>

                  <AnimatePresence>
                    {showTypeMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className={`absolute right-0 left-0 mt-1.5 z-30 rounded-xl border shadow-xl ${
                          isDarkMode ? 'bg-[#181920] border-white/10' : 'bg-white border-zinc-200'
                        }`}
                      >
                        {AVAILABLE_TYPES.map((type, idx) => (
                          <button
                            type="button"
                            key={type.id}
                            onClick={() => {
                              setTypeIndex(idx);
                              setShowTypeMenu(false);
                            }}
                            className={`w-full text-right px-3 py-2 text-[10.5px] font-semibold transition-colors ${
                              idx === typeIndex 
                                ? (isDarkMode ? 'bg-white/10 text-white' : 'bg-zinc-100 text-zinc-900')
                                : (isDarkMode ? 'hover:bg-white/5 text-zinc-300' : 'hover:bg-zinc-50 text-zinc-700')
                            }`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Suggestions feed */}
              <div id="suggestions-feed" className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black flex items-center gap-1">
                    آخرین پیشنهادهای ثبت شده کاربران
                  </h3>
                  <span className={`text-[10px] font-black bg-transparent px-0 py-0.5 ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                    {filteredSuggestions.length} پیشنهاد
                  </span>
                </div>

                <div className="space-y-4">
                  {filteredSuggestions.slice(0, visibleCount).map((item) => {
                    const isRegisteredUser = localStorage.getItem('userRegistered') === 'true';
                    const currentLoggedInName = localStorage.getItem('user_profile_name') || localStorage.getItem('userName') || '';
                    const isAuthor = isRegisteredUser && currentLoggedInName && item.userName === currentLoggedInName;

                    return (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        id={`suggestion-${item.id}`}
                        key={item.id}
                        className={`p-2 rounded-2xl border flex gap-2 text-right transition-all duration-300 min-h-[210px] h-auto pb-4 shrink-0 overflow-hidden ${
                          isDarkMode 
                            ? 'bg-[#121318] border-white/15 text-white shadow-none' 
                            : 'bg-white border-zinc-200 text-zinc-900 shadow-none'
                        }`}
                      >
                        {/* Movie Poster & Title under it */}
                        <div className="w-28 flex flex-col gap-2 shrink-0 select-none">
                          <div 
                            className="w-28 h-40 rounded-lg overflow-hidden shadow-md relative"
                          >
                            <img 
                              src={item.movie.image} 
                              alt={item.movie.title} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none"></div>

                            {/* Rating Corner Badge - Star removed */}
                            <div className="absolute top-1 left-1 z-10 flex items-center bg-[#ffb800] px-1.5 py-0.5 rounded-[3px] shadow">
                              <span className="text-black font-extrabold text-[9px]">{item.movie.rating || '۸.۵'}</span>
                            </div>

                            {/* Year Corner Badge */}
                            {item.movie.year && (
                              <div className="absolute top-1 right-1 z-10 bg-black/90 px-1 py-0.5 rounded-[3px] text-white font-extrabold text-[9px] shadow">
                                {item.movie.year}
                              </div>
                            )}

                            {/* Dubbed Corner Badge */}
                            <div className="absolute bottom-1 right-1 z-10 bg-red-600 text-white font-vazirmatn text-[9px] font-bold px-1.5 py-0.5 rounded-[3px] shadow-md text-center">
                              دوبله
                            </div>
                          </div>
                          
                          {/* Movie title under poster - strictly title, prefix removed, made unclickable, centered */}
                          <div 
                            className={`text-center w-full px-1 break-words ${
                              item.movie.title.length > 24 
                                ? 'text-[9.5px] leading-tight font-black' 
                                : item.movie.title.length > 16 
                                  ? 'text-[11px] leading-tight font-black' 
                                  : 'text-xs font-black'
                            } ${
                              isDarkMode ? 'text-white' : 'text-zinc-900'
                            }`}
                          >
                            {item.movie.title}
                          </div>
                        </div>

                        {/* Content details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            {/* Header line styled exactly like blog comment section */}
                            <div className="flex items-center gap-1.5 mb-2 w-full">
                              {/* Avatar on the right */}
                              {isAuthor ? (
                                <div className={`w-7.5 h-7.5 rounded-full bg-gradient-to-tr ${getLoggedUserAvatar().color} flex items-center justify-center text-xs shadow-md ring-1 ring-white/10 shrink-0 ${
                                  isDarkMode ? 'border-zinc-700' : 'border-zinc-300'
                                }`}>
                                  {getLoggedUserAvatar().emoji}
                                </div>
                              ) : (
                                <img 
                                  src={getAvatarUrl(item.userName)} 
                                  alt={item.userName}
                                  className={`w-7.5 h-7.5 rounded-full object-cover border-2 shadow-sm shrink-0 ${
                                    isDarkMode ? 'border-zinc-700' : 'border-zinc-300'
                                  }`}
                                  referrerPolicy="no-referrer"
                                />
                              )}
                              
                              {/* Author & Info Row */}
                              <div className="flex-1 flex items-center justify-between select-none min-w-0">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <span className={`text-[11.5px] font-black truncate leading-none ${isDarkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                                    {item.userName}
                                  </span>
                                  <UserMedal username={item.userName} />
                                </div>
                                <span className="text-[9px] opacity-45 shrink-0 select-none" dir="rtl">
                                  {formatPersianDate(item.date, item.id)}
                                </span>
                              </div>
                            </div>

                            {/* Reason text with toggle button for read more/less */}
                            <div 
                              onClick={() => toggleExpand(item.id)}
                              className="mt-1.5 text-right cursor-pointer select-none"
                            >
                              {(() => {
                                const isCollapsed = !expandedIds[item.id];
                                const isLongText = item.reason.length > 168;
                                const displayText = isLongText && isCollapsed 
                                  ? item.reason.slice(0, 165) + '...' 
                                  : (item.reason.length > 280 ? item.reason.slice(0, 277) + '...' : item.reason);

                                return (
                                  <p className={`text-[10.5px] leading-relaxed opacity-85 break-words whitespace-pre-wrap inline text-justify ${
                                    isDarkMode ? 'text-zinc-300 hover:text-white' : 'text-zinc-700 hover:text-black'
                                  }`}>
                                    {displayText}
                                    {isLongText && (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          toggleExpand(item.id);
                                        }}
                                        className="text-[#ffb800] hover:text-[#ffb800]/80 font-black text-[9.5px] mr-1 inline focus:outline-none cursor-pointer"
                                      >
                                        {isCollapsed ? 'بیشتر' : 'کمتر'}
                                      </button>
                                    )}
                                  </p>
                                );
                              })()}
                            </div>
                          </div>

                          {/* Watch button at the bottom of the details section */}
                          <div className="pt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => onItemClick(item.movie)}
                              className="px-4 py-1.5 rounded-lg text-[10px] font-black bg-[#ffb800] text-black hover:bg-[#ffb800]/90 transition-all active:scale-95 flex items-center justify-center gap-1 shadow-sm shadow-yellow-500/10 cursor-pointer"
                            >
                              مشاهده
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {filteredSuggestions.length > visibleCount && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount(prev => prev + 30)}
                      className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all active:scale-95 border ${
                        isDarkMode
                          ? 'bg-[#121318] border-white/10 text-white hover:bg-white/5'
                          : 'bg-white border-zinc-200 text-zinc-900 hover:bg-zinc-50 shadow-xs'
                      }`}
                    >
                      مشاهده بیشتر
                    </button>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col flex-1"
          >
            {/* Sticky Header for form */}
            <div 
              id="uspf-header" 
              className={`sticky top-0 z-20 flex items-center justify-between p-4 border-b backdrop-blur-md h-14 relative ${
                isDarkMode 
                  ? 'bg-[#0b0c10]/95 border-white/20' 
                  : 'bg-[#f4f6fa]/95 border-zinc-200'
              }`}
            >
              <button 
                onClick={() => setShowForm(false)}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 ${
                  isDarkMode ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-black/5 hover:bg-black/10 text-zinc-800'
                }`}
              >
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                <span className="font-black text-sm">ثبت پیشنهاد جدید</span>
              </div>

              <div className="w-8 h-8 pointer-events-none" />
            </div>

            {/* Form Container */}
            <div className="p-4 flex-1 pb-24 space-y-6">
              
              {/* Intro Card */}
              <div className={`p-4 rounded-2xl border text-right space-y-2 ${
                isDarkMode ? 'bg-white/5 border-white/[0.04]' : 'bg-white border-zinc-200 shadow-sm'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4.5 h-4.5 text-zinc-400" />
                  <h3 className={`text-xs font-black ${isDarkMode ? 'text-zinc-100' : 'text-zinc-800'}`}>فیلم محبوبت رو پیشنهاد بده!</h3>
                </div>
                <p className="text-xs leading-relaxed opacity-80">
                  فیلم یا سریالی که فکر می‌کنی بقیه هم باید تماشا کنند رو جستجو و انتخاب کن، دلیل پیشنهاد خودت رو بنویس و ثبتش کن تا به کل خانواده برنامه معرفی بشه!
                </p>
              </div>

              {/* Suggestion Form Section */}
              <div className={`p-5 rounded-2xl border ${
                isDarkMode ? 'bg-[#121318] border-white/[0.05]' : 'bg-white border-zinc-200 shadow-sm'
              }`}>
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col items-center justify-center py-8 text-center space-y-3"
                    >
                      <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <CheckCircle className="w-8 h-8 stroke-[2.5px]" />
                      </div>
                      <h4 className="text-sm font-bold text-emerald-500">پیشنهاد شما با موفقیت ثبت شد</h4>
                      <p className="text-xs opacity-70 px-4">
                        ممنون که این اثر زیبا رو به جامعه کاربری پیشنهاد دادی. هم‌اکنون به ابتدای لیست اضافه شد!
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      
                      {/* 1. Selection & Search input */}
                      <div className="space-y-2 relative" ref={searchContainerRef}>
                        <label className="text-[11px] font-black opacity-80">فیلم یا سریال مورد نظر را انتخاب کنید</label>
                        
                        {!selectedMovie ? (
                          <div className="relative">
                            <input 
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              onFocus={() => setIsFocused(true)}
                              placeholder="جستجو..."
                              className={`w-full text-right p-3 pr-3 text-xs rounded-xl border focus:outline-none focus:ring-1 transition-all ${
                                isDarkMode 
                                  ? 'bg-white/5 border-white/10 text-white focus:border-[#ffb800] focus:ring-[#ffb800]/20 placeholder-zinc-500' 
                                  : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-[#ffb800] focus:ring-[#ffb800]/20 placeholder-zinc-400'
                              }`}
                            />
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-55" />
                            
                            {/* Search dropdown results preview */}
                            <AnimatePresence>
                              {isFocused && (searchQuery.trim().length > 0 || searchResults.length > 0) && (
                                <motion.div
                                  initial={{ opacity: 0, y: 5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 5 }}
                                  className={`absolute left-0 right-0 mt-1.5 z-30 rounded-xl border max-h-56 overflow-y-auto shadow-xl ${
                                    isDarkMode ? 'bg-[#181920] border-white/10' : 'bg-white border-zinc-200'
                                  }`}
                                >
                                  {searchResults.length > 0 ? (
                                    searchResults.map((movie) => (
                                      <button
                                        type="button"
                                        key={movie.id}
                                        onClick={() => handleSelectMovie(movie)}
                                        className={`w-full text-right p-2.5 flex items-center gap-3 transition-colors ${
                                          isDarkMode ? 'hover:bg-white/5 border-b border-white/[0.04]' : 'hover:bg-zinc-50 border-b border-zinc-100'
                                        }`}
                                      >
                                        <img 
                                          src={movie.image} 
                                          alt={movie.title} 
                                          className="w-8 h-10 object-cover rounded shadow-sm shrink-0" 
                                          referrerPolicy="no-referrer"
                                        />
                                        <div className="flex-1 min-w-0">
                                          <h4 className="text-[11px] font-bold truncate">{movie.title}</h4>
                                          <div className="flex items-center gap-1.5 mt-0.5 opacity-60 text-[9px]">
                                            {movie.year && <span>{movie.year}</span>}
                                            {movie.rating && (
                                              <span className="flex items-center gap-0.5 text-zinc-400">
                                                <Star className="w-2.5 h-2.5 fill-current" />
                                                {movie.rating}
                                              </span>
                                            )}
                                            <span>{movie.isSeries ? 'سریال' : 'سینمایی'}</span>
                                          </div>
                                        </div>
                                      </button>
                                    ))
                                  ) : (
                                    <div className="p-4 text-center text-[10px] opacity-60">
                                      {searchQuery.trim().length < 2 ? 'حداقل ۲ حرف برای جستجو وارد کنید' : 'اثری با این عنوان یافت نشد!'}
                                    </div>
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`p-3 rounded-xl flex items-center gap-3 border ${
                              isDarkMode ? 'bg-white/5 border-white/10' : 'bg-zinc-50 border-zinc-200'
                            }`}
                          >
                            <img 
                              src={selectedMovie.image} 
                              alt={selectedMovie.title} 
                              className="w-10 h-14 object-cover rounded shadow"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 min-w-0 text-right">
                              <div className="flex items-center gap-1.5">
                                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                                  isDarkMode ? 'bg-white/10 text-zinc-300' : 'bg-zinc-100 text-zinc-700'
                                }`}>
                                  {selectedMovie.isSeries ? 'سریال' : 'سینمایی'}
                                </span>
                                <span className="text-[10px] opacity-60">{selectedMovie.year}</span>
                              </div>
                              <h4 className="text-xs font-black truncate mt-1">{selectedMovie.title}</h4>
                              <span className={`text-[10px] font-bold flex items-center gap-0.5 mt-0.5 ${
                                isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                              }`}>
                                <Star className="w-3 h-3 fill-current text-amber-500" />
                                امتیاز: {selectedMovie.rating || '۸.۵'}
                              </span>
                            </div>
                            <button 
                              type="button"
                              onClick={handleRemoveSelection}
                              className={`text-[10px] px-2.5 py-1 rounded-lg font-bold transition-all hover:scale-105 active:scale-95 ${
                                isDarkMode ? 'bg-white/5 hover:bg-white/10 text-rose-400' : 'bg-rose-500/10 hover:bg-rose-500/15 text-rose-600'
                              }`}
                            >
                              تغییر انتخاب
                            </button>
                          </motion.div>
                        )}
                      </div>

                      {/* 2. Propose Reason - Max 200 characters */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="text-[11px] font-black opacity-80">دلیل پیشنهاد این اثر</label>
                          <span className="text-[9px] opacity-50">{reason.length}/200 کاراکتر</span>
                        </div>
                        <textarea 
                          maxLength={200}
                          required
                          rows={3}
                          value={reason}
                          onChange={(e) => {
                            let val = e.target.value;
                            // Strip any carriage return or newline characters to completely prevent line breaks
                            val = val.replace(/[\n\r]/g, '');
                            setReason(val);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                            }
                          }}
                          placeholder="چرا تماشای این اثر را به بقیه پیشنهاد میکنی"
                          className={`w-full text-right p-3 text-xs rounded-xl border focus:outline-none focus:ring-1 transition-all resize-none leading-relaxed ${
                            isDarkMode 
                              ? 'bg-white/5 border-white/10 text-white focus:border-[#ffb800] focus:ring-[#ffb800]/10 placeholder-zinc-500' 
                              : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-[#ffb800] focus:ring-[#ffb800]/10 placeholder-zinc-400'
                          }`}
                        />
                      </div>

                      {/* Submit suggestion btn */}
                      <button
                        type="submit"
                        disabled={!selectedMovie || !reason.trim()}
                        className={`w-full py-3 rounded-xl text-xs font-black transition-all active:scale-98 shadow-md flex items-center justify-center gap-1.5 ${
                          selectedMovie && reason.trim()
                            ? 'bg-[#ffb800] hover:bg-yellow-500 text-black shadow-yellow-500/10 cursor-pointer'
                            : 'bg-zinc-500/10 text-zinc-500 cursor-not-allowed'
                        }`}
                      >
                        ثبت پیشنهاد
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
